import { osmLines } from '../logos/Osm'
import type { Guide } from '../StyleGuide'

const red = '#f50000'
const deep = '#a30000'
const black = '#120d0d'
const white = '#fafafa'

const [title, text] = ['Dosis', 'Roboto']

/** A point on the dial, from 0 on the left to 1 on the right. */
const at = (value: number, radius: number) => `${(280 - radius * Math.cos(Math.PI * value)).toFixed(1)} ${(320 - radius * Math.sin(Math.PI * value)).toFixed(1)}`

/** The power control of the machine app. */
const dial = (
  <svg viewBox="70 64 420 470" role="img" aria-label="Power control of the machine app">
    <rect x="90" y="80" width="380" height="430" rx="6" fill="#fff" className="guide-shadow" />
    <g fontFamily={text} textAnchor="middle">
      <text x="280" y="134" fontWeight="500" fontSize="19" fill={black}>Power</text>
      <g fontSize="13" fill="#6b6060"><text x="152" y="344">0</text><text x="280" y="344">AMP</text><text x="408" y="344">150</text></g>
      <text x="280" y="438" fontSize="23" fill={black}>120</text>
    </g>
    <g fill="none" strokeWidth="44">
      <path d={`M${at(0, 128)}A128 128 0 0 1 ${at(1, 128)}`} stroke="#ececec" />
      <path d={`M${at(0, 128)}A128 128 0 0 1 ${at(.62, 128)}`} stroke={red} />
      <path d={`M${at(.8, 92)}L${at(.8, 166)}`} stroke={red} strokeWidth="3" />
    </g>
    <text x="280" y="318" textAnchor="middle" fontFamily={title} fontWeight="200" fontSize="78" fill={red}>93</text>
    {[190, 370].map(x => <circle key={x} cx={x} cy="430" r="32" fill="#fff" className="guide-shadow" />)}
    <path d="M182 430H198M362 430H378M370 422V438" stroke={black} strokeWidth="2.5" />
    <path d="M244 454H316" stroke={black} strokeOpacity=".33" strokeWidth="2" />
  </svg>
)

/** The logo on its tile, which is 1280 × 720 of its own units. One unit of the grid is 34 of them. */
const unit = 34
const o = { x: 583.5, y: 540 }
const arch = (radius: number, top: number, bottom: number) => `M${o.x - radius} ${bottom}V${top}A${radius} ${radius} 0 0 1 ${o.x + radius} ${top}V${bottom}`

/** The four curves of the logo, of 1, 2, 3 and 5 units. Those of 3 and 5 run down into the tile below, where they become its O. */
const turns = (
  <svg viewBox="290 -470 1280 720" role="img" aria-label="Four curves, of one, two, three and five units, that run down into the letter O of the logo">
    <g fill="none" stroke={black} strokeWidth="22">
      <path d={arch(171, -140, 260)} />
      <path d={arch(105, -140, 260)} />
      <path d={`${arch(2 * unit, -140, 90)}${arch(unit, -140, 90)}`} strokeLinecap="round" />
    </g>
  </svg>
)

const boxes = (
  <svg viewBox="0 0 160 152" role="img" aria-label="Three corners, from almost square to fully round">
    <g fill="none" stroke={black} strokeWidth="4">
      {[2, 7, 19].map((radius, index) => <rect key={radius} x="16" y={4 + index * 52} width="128" height="40" rx={radius} />)}
    </g>
  </svg>
)

const layers = (
  <svg viewBox="0 0 160 152" role="img" aria-label="A flat card and a card with a soft shadow">
    <rect x="14" y="10" width="88" height="88" fill="#fff" />
    <rect x="58" y="54" width="88" height="88" rx="3" fill="#fff" className="guide-shadow" />
  </svg>
)

const heat = ['#4baff5', '#7683b8', '#a0577a', '#cb2c3d', red]

