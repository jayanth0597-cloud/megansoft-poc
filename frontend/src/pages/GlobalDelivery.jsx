import { useState } from 'react'
import { Reveal } from '../components/motion'
import map from '../data/worldMap'

// Pin positions are real coordinates projected onto the map (see data/worldMap.js).
const { mi, hy, ch, du } = map.pins
const sites = [
  { k: 'mi', name: 'Michigan, USA', note: 'Headquarters · Since 2005', pill: 'HQ', x: mi[0], y: mi[1], lx: mi[0] + 14, ly: mi[1] - 8 },
  { k: 'hy', name: 'Hyderabad, India', note: 'Two delivery centers · Since 2014', pill: 'Delivery', x: hy[0], y: hy[1], lx: hy[0] + 14, ly: hy[1] - 2 },
  { k: 'ch', name: 'Chennai, India', note: 'Development center · 2024', pill: 'Delivery', x: ch[0], y: ch[1], lx: ch[0] + 14, ly: ch[1] + 14 },
  { k: 'du', name: 'Dubai, UAE', note: 'Development center · 2024', pill: 'Delivery', x: du[0], y: du[1], lx: du[0] - 12, ly: du[1] - 10, anchor: 'end' },
]

// Shared by Home and About: offices list + stylised world map.
export default function GlobalDelivery() {
  const [on, setOn] = useState('mi')
  return (
    <section className="bg-soft">
      <div className="container globe">
        <Reveal>
          <span className="eyebrow">Global delivery</span>
          <h2>Think globally. <span className="hl">Execute locally.</span></h2>
          <p>Headquartered in Michigan with development centers across India and the Middle East — onshore insight with offshore scale.</p>
          <div className="office-list">
            {sites.map((s) => (
              <div key={s.k} className={`office-row ${on === s.k ? 'on' : ''}`} onMouseEnter={() => setOn(s.k)} onClick={() => setOn(s.k)}>
                <div><b>{s.name}</b><small>{s.note}</small></div>
                <span className="pill">{s.pill}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="map-card" delay={150}>
          <svg viewBox={`0 0 ${map.W} ${map.H}`} role="img" aria-label="Map of Megan Soft offices in the USA, the UAE and India">
            <path className="land" d={map.base} />
            <path className="land-hi" d={map.hi} />
            <path className="country" d={map.india} />
            <path className="country" d={map.uae} />
            <text className="country-name" x={mi[0] - 88} y={mi[1] + 44}>UNITED STATES</text>
            <text className="country-name" x={du[0] - 12} y={du[1] + 18} textAnchor="end">UAE</text>
            <text className="country-name big" x={hy[0] - 20} y={ch[1] + 30} textAnchor="end">INDIA</text>
            {sites.slice(1).map((s, k) => (
              <path key={s.k} className="arc" d={`M${mi[0]} ${mi[1]} Q${(mi[0] + s.x) / 2} ${-40 + k * 30} ${s.x} ${s.y}`} style={{ animationDelay: `${-k}s` }} />
            ))}
            {sites.map((s) => (
              <g key={s.k} className={`pin ${on === s.k ? 'on' : ''}`}>
                <circle className="halo" cx={s.x} cy={s.y} r="7" />
                <circle className="core" cx={s.x} cy={s.y} r={on === s.k ? 6.5 : 5} />
                <text x={s.lx} y={s.ly} textAnchor={s.anchor || 'start'}>{s.name.split(',')[0]}</text>
              </g>
            ))}
          </svg>
        </Reveal>
      </div>
    </section>
  )
}
