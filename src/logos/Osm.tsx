import { edgeAt, Grid, LogoFrame, OutlinedStrokes, Registered, Strokes } from './LogoArtwork'

/** The centre lines of the logo. */
const lines = [
  'M544 370.3A171 174.5 0 1 0 722.9 641.3H1066',
  'M745.4 600A171 174.5 0 0 0 583.5 365.5V433.5A105 106.5 0 1 0 624.4 441.6',
  'M1071.7 369.7H895.3A98.3 102 0 0 0 895.3 573.7H985',
  'M803.2 437.8H1124.3A67 68 0 0 1 1191.3 369.7L1277.3 467.3L1366.3 370V680A33 33.2 0 0 0 1432.3 680V437C1432.3 405 1423 380 1407.3 370',
  'M884.7 505.5H973A98.7 101.9 0 0 1 973 709.3H797',
  'M1124 479.7V680A33.4 33.2 0 0 0 1190.8 680V470.8L1277.3 565.3L1324.7 515.6',
]
const edge = edgeAt(1.325)

/** How the logo is drawn: its outline, the grid it sits on and the circles behind its curves. */
export function OsmLogoConstruction() {
  return (
    <LogoFrame>
      <Grid
        zoom={1.325}
        x={[412, 479, 583, 688, 755, 785.5, 873, 895, 972.5, 994.5, 1083, 1124, 1191, 1277, 1366, 1432]}
        y={[369.5, 371.5, 438.5, 506, 573.5, 640.5, 709.5, 711.5]}
        circles={<>
          <ellipse cx="583.5" cy="540" rx="104.5" ry="107" />
          <ellipse cx="895.3" cy="472.5" rx="99" ry="101" />
          <ellipse cx="973" cy="607.5" rx="99" ry="101.5" />
          <circle cx="1191.5" cy="438.5" r="67.5" />
          <circle cx="1355" cy="428" r="77.7" />
          <circle cx="1157.4" cy="674.5" r="34" />
          <circle cx="1399.3" cy="674.5" r="34" />
        </>}
      />
      <OutlinedStrokes lines={lines} width={22} edge={edge} />
      <Registered x={1510.4} y={421.2} edge={edge} />
    </LogoFrame>
  )
}

export function OsmLogoFinished() {
  return (
    <LogoFrame color="var(--osm-primary)">
      <Strokes lines={lines} width={22} />
      <Registered x={1510.4} y={421.2} />
    </LogoFrame>
  )
}
