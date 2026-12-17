import { useState } from 'react'
import { Reveal } from '../components/motion'

const sites = [
  { k: 'mi', name: 'Michigan, USA', note: 'Headquarters · Since 2005', pill: 'HQ', x: 205, y: 150, lx: 222, ly: 145 },
  { k: 'hy', name: 'Hyderabad, India', note: 'Two delivery centers · Since 2014', pill: 'Delivery', x: 556, y: 200, lx: 572, ly: 196 },
  { k: 'ch', name: 'Chennai, India', note: 'Development center · 2024', pill: 'Delivery', x: 566, y: 232, lx: 582, ly: 250 },
  { k: 'du', name: 'Dubai, UAE', note: 'Development center · 2024', pill: 'Delivery', x: 494, y: 196, lx: 440, ly: 222 },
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
          <svg viewBox="0 0 800 550" role="img" aria-label="Map of Megan Soft offices">
            <defs>
              <pattern id="gd-dots" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.7" fill="rgba(140,180,240,.42)" /></pattern>
            </defs>
            <g fill="url(#gd-dots)">
              <path d="M70 110 Q140 60 250 80 Q300 120 270 170 Q230 210 240 250 Q200 270 170 230 Q120 200 90 170 Z" />
              <path d="M230 280 Q280 270 300 320 Q290 400 250 440 Q230 380 220 330 Z" />
              <path d="M370 90 Q430 70 470 95 Q460 140 420 150 Q380 140 370 120 Z" />
              <path d="M390 170 Q460 160 480 210 Q470 300 430 350 Q400 300 385 240 Z" />
              <path d="M470 80 Q600 50 720 100 Q730 170 650 210 Q600 230 560 210 Q520 180 480 150 Z" />
              <path d="M650 320 Q710 310 730 350 Q700 390 650 370 Z" />
            </g>
            {sites.slice(1).map((s, k) => (
              <path key={s.k} className="arc" d={`M205 150 Q${(205 + s.x) / 2} ${20 + k * 15} ${s.x} ${s.y}`} style={{ animationDelay: `${-k}s` }} />
            ))}
            {sites.map((s) => (
              <g key={s.k} className={`pin ${on === s.k ? 'on' : ''}`}>
                <circle className="halo" cx={s.x} cy={s.y} r="8" />
                <circle className="core" cx={s.x} cy={s.y} r={on === s.k ? 8 : 6} />
                <text x={s.lx} y={s.ly}>{s.name.split(',')[0]}</text>
              </g>
            ))}
          </svg>
        </Reveal>
      </div>
    </section>
  )
}
