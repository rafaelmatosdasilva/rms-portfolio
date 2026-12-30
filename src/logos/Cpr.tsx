import { edgeAt, Grid, LogoFrame, OutlinedStrokes, Registered, Strokes } from './LogoArtwork'

/** The centre lines of the logo, a heart in red with the airways of the lungs in blue. */
const heart = 'M960 442.3L908.9 390.5A153.2 153.2 0 1 0 692.4 607L931.1 845.8A40.8 40.8 0 0 0 988.9 845.8L1227.6 607A153.2 153.2 0 1 0 1011.1 390.5Z'
const lungs = [
  'M960 220.7V442.3',
  'M960 442.3L800.7 602.4',
  'M960 442.3L1119.3 602.4',
  'M781.2 509.6H893.2V622',
  'M1138.8 509.6H1026.8V622',
]
const blue = '#0096ff'
const edge = edgeAt(1.22, 1680)

/** Every part of the logo with its own edge, over the diagonals that they follow. */
export function CprLogoConstruction() {
  return (
    <LogoFrame raise={44}>
      <Grid
        zoom={1.22}
        raise={44}
        x={[772.5, 800.7, 960, 1119.3, 1147.5]}
        y={[224.9, 602.4]}
        diagonals={<path d="M518 0L1598 1080M1402 0L322 1080M198.3 0L1278.3 1080M1721.7 0L641.7 1080" />}
        circles={<>
          <path d="M1083.4 0L3.4 1080M836.6 0L1916.6 1080M83.6 0L1163.6 1080M1836.4 0L756.4 1080" />
          <circle cx="800.7" cy="498.7" r="153.2" />
          <circle cx="1119.3" cy="498.7" r="153.2" />
        </>}
      />
      <OutlinedStrokes lines={[heart]} width={38} edge={edge} />
      {lungs.map(line => <OutlinedStrokes key={line} lines={[line]} width={38} edge={edge} />)}
      <Registered x={1131.5} y={831.4} edge={edge} />
    </LogoFrame>
  )
}

export function CprLogoFinished() {
  return (
    <LogoFrame color="var(--cpr-1)" raise={44}>
      <Strokes lines={[heart]} width={38} />
      <g color={blue}><Strokes lines={lungs} width={38} /></g>
      <Registered x={1131.5} y={831.4} />
    </LogoFrame>
  )
}
