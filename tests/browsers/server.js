import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'

const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.webm': 'video/webm', '.woff2': 'font/woff2',
}

/** Serves the built site as GitHub Pages does. Safari only plays videos from a server that answers range requests. */
export function serve(root, port) {
  const server = createServer((request, response) => {
    const path = normalize(decodeURIComponent(new URL(request.url, 'http://localhost').pathname))
    const file = [path, `${path}.html`, join(path, 'index.html')].map(name => join(root, name)).find(name => existsSync(name) && statSync(name).isFile())
    if (!file) return response.writeHead(404).end()
    if (file.endsWith('.html')) {
      // Counting test visits would spoil the site's statistics.
      const page = readFileSync(file, 'utf8').replace(/<script[^>]*umami[^>]*><\/script>/, '')
      return response.writeHead(200, { 'Content-Type': types['.html'] }).end(page)
    }
    const { size } = statSync(file)
    const headers = { 'Content-Type': types[extname(file)] ?? 'application/octet-stream', 'Accept-Ranges': 'bytes' }
    const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range ?? '')
    if (!range) {
      response.writeHead(200, { ...headers, 'Content-Length': size })
      return createReadStream(file).on('error', () => response.destroy()).pipe(response)
    }
    const start = range[1] ? Number(range[1]) : size - Number(range[2])
    const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1
    response.writeHead(206, { ...headers, 'Content-Length': end - start + 1, 'Content-Range': `bytes ${start}-${end}/${size}` })
    createReadStream(file, { start, end }).on('error', () => response.destroy()).pipe(response)
  })
  return new Promise(resolve => server.listen(port, () => resolve(server)))
}
