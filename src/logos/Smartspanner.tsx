import { edgeAt, Grid, LogoFrame, OutlinedShape } from './LogoArtwork'

const symbol = 'M899.4 731.9V803L960.6 826.5L1021.1 802.8V778.4L1074.6 798.8V837.2L961.2 882L845.9 837.2V711.5L899.4 731.9ZM1074.6 693.2V746.8L845.9 659.7V604.9L1074.6 693.2ZM1143.1 282.4V527L1074.6 553.8V640.2L1013.7 617.1V504.7L1074.5 480.3V328.5L1013.7 304.6V433.1L960.6 451.8L906.9 431.8V303.4L846 328.5V480.3L906.9 502.9V576.2L777.4 526.3V282.4L960.6 213L1143.1 282.4Z'

/** How the symbol is drawn: its outline, and the lines that run through its edges. */
export function SmartspannerLogoConstruction() {
  return (
    <LogoFrame>
      <Grid
        zoom={1.15}
        x={[777.6, 846.1, 900.0, 907.2, 961.3, 1014.0, 1021.2, 1074.8, 1142.8]}
        y={[213.4, 226.4, 283.3, 296.4, 328.2, 451.3, 504.7, 527.9, 577.2, 605.4, 617.5, 640.5, 826.0, 837.6, 881.9]}
        diagonals={<path d="M777.2 578.0L1143.4 722.6M777.2 523.2L1143.4 667.8M777.2 451.1L1143.4 595.8M777.2 379.2L1143.4 523.8M777.2 630.9L1143.4 775.7M777.2 684.0L1143.4 828.6M777.2 754.8L1143.4 899.4M777.2 806.8L1143.4 951.4" />}
      />
      <OutlinedShape d={symbol} edge={edgeAt(1.15)} />
    </LogoFrame>
  )
}

export function SmartspannerLogoFinished() {
  return <LogoFrame color="var(--smartspanner-1)"><path d={symbol} fill="currentColor" /></LogoFrame>
}
