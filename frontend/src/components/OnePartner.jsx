import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Reveal, useInView } from './motion'

// a = position in the "many vendors" picture, b = position in the "one partner" picture.
const teams = [
  { name: 'Engineering', a: [112, 62, -5], b: [92, 60, 0] },
  { name: 'Cloud', a: [432, 48, 4], b: [92, 135, 0] },
  { name: 'Data', a: [530, 196, -4], b: [92, 210, 0] },
  { name: 'Integration', a: [92, 250, 5], b: [92, 285, 0] },
  { name: 'Staffing', a: [410, 362, -3], b: [92, 360, 0] },
]
const business = { a: [300, 205, 0], b: [528, 210, 0] }

const tangle = [
  'M112 62 C260 -10 330 150 300 205', 'M432 48 C470 150 380 120 300 205', 'M530 196 C450 290 380 120 300 205',
  'M92 250 C140 340 260 300 300 205', 'M410 362 C300 390 420 260 300 205', 'M112 62 C40 160 180 160 92 250',
  'M432 48 C250 60 200 250 410 362', 'M530 196 C560 330 440 270 410 362', 'M112 62 C300 120 420 110 530 196',
]
const place = ([x, y, r]) => ({ transform: `translate(${x}px, ${y}px) rotate(${r}deg)` })

const copy = {
  many: { h: ['Five vendors.', 'Five versions of the truth.'], p: 'Many enterprises buy engineering, cloud, data, integration and talent from different companies. Handoffs get lost, costs overlap and nobody owns the final result.' },
  one: { h: ['One partner.', 'One accountable team.'], p: 'Megan Soft brings all five together. The same team that plans your platform builds it, connects it, runs it and staffs it, from Michigan to Hyderabad.' },
}

export default function OnePartner() {
  const [ref, inView] = useInView(0.45)
  const [mode, setMode] = useState('many')
  const [touched, setTouched] = useState(false)

  // Shows the problem first, then resolves it once, unless the visitor takes over.
  useEffect(() => {
    if (!inView || touched) return
    const t = setTimeout(() => setMode('one'), 3200)
    return () => clearTimeout(t)
  }, [inView, touched])

  const pick = (m) => { setTouched(true); setMode(m) }
  const one = mode === 'one'
  const c = copy[mode]
  return (
    <section className="bg-soft">
      <div className="container op">
        <Reveal>
          <span className="eyebrow">Why Megan Soft</span>
          <div className="op-switch" role="group" aria-label="Compare many vendors with one partner">
            <button aria-pressed={!one} onClick={() => pick('many')}>Many vendors</button>
            <button aria-pressed={one} onClick={() => pick('one')}>With Megan Soft</button>
          </div>
          <div className="op-copy" key={mode}>
            <h2>{c.h[0]} <span className={one ? 'hl' : 'hl-navy'}>{c.h[1]}</span></h2>
            <p>{c.p}</p>
          </div>
          <Link to="/contact" className="btn btn-primary">Simplify your delivery <span className="arr">→</span></Link>
        </Reveal>
        <div ref={ref} className={`op-stage ${mode}`}>
          <svg viewBox="0 0 620 420" role="img" aria-label={one ? 'Five services flow through Megan Soft to your business' : 'Five separate vendors with tangled connections to your business'}>
            <defs>
              <linearGradient id="op-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#13b4e4" /><stop offset="1" stopColor="#6c86c8" /></linearGradient>
            </defs>
            <g className="tangle">{tangle.map((d) => <path key={d} d={d} />)}</g>
            <g className="order">
              {teams.map((t) => <path key={t.name} d={`M167 ${t.b[1]} C225 ${t.b[1]} 215 210 262 210`} />)}
              <path d="M368 210 H453" className="main" />
            </g>
            <g className="hub">
              <circle cx="315" cy="210" r="54" />
              <g transform="translate(315 210) scale(.2) translate(-236 -252)">
                <rect x="140" y="110" width="74" height="290" rx="37" fill="url(#op-g)" transform="rotate(-28 177 255)" />
                <rect x="266" y="92" width="80" height="310" rx="40" fill="#2a4aa6" transform="rotate(-28 306 247)" />
                <circle cx="118" cy="372" r="36" fill="#13b4e4" />
              </g>
              <text x="315" y="290" textAnchor="middle">Megan Soft</text>
            </g>
            {teams.map((t, k) => (
              <g key={t.name} className="team" style={{ ...place(one ? t.b : t.a), transitionDelay: `${k * 60}ms` }}>
                <rect x="-75" y="-27" width="150" height="54" rx="10" />
                <text y="-2" textAnchor="middle">{t.name}</text>
                <text y="16" textAnchor="middle" className="sub">{one ? 'same team' : 'separate vendor'}</text>
              </g>
            ))}
            <g className="biz" style={place(one ? business.b : business.a)}>
              <rect x="-75" y="-32" width="150" height="64" rx="12" />
              <text y="6" textAnchor="middle">Your business</text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  )
}