const icons = [
  { name: 'play', path: 'M20 17L31 24L20 31Z' },
  { name: 'list', path: 'M16.5 18.5H31.5M16.5 24H31.5M16.5 29.5H31.5' },
  { name: 'price', path: 'M24 13.5V34.5M29 19a5 4 0 0 0 -5 -2.5h-1a3.7 3.7 0 0 0 0 7.5h2a3.7 3.7 0 0 1 0 7.5h-1a5 4 0 0 1 -5 -2.5' },
  { name: 'quality', path: 'M24 13.8L26.8 20.9L34.5 21.4L28.6 26.3L30.5 33.7L24 29.6L17.5 33.7L19.4 26.3L13.5 21.4L21.2 20.9Z' },
  { name: 'safety', path: 'M24 13L33 16V24c0 5.5 -4 9 -9 11c-5 -2 -9 -5.5 -9 -11V16ZM24 19.5v8M20 23.5h8' },
  { name: 'quiet', path: 'M14 21h4l6 -5v16l-6 -5h-4ZM28.5 21l5.5 6M34 21l-5.5 6' },
  { name: 'hardened', path: 'M24 12.5c1 5 8 8 8 14.5a8 8 0 0 1 -16 0c0 -4 2 -6 4 -8c0 3 1 4 2 4.5c2 -3 2.5 -6.5 2 -11Z' },
  { name: 'drill', path: 'M20 12.5h8v10l-4 6l-4 -6ZM20 18h8M15.5 33.5h17' },
  { name: 'heat', path: 'M21.5 26.5V15.5a2.5 2.5 0 0 1 5 0V26.5a5 5 0 1 1 -5 0ZM31 16.5h2.5M31 20.5h2.5', solid: true },
  { name: 'signal', path: 'M14.5 21.5a13.5 13.5 0 0 1 19 0M18.5 26a8 8 0 0 1 11 0M24 31h.01', solid: true },
  { name: 'stop', path: 'M18.5 29.5v-4.5a5.5 5.5 0 0 1 11 0v4.5M15.5 32h17M24 13.5v2.5M14.5 17.5l2 2M33.5 17.5l-2 2', solid: true },
  { name: 'filter', path: 'M15 17h18l-7 8v7l-4 -2v-5Z', solid: true },
]

const iconPath = (name: string) => icons.find(icon => icon.name === name)!.path

/** The heat scale, with a marker under one of its colours. */
const scale = (x: number, y: number, marker: number) => (
  <>
    {heat.map((color, index) => <path key={color} d={`M${x + 6 + index * 36} ${y}h36`} stroke={color} strokeWidth="13" />)}
    <path d={`M${x + 6} ${y}h0`} stroke={heat[0]} strokeWidth="13" strokeLinecap="round" />
    <path d={`M${x + 186} ${y}h0`} stroke={heat[4]} strokeWidth="13" strokeLinecap="round" />
    <path d={`M${marker} ${y + 11}l8 12h-16Z`} fill={black} />
  </>
)

/** The same reading of the machine app twice, calm and over the limit. */
const readings = (
  <svg viewBox="0 0 560 400" role="img" aria-label="Two cards of the machine app, a normal temperature and a high temperature alert">
    <g className="guide-shadow">
      <rect x="10" y="70" width="256" height="258" rx="3" fill="#fff" />
      <rect x="294" y="12" width="256" height="376" rx="3" fill="#fff" />
    </g>
    <path d="M294 15a3 3 0 0 1 3 -3h250a3 3 0 0 1 3 3v107h-256Z" fill={red} />
    <circle cx="422" cy="50" r="18" fill="#fff" />
    <path d="M419.5 53v-11.500a2.5 2.5 0 0 1 5 0V53a5 5 0 1 1 -5 0Z" fill={red} />
    {scale(42, 214, 88)}
    {scale(326, 230, 500)}
    <rect x="102" y="262" width="72" height="38" rx="2" fill="#fff" className="guide-shadow" />
    <g fontFamily={text} textAnchor="middle" fill={black} fontSize="13">
      <text x="138" y="106">Temperature</text>
      <text x="138" y="286" fontWeight="500">STOP</text>
      <text x="422" y="98" fontWeight="500" fontSize="17" fill="#fff">High temperature</text>
      <text x="422" y="292">Please let your machine cool</text>
      <text x="422" y="311">down before you restart</text>
      <text x="516" y="362" fontWeight="500">DONE</text>
    </g>
    <g fontFamily={title} fontWeight="200" fontSize="66" textAnchor="middle">
      <text x="138" y="180" fill={heat[1]}>12ºC</text>
      <text x="422" y="196" fill={red}>130ºC</text>
    </g>
  </svg>
)

