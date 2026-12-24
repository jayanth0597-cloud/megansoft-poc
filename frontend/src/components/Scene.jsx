// Animated line illustrations for the capability explorer, drawn in the logo colours.
// Classes: ln = quiet line, hi = cyan line, fl = moving dashes, bx = panel, dt = pulsing dot.

function Product() {
  const lines = [[0, 90], [18, 130], [18, 70], [36, 110], [18, 95], [0, 60]]
  return (
    <>
      <rect className="bx" x="120" y="40" width="330" height="220" rx="12" />
      <path className="ln" d="M120 72h330" />
      <circle className="dt" cx="140" cy="56" r="4" /><circle cx="156" cy="56" r="4" fill="#6c86c8" /><circle cx="172" cy="56" r="4" fill="#2a4aa6" />
      {lines.map(([x, w], k) => <rect key={k} className="grow" style={{ animationDelay: `${k * 0.15}s` }} x={146 + x} y={96 + k * 24} width={w} height="8" rx="4" fill={k % 2 ? '#13b4e4' : '#6c86c8'} />)}
      <rect className="hi" x="318" y="96" width="108" height="62" rx="8" />
      <path className="hi fl" d="M330 146l22-22 18 14 32-30" />
      <rect className="ln" x="318" y="172" width="48" height="60" rx="8" /><rect className="ln" x="378" y="172" width="48" height="60" rx="8" />
      <rect className="bx solid" x="424" y="112" width="92" height="170" rx="16" />
      <rect className="hi" x="438" y="136" width="64" height="44" rx="6" />
      <path className="ln" d="M438 196h64M438 212h44" /><rect x="438" y="234" width="64" height="20" rx="10" fill="#13b4e4" />
    </>
  )
}

function Cloud() {
  const nodes = [[150, 240], [265, 262], [375, 262], [490, 240]]
  return (
    <>
      <path className="bx" d="M235 170a48 48 0 01-4-95 70 70 0 01134-14 54 54 0 0148 109z" />
      <path className="hi" d="M300 142V96M280 114l20-20 20 20" /><path className="ln" d="M345 96v46M325 124l20 20 20-20" />
      {nodes.map(([x, y], k) => (
        <g key={x}>
          <path className="hi fl" style={{ animationDelay: `${-k * 0.5}s` }} d={`M${x} ${y - 20}C${x} ${y - 55} ${290 + k * 20} 215 ${290 + k * 20} 170`} />
          <rect className="bx solid" x={x - 34} y={y - 20} width="68" height="36" rx="7" /><path className="ln" d={`M${x - 20} ${y - 2}h24`} /><circle className="dt" cx={x + 20} cy={y - 2} r="4" />
        </g>
      ))}
    </>
  )
}

function Data() {
  const bars = [46, 78, 60, 112, 94, 142]
  return (
    <>
      {[70, 120, 170, 220].map((y, k) => (
        <g key={y}><path className="hi fl" style={{ animationDelay: `${-k * 0.4}s` }} d={`M60 ${y}C140 ${y} 150 150 210 150`} /><circle className="dt" cx="60" cy={y} r="5" /></g>
      ))}
      <path className="bx solid" d="M210 100v100c0 14 26 24 58 24s58-10 58-24V100" /><ellipse className="bx solid" cx="268" cy="100" rx="58" ry="22" />
      <path className="hi" d="M210 134c0 14 26 24 58 24s58-10 58-24M210 168c0 14 26 24 58 24s58-10 58-24" />
      <path className="hi fl" d="M326 150h46" />
      <path className="ln" d="M384 240h196" />
      {bars.map((h, k) => <rect key={k} className="rise" style={{ animationDelay: `${k * 0.1}s` }} x={394 + k * 31} y={238 - h} width="20" height={h} rx="4" fill={k === 5 ? '#13b4e4' : '#4a66b8'} />)}
    </>
  )
}

function Integration() {
  const sat = [[130, 80], [130, 220], [320, 48], [320, 252], [510, 80], [510, 220]]
  return (
    <>
      {sat.map(([x, y], k) => <path key={k} className="hi fl" style={{ animationDelay: `${-k * 0.3}s` }} d={`M${x} ${y}Q${(x + 320) / 2} ${y} 320 150`} />)}
      {sat.map(([x, y], k) => <g key={k}><rect className="bx solid" x={x - 44} y={y - 24} width="88" height="48" rx="9" /><path className="ln" d={`M${x - 24} ${y - 6}h48M${x - 24} ${y + 8}h30`} /></g>)}
      <circle className="bx solid" cx="320" cy="150" r="46" /><circle className="ln spin" cx="320" cy="150" r="60" strokeDasharray="4 9" />
      <path className="hi" d="M312 134l-16 16 16 16M328 134l16 16-16 16" />
    </>
  )
}

function Government() {
  return (
    <>
      <path className="bx" d="M150 116L290 44l140 72z" /><path className="hi" d="M150 116h280" />
      {[176, 228, 280, 332, 384].map((x) => <rect key={x} className="bx" x={x - 1} y="130" width="22" height="88" rx="4" />)}
      <path className="ln" d="M158 232h264M142 250h296" /><circle className="dt" cx="290" cy="88" r="9" />
      <path className="bx solid" d="M478 108l52 22v44c0 36-22 60-52 72-30-12-52-36-52-72v-44z" /><path className="hi draw" d="M456 176l16 17 30-34" />
    </>
  )
}

function Itsac() {
  const hit = [2, 7, 9, 12]
  return (
    <>
      {Array.from({ length: 15 }, (_, k) => {
        const x = 110 + (k % 5) * 66, y = 72 + Math.floor(k / 5) * 82, on = hit.includes(k)
        return (
          <g key={k} className={on ? 'pick' : ''} style={{ animationDelay: `${hit.indexOf(k) * 0.3}s` }}>
            <circle cx={x} cy={y - 10} r="11" className={on ? 'hi' : 'ln'} /><path className={on ? 'hi' : 'ln'} d={`M${x - 20} ${y + 26}c2-16 10-24 20-24s18 8 20 24`} />
          </g>
        )
      })}
      <path className="hi fl" d="M402 150h54" />
      <rect className="bx solid" x="456" y="66" width="120" height="168" rx="12" />
      {[96, 130, 164, 198].map((y, k) => <g key={y}><circle className="dt" style={{ animationDelay: `${k * 0.3}s` }} cx="480" cy={y + 4} r="6" /><path className="ln" d={`M498 ${y}h54M498 ${y + 10}h34`} /></g>)}
    </>
  )
}

const scenes = { product: Product, cloud: Cloud, data: Data, integration: Integration, government: Government, itsac: Itsac }

export default function Scene({ name }) {
  const Art = scenes[name]
  return <svg className="scene" viewBox="0 0 640 300" aria-hidden="true"><Art /></svg>
}
