import { Grid, LogoFrame, OutlinedShape } from './LogoArtwork'

export const symbol = 'M899.4 731.9V803L960.6 826.5L1021.1 802.8V778.4L1074.6 798.8V837.2L961.2 882L845.9 837.2V711.5L899.4 731.9ZM1074.6 693.2V746.8L845.9 659.7V604.9L1074.6 693.2ZM1143.1 282.4V527L1074.6 553.8V640.2L1013.7 617.1V504.7L1074.5 480.3V328.5L1013.7 304.6V433.1L960.6 451.8L906.9 431.8V303.4L846 328.5V480.3L906.9 502.9V576.2L777.4 526.3V282.4L960.6 213L1143.1 282.4Z'

/** How the symbol is drawn: its outline, and the lines that run through its edges. */
export function SmartspannerLogoConstruction() {
  return (
    <LogoFrame>
      <Grid
        zoom={1.3}
        x={[777.6, 846.1, 900.0, 907.2, 961.3, 1014.0, 1021.2, 1074.8, 1142.8]}
        y={[213.4, 226.4, 283.3, 296.4, 328.2, 451.3, 504.7, 527.9, 577.2, 605.4, 617.5, 640.5, 826.0, 837.6, 881.9]}
        diagonals="M637 522.6L1283.6 778.0M637 467.8L1283.6 723.2M637 395.7L1283.6 651.2M637 323.8L1283.6 579.2M637 575.5L1283.6 831.1M637 628.6L1283.6 884.0M637 699.4L1283.6 954.8M637 751.4L1283.6 1006.8"
        across={[637, 1283.6]}
      />
      {/* The head of the spanner comes first, and then the parts below it. */}
      {symbol.split(/(?=M)/).reverse().map(part => <OutlinedShape key={part} d={part} />)}
    </LogoFrame>
  )
}

export function SmartspannerLogoFinished() {
  return <LogoFrame color="var(--smartspanner-primary-dark)"><path d={symbol} fill="currentColor" /></LogoFrame>
}
