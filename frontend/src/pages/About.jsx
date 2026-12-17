import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import BrandMark from '../components/BrandMark'
import Icon from '../components/Icon'
import { Reveal, Counter, useInView } from '../components/motion'
import { milestones, process, values } from '../data/content'
import GlobalDelivery from './GlobalDelivery'
import { CtaBand } from './Home'

export function PageHero({ crumb, eyebrow, title, text }) {
  return (
    <section className="page-hero on-dark">
      <div className="hero-bg" />
      <div className="hero-grid-lines" />
      <div className="mark-visual shape"><BrandMark /></div>
      <div className="container">
        <div className="crumbs"><Link to="/">Home</Link> / <b>{crumb}</b></div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  )
}

function Journey() {
  const [i, setI] = useState(0)
  const [auto, setAuto] = useState(true)
  const [ref, inView] = useInView(0.35)
  useEffect(() => {
    if (!auto || !inView) return
    const t = setTimeout(() => setI((i + 1) % milestones.length), 4500)
    return () => clearTimeout(t)
  }, [i, auto, inView])
  const m = milestones[i]
  const pct = (i / (milestones.length - 1)) * 80
  return (
    <section className="bg-soft" ref={ref}>
      <div className="container timeline">
        <Reveal className="sec-head">
          <div><span className="eyebrow">Our journey</span><h2>Two decades of <span className="hl">milestones</span></h2></div>
          <p>From a Michigan start-up vision to a multi-country delivery network. Select a year to explore.</p>
        </Reveal>
        <div className="tl-years">
          <div className="fill" style={{ width: `${pct}%` }} />
          {milestones.map((x, k) => (
            <button key={x.year} className={`tl-year ${k === i ? 'active' : ''} ${k <= i ? 'done' : ''}`}
              onClick={() => { setI(k); setAuto(false) }} aria-pressed={k === i}>
              <span className="dot">{String(x.year).slice(2)}’</span>
              <span>{x.year}</span>
            </button>
          ))}
        </div>
        <div className="tl-panel" key={m.year}>
          <div className="yr">{m.year}</div>
          <div><h3>{m.title}</h3><p>{m.text}</p></div>
        </div>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <PageHero crumb="About Us" eyebrow="Who we are"
        title={<>Two decades of engineering <span className="hl">excellence</span></>}
        text="A technology-driven global consulting and IT services organization helping enterprises modernize, optimize and scale with confidence." />

      <section>
        <div className="container">
          <div className="split">
            <Reveal>
              <span className="eyebrow">Our story</span>
              <h2>Built on engineering excellence. Driven by <span className="hl">innovation.</span></h2>
              <div className="story-quote">“Based in Michigan, serving clients worldwide.”</div>
            </Reveal>
            <Reveal delay={120}>
              <p><strong>Megan Soft</strong> is a technology-driven global consulting and IT services organization built on a strong foundation of engineering excellence and innovation. With over two decades of experience, we specialize in delivering high-impact enterprise solutions that help organizations modernize, optimize, and scale with confidence.</p>
              <p>Backed by a highly skilled team of technologists, architects, and industry experts, we bring deep domain knowledge across industries and a results-driven approach to every engagement.</p>
              <p>By combining cutting-edge technologies with proven delivery methodologies, Megan Soft empowers enterprises to navigate complexity, adapt to change, and achieve sustainable growth.</p>
            </Reveal>
          </div>
          <div className="values">
            {values.map((v, k) => (
              <Reveal className="value" key={v.title} delay={k * 100}>
                <div className="ic"><Icon name={v.icon} size={32} stroke={1.6} /></div>
                <h3>{v.title}</h3><p>{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="stats-band">
        <div className="container stats" style={{ borderTop: '1px solid var(--line)' }}>
          {[[20, '+', 'Years since 2005'], [5, '', 'Offices in USA, India & UAE'], [50, '%', 'Team growth in two years'], [100, '+', 'Clients served']].map(([v, s, l], k) => (
            <Reveal className="stat" key={l} delay={k * 100}><div className="num"><Counter value={v} suffix={s} /></div><div className="lbl">{l}</div></Reveal>
          ))}
        </div>
      </div>

      <Journey />

      <section>
        <div className="container">
          <Reveal className="sec-head">
            <div><span className="eyebrow">How we work</span><h2>Our standard <span className="hl">working process</span></h2></div>
            <p>A simple, proven model that keeps clients at the center — from the first conversation to go-live.</p>
          </Reveal>
          <div className="steps">
            {process.map((p, k) => (
              <Reveal className="step" key={p.title} delay={k * 140}>
                <div className="n">0{k + 1}</div>
                <h3>{p.title}</h3><p>{p.text}</p>
                <span className="chev"><Icon name="chevron" size={16} stroke={2.4} /></span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <GlobalDelivery />
      <CtaBand />
    </>
  )
}
