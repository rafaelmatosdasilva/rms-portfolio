import fs from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

type Box = { type: string; start: number; body: number; end: number }

function boxes(data: Buffer, start: number, end: number): Box[] {
  const found: Box[] = []
  while (start + 8 <= end) {
    let size = data.readUInt32BE(start)
    let header = 8
    if (size === 1) {
      size = Number(data.readBigUInt64BE(start + 8))
      header = 16
    } else if (size === 0) size = end - start
    if (size < header || start + size > end) return []
    found.push({ type: data.toString('latin1', start + 4, start + 8), start, body: start + header, end: start + size })
    start += size
  }
  return found
}

/** Moves the index of an MP4 from the end of the file to the front. Returns null when there is nothing to move. */
export function fastStart(file: Buffer): Buffer | null {
  const top = boxes(file, 0, file.length)
  const index = top.find(box => box.type === 'moov')
  const media = top.find(box => box.type === 'mdat')
  if (top[0]?.type !== 'ftyp' || !index || !media || index.start < media.start) return null

  // The index lists where each piece of media starts. Only what came before it moves along.
  const moov = Buffer.from(file.subarray(index.start, index.end))
  const moved = (offset: number) => (offset < index.start ? offset + moov.length : offset)
  let fits = true
  const shift = (start: number, end: number) => {
    for (const { type, body, end: boxEnd } of boxes(moov, start, end)) {
      if (['trak', 'mdia', 'minf', 'stbl'].includes(type)) shift(body, boxEnd)
      if (type !== 'stco' && type !== 'co64') continue
      const count = moov.readUInt32BE(body + 4)
      for (let i = 0; i < count; i++) {
        if (type === 'co64') {
          const at = body + 8 + i * 8
          moov.writeBigUInt64BE(BigInt(moved(Number(moov.readBigUInt64BE(at)))), at)
        } else {
          const at = body + 8 + i * 4
          const offset = moved(moov.readUInt32BE(at))
          if (offset > 0xffffffff) fits = false
          else moov.writeUInt32BE(offset, at)
        }
      }
    }
  }
  shift(index.body - index.start, moov.length)
  if (!fits) return null

  return Buffer.concat([file.subarray(0, top[0].end), moov, file.subarray(top[0].end, index.start), file.subarray(index.end)])
}

/**
 * Browsers can only start a video once they have its index. With the index at the end of a large file,
 * phones may wait for the whole download. This fixes the copies in the build and leaves the files in public as they are.
 */
export function fastStartVideos(): Plugin {
  let videos = ''
  return {
    name: 'fast-start-videos',
    apply: 'build',
    configResolved(config) {
      videos = path.resolve(config.root, config.build.outDir, 'videos')
    },
    closeBundle() {
      if (!fs.existsSync(videos)) return
      for (const name of fs.readdirSync(videos, { recursive: true, encoding: 'utf8' })) {
        if (!name.endsWith('.mp4')) continue
        const file = path.join(videos, name)
        const result = fastStart(fs.readFileSync(file))
        if (result) fs.writeFileSync(file, result)
      }
    },
  }
}