/** The mark in outline over its own curves. */
const brand = (
  <svg viewBox="290 250 1280 720" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Outline of the OSM mark, with the curves of its O coming from the tile above">
    <mask id="osm-outline" maskUnits="userSpaceOnUse" x="290" y="250" width="1280" height="720">
      {([['#fff', 25], ['#000', 19]] as const).map(([color, width]) => <g key={color} fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round">{osmLines.slice(2).map(line => <path key={line} d={line} />)}</g>)}
    </mask>
    <g fill="none" stroke="#fff">
      <g strokeOpacity=".32" strokeWidth="3">
        {[8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map(size => <path key={size} d={`M${1278 - size * unit} 200V540A${size * unit} ${size * unit} 0 0 0 ${1278 + size * unit} 540V200`} />)}
      </g>
      <g stroke={white} strokeWidth="22">
        <path d="M412.5 240V540A171 174.5 0 0 0 754.5 540V240" />
        <path d="M478.5 240V540A105 106.5 0 0 0 688.5 540V240" />
      </g>
    </g>
    <g fill="none" stroke={red} strokeWidth="25">{osmLines.slice(2).map(line => <path key={line} d={line} />)}</g>
    <rect x="290" y="250" width="1280" height="720" fill="#fff" mask="url(#osm-outline)" />
  </svg>
)

/** Arches that start in one colour and end in the next. */
const arches = (x: number, y: number, sizes: number[], left: number, right: number) => sizes.map(size => (
  <path key={size} d={`M${x - size} ${left}V${y}A${size} ${size} 0 0 1 ${x + size} ${y}V${right}`} />
))

const link = 'M20 17L31 24L20 31Z'
const round = (sign: string) => <span className="guide-shadow" style={{ font: `400 30px/60px ${text}`, width: 60, borderRadius: 99, background: '#fff', textAlign: 'center' }}>{sign}</span>

const buttons = (
  <div className="guide-buttons" style={{ font: `500 15px/24px ${text}` }}>
    <span style={{ font: 'inherit', background: red, color: '#fff', borderRadius: 99, padding: '12px 28px' }}>Buy product</span>
    <span style={{ font: 'inherit', color: '#d00000', display: 'flex', alignItems: 'center', gap: 10 }}>
      <svg viewBox="0 0 48 48" width="28" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" aria-hidden><circle cx="24" cy="24" r="20" /><path d={link} /></svg>
      Watch video
    </span>
    {round('−')}
    {round('+')}
    <span className="guide-shadow" style={{ font: 'inherit', background: '#fff', borderRadius: 2, padding: '10px 28px' }}>STOP</span>
  </div>
)

const log = [['heat', 'Temperature over limit', 'Right now'], ['signal', 'Low connection to machine', '11:07'], ['stop', 'Emergency stop', '10:01'], ['filter', 'Low filter condition', '9:53']]

const alarms = (
  <svg viewBox="0 0 560 330" role="img" aria-label="List of four alarms, each with its icon and time">
    <rect x="10" y="8" width="540" height="308" rx="3" fill="#fff" className="guide-shadow" />
    {log.map(([icon, name, time], index) => (
      <g key={icon} transform={`translate(0 ${8 + index * 77})`} fontFamily={text}>
        {index > 0 && <path d="M88 0H550" stroke="#e4e4e2" strokeWidth="1.5" />}
        <circle cx="52" cy="38" r="21" fill="#f2f2f0" />
        <path transform="translate(28 14)" d={iconPath(icon)} fill="none" stroke={red} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <text x="90" y="35" fontWeight="500" fontSize="16" fill={black}>{name}</text>
        <text x="90" y="56" fontSize="13" fill="#6b6060">{time}</text>
        <circle cx="518" cy="38" r="9.5" fill="#6b6060" />
        <path d="M518 37v5M518 33.500h.01" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      </g>
    ))}
  </svg>
)

const timeline = (
  <svg viewBox="0 0 560 330" role="img" aria-label="Company history, with one moment selected in red">
    <g className="guide-shadow" fill="#fff">
      <rect x="196" y="122" width="220" height="48" rx="7" />
      <rect x="366" y="50" width="240" height="48" rx="7" />
    </g>
    <path d="M100 250V57a7 7 0 0 1 7 -7H326a7 7 0 0 1 7 7V91a7 7 0 0 1 -7 7H102" fill={red} />
    <path d="M100 98V250" stroke={red} strokeWidth="3" />
    <path d="M0 250H560" stroke={black} strokeOpacity=".28" strokeWidth="9" strokeDasharray="1.5 6.5" />
    <path d="M172 250V276M448 250V276" stroke={black} strokeOpacity=".4" strokeWidth="1.5" />
    <path d="M94.5 244.500h11v11h-11Z" fill={red} />
    <path d="M190.5 244.500h11v11h-11ZM360.5 244.500h11v11h-11Z" fill={black} />
    <g fontFamily={title} fontWeight="200" fontSize="19" fill={black} strokeWidth=".35">
      <text x="120" y="80" fill="#fff" stroke="#fff">SPYDER MACHINE LAUNCH</text>
      <text x="212" y="152" stroke={black}>NEW FACTORY FACILITIES</text>
      <text x="382" y="80" stroke={black}>VELOSTER MACHINE</text>
      <text x="172" y="304" fontSize="24" textAnchor="middle">2014</text>
      <text x="448" y="304" fontSize="24" textAnchor="middle">2016</text>
    </g>
  </svg>
)

const machines = (
  <svg viewBox="0 0 580 88" role="img" aria-label="Two machines, one connected and one offline">
    {[['Veloster A4', 'Connected', '#00be00'], ['Veloster A1', 'Offline', red]].map(([name, state, color], index) => (
      <g key={name} transform={`translate(${index * 300} 0)`} fontFamily={text}>
        <rect width="280" height="88" rx="3" fill="#fff" />
        <rect width="6" height="88" fill={color} />
        <text x="26" y="40" fontWeight="500" fontSize="18" fill={black}>{name}</text>
        <text x="26" y="63" fontSize="14" fill="#5e5555">{state}</text>
        <circle cx="244" cy="44" r="15" fill={color} />
        <path d={index ? 'M239 39l10 10M249 39l-10 10' : 'M237.5 44.500l4.5 4.500l8.5 -9'} fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ))}
  </svg>
)

/** CMYK is worked out from the screen colour. The Pantone references have to come from the original brand manual. */
const pantone = 'to confirm'

export const osmGuide: Guide = {
  project: 'OSM',
  // Its blocks end in the same full turn as its line and its buttons.
  round: 1,
  page: 'var(--osm-secondary)',
  links: {
    colors: {
      wide: (
        <g fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="2.5">
          {arches(800, 225, [24, 48, 72, 96, 144, 168, 192, 216], 450, 225)}
          <g strokeOpacity="1" strokeWidth="16">{arches(800, 225, [120], 450, 225)}</g>
        </g>
      ),
      narrow: (
        <g fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="3">
          {arches(620, 260, [30, 60, 90, 150], 900, 900)}
          <g strokeOpacity="1" strokeWidth="20">{arches(620, 260, [120], 900, 900)}</g>
        </g>
      ),
    },
    components: (
      <g fill="none" stroke={red} strokeOpacity=".5" strokeWidth="2.5">
        {[200, 232, 264, 296, 328, 360, 392, 424, 456].map(size => <circle key={size} cx="200" cy="190" r={size} />)}
      </g>
    ),
  },
  colors: [
    { name: 'signal-red', value: red, use: 'act here', print: { cmyk: '0 100 100 4', pantone } },
    { name: 'surface-hammer', value: deep, use: 'hammers', print: { cmyk: '0 100 100 36', pantone } },
    { name: 'surface-machine', value: black, use: 'machines', print: { cmyk: '0 28 28 93', pantone } },
    { name: 'surface-part', value: white, use: 'spare parts', print: { cmyk: '0 0 0 2', pantone } },
  ],
  scales: [
    { name: 'heat', values: heat },
    { name: 'condition', values: [red, '#fa6c00', '#ffd700', '#80cb00', '#00be00'] },
  ],
  pairs: [
    { name: 'white on hammer', surface: deep, ink: white },
    { name: 'red on machine', surface: black, ink: red },
    { name: 'red on part', surface: white, ink: red },
    { name: 'black on part', surface: white, ink: black },
  ],
  fonts: [
    { name: 'Dosis', family: title, details: ['ExtraLight 200', 'stand-in for the original'] },
    { name: 'Roboto', family: text, details: ['Regular 400', 'Medium 500'] },
  ],
  samples: [
    { name: 'type-display', font: `200 44px/50px ${title}`, text: 'Hydraulic spare parts' },
    { name: 'type-value', font: `200 36px/42px ${title}`, text: '42.5 mm' },
    { name: 'type-title', font: `500 20px/28px ${text}`, text: 'Temperature over limit' },
    { name: 'type-body', font: `400 16px/24px ${text}`, text: 'Check that and start again' },
  ],
  letters: 'Ra',
  strokes: { drawing: turns, bleed: true, names: ['line-mark', 'turn-1 to turn-5'], background: white },
  icons,
  shapes: [
    { drawing: brand, bleed: true, background: red },
    { drawing: boxes, names: ['corner-card', 'corner-flag', 'corner-round'], background: white },
    { drawing: layers, names: ['shadow-none', 'shadow-card'], background: '#ececea' },
  ],
  components: [
    { name: 'Dial', drawing: dial, background: deep, columns: 1, tokens: ['signal-red', 'turn-5', 'type-value', 'shadow-card'] },
    { name: 'Reading and alert', drawing: readings, background: '#ececea', columns: 3, tokens: ['heat-1', 'heat-2', 'heat-3', 'heat-4', 'heat-5', 'type-value', 'type-body', 'corner-card', 'shadow-card'] },
    { name: 'Alarm log', drawing: alarms, background: '#ececea', columns: 2, tokens: ['signal-red', 'icon-heat', 'type-title', 'type-body', 'corner-card', 'shadow-card'] },
    { name: 'Timeline', drawing: timeline, background: white, columns: 2, tokens: ['signal-red', 'surface-machine', 'type-display', 'corner-flag', 'line-mark'] },
    { name: 'Buttons', drawing: buttons, background: white, columns: 2, rows: 1, tokens: ['signal-red', 'type-title', 'corner-round', 'corner-card', 'shadow-card'] },
    { name: 'Machine', drawing: machines, background: black, columns: 2, rows: 1, tokens: ['condition-5', 'condition-1', 'type-title', 'corner-card'] },
  ],
}
