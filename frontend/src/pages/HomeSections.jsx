import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import { Reveal } from '../components/motion'
import { gains, industries, platforms } from '../data/content'

export function Gains() {
  return (
    <section className="gains on-dark">
      <div className="container">
        <Reveal className="sec-head">
          <div><span className="eyebrow">What clients gain</span><h2>Less to manage. <span className="hl">More delivered.</span></h2></div>
          <p>The practical difference of working with one engineering-led partner.</p>
        </Reveal>
        <div className="gain-grid">
          {gains.map((g, k) => (
            <Reveal className="gain" key={g.title} delay={k * 120}>
              <div className="fig">{g.big}<small>{g.unit}</small></div>
              <h3>{g.title}</h3>
              <p>{g.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Industries() {
  const [key, setKey] = useState(industries[0].key)
  const s = industries.find((x) => x.key === key)
  return (
    <section id="industries">
      <div className="container">
        <Reveal className="sec-head">
          <div><span className="eyebrow">Industries and clientele</span><h2>Six industries. <span className="hl">One engineering standard.</span></h2></div>
          <p>Every solution is shaped around the regulatory, operational and business realities of the sector it serves.</p>
        </Reveal>
        <Reveal className="itabs">
          <div className="itab-row" role="group" aria-label="Industries">
            {industries.map((x) => (
              <button key={x.key} aria-pressed={x.key === key} onClick={() => setKey(x.key)}><Icon name={x.icon} size={26} stroke={1.6} />{x.title}</button>
            ))}
          </div>
          <div className="itab-panel" key={key}>
            <Icon name={s.icon} size={300} stroke={0.5} className="ghost" />
            <div>
              <h3>{s.head}</h3>
              <p>{s.text}</p>
              <Link to="/contact" className="btn btn-cyan">Talk to our {s.title} team <span className="arr">→</span></Link>
            </div>
            <div className="clients">
              <span>{s.key === 'gov' ? 'State governments served' : 'Clients include'}</span>
              <ul>{s.clients.map((n) => <li key={n}>{n}</li>)}</ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Platforms() {
  // Two copies side by side make the loop seamless; the second is hidden from screen readers.
  const row = (hidden) => <ul aria-hidden={hidden}>{[...platforms, ...platforms].map((p, k) => <li key={k} aria-hidden={k >= platforms.length || undefined}>{p}</li>)}</ul>
  return (
    <div className="platforms">
      <div className="container">
        <span className="lbl">Our cloud partners and platforms</span>
        <div className="belt"><div className="track">{row(undefined)}{row(true)}</div></div>
      </div>
    </div>
  )
}

export function Government() {
  const buyers = ['Texas state agencies', 'Cities, counties and municipalities', 'Public school districts', 'Institutions of higher education', 'County and public hospitals', 'Public safety entities']
  return (
    <section id="government" className="bg-soft">
      <div className="container gov">
        <Reveal>
          <span className="eyebrow">Government and ITSAC – Texas</span>
          <h2>Public missions, <span className="hl">staffed and delivered</span></h2>
          <p>Agencies face aging systems, rising security threats and a shortage of skilled IT professionals. Megan Soft answers with proven engineering and a bench of pre-screened specialists.</p>
          <ul className="checks">
            {['Pre-screened talent across cloud, data engineering, DevOps, Java and Python', 'Sourcing to onboarding handled under one service', 'Two decades of delivery, headquartered in Michigan'].map((t) => (
              <li key={t}><Icon name="check" size={20} stroke={2.6} />{t}</li>
            ))}
          </ul>
          <Link to="/contact" className="btn btn-primary">Request a quote <span className="arr">→</span></Link>
        </Reveal>
        <Reveal className="contract" delay={120}>
          <header>
            <div><small>Awarded vendor · Texas DIR</small><b>DIR-CPO-5639</b></div>
            <Icon name="shield" size={46} stroke={1.4} />
          </header>
          <p>Information Technology Staffing Augmentation Contracts (ITSAC), at set not-to-exceed labor rates.</p>
          <h4>Who can use this contract</h4>
          <ul>{buyers.map((b) => <li key={b}>{b}</li>)}</ul>
          <a className="link-arrow" href="https://www.dir.texas.gov" target="_blank" rel="noopener noreferrer">Visit Texas DIR <span className="arr">→</span></a>
        </Reveal>
      </div>
    </section>
  )
}
