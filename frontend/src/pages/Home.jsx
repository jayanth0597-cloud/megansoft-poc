import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import BrandMark from '../components/BrandMark'
import Icon from '../components/Icon'
import { Reveal, Counter } from '../components/motion'
import { SmartLink } from '../components/Layout'
import { heroSlides, stats, capabilities, industries, talent, vision, mission } from '../data/content'
import GlobalDelivery from './GlobalDelivery'

const SLIDE_MS = 7000

function Hero() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused) return
    const t = setTimeout(() => setI((i + 1) % heroSlides.length), SLIDE_MS)
    return () => clearTimeout(t)
  }, [i, paused])

  return (
    <section className="hero" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="hero-bg" />
      <div className="hero-grid-lines" />
      <div className="container">
        <div className="slide-text">
          {heroSlides.map((s, k) => (
            <div key={k} className={`slide ${k === i ? 'active' : ''}`} aria-hidden={k !== i}>
              <span className="kicker">{s.kicker}</span>
              <h1>{s.title[0]} <span className="hl">{s.title[1]}</span></h1>
              <p>{s.text}</p>
              <div className="actions">
                <SmartLink to={s.cta.to} className="btn btn-cyan" tabIndex={k === i ? 0 : -1}>{s.cta.label} <span className="arr">→</span></SmartLink>
                <Link to="/contact" className="btn btn-outline" tabIndex={k === i ? 0 : -1}>Talk to an expert</Link>
              </div>
            </div>
          ))}
        </div>
        <div className="mark-visual">
          <BrandMark />
          <div className="float-card c1"><span className="ic"><Icon name="chart" size={22} /></span><span><b>20+</b><small>Years of delivery</small></span></div>
          <div className="float-card c2"><span className="ic"><Icon name="globe" size={22} /></span><span><b>100+</b><small>Clients worldwide</small></span></div>
        </div>
      </div>
      <div className="hero-tabs">
        <div className="container">
          {heroSlides.map((s, k) => (
            <button key={k} className={`hero-tab ${k === i ? 'active' : ''}`} onClick={() => setI(k)}
              style={{ '--dur': `${SLIDE_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }}>
              <span className="prog" style={{ animationPlayState: paused ? 'paused' : 'running' }} />
              <small>0{k + 1}</small>{s.tab}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

function Stats() {
  return (
    <div className="stats-band">
      <div className="container stats">
        {stats.map((s, k) => (
          <Reveal className="stat" key={s.label} delay={k * 100}>
            <div className="num"><Counter value={s.value} suffix={s.suffix} /></div>
            <div className="lbl">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

function Intro() {
  return (
    <section>
      <div className="container split">
        <Reveal>
          <span className="eyebrow">A trusted partner</span>
          <h2>A Trusted Partner in <span className="hl">Digital Transformation</span></h2>
          <p><strong>Megan Soft</strong> is a global IT consulting and engineering firm with over two decades of proven delivery in enterprise technology transformation. We specialize in product engineering, cloud operations, data engineering and enterprise integration.</p>
          <p>With a strong global delivery model, an experienced talent base and high employee retention, we consistently deliver complex, mission-critical solutions at scale.</p>
          <ul className="checks">
            {['Engineering-led approach that reduces complexity', 'Cloud-first capabilities for scale', 'We think globally and execute locally'].map((t) => (
              <li key={t}><Icon name="check" size={20} stroke={2.6} />{t}</li>
            ))}
          </ul>
          <Link to="/about" className="btn btn-primary">More about us <span className="arr">→</span></Link>
        </Reveal>
        <div className="vm-stack">
          <Reveal className="vm v" delay={100}><span className="tag">Our Vision</span><p>{vision}</p><span className="big">VISION</span></Reveal>
          <Reveal className="vm m" delay={220}><span className="tag">Our Mission</span><p>{mission}</p><span className="big">MISSION</span></Reveal>
        </div>
      </div>
    </section>
  )
}

function Capabilities() {
  return (
    <section className="bg-soft" id="capabilities">
      <div className="container">
        <Reveal className="sec-head">
          <div><span className="eyebrow">What we do</span><h2>Capabilities that <span className="hl">move enterprises forward</span></h2></div>
          <p>Strategic consulting combined with hands-on engineering execution — across the full enterprise technology landscape.</p>
        </Reveal>
        <div className="cards-3">
          {capabilities.map((c, k) => (
            <Reveal className="cap" key={c.title} delay={(k % 3) * 120}>
              <span className="num">0{k + 1}</span>
              <div className="ic"><Icon name={c.icon} size={30} /></div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <Link to="/contact" className="link-arrow">Learn more <span className="arr">→</span></Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Industries() {
  const sectors = [
    { icon: 'car', title: 'Leading Enterprises', text: 'Modernizing core systems for enterprises, including a preferred-vendor relationship with Auto OEM clients.' },
    { icon: 'building', title: 'Government Agencies', text: 'Preferred vendor for State Government programs and ITSAC staffing contracts in Texas.' },
    { icon: 'chip', title: 'Technology Providers', text: 'Engineering capacity and cloud expertise that help technology companies deliver faster.' },
  ]
  const loop = [...industries, ...industries]
  return (
    <section className="industries on-dark" id="industries">
      <div className="container">
        <Reveal className="sec-head">
          <div><span className="eyebrow">Who we serve</span><h2>Trusted by enterprises, <span className="hl">governments</span> and technology leaders</h2></div>
          <p>We adapt delivery to each client’s scale, compliance needs and pace of change.</p>
        </Reveal>
        <div className="ind-grid">
          {sectors.map((s, k) => (
            <Reveal className="ind" key={s.title} delay={k * 120}>
              <div className="ic"><Icon name={s.icon} size={36} stroke={1.5} /></div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <Link to="/contact" className="link-arrow">Partner with us <span className="arr">→</span></Link>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="track">{loop.map((t, k) => <span key={k}>{t}</span>)}</div>
      </div>
    </section>
  )
}

function Talent() {
  return (
    <section id="talent">
      <div className="container">
        <Reveal className="sec-head">
          <div><span className="eyebrow">Talent solutions</span><h2>We connect you with <span className="hl">top talent</span></h2></div>
          <p>Three engagement models — choose the level of flexibility and commitment that fits your goals.</p>
        </Reveal>
        <div className="talent-grid">
          {talent.map((t, k) => (
            <Reveal className="tcard" key={t.title} delay={k * 120}>
              <div className="n">0{k + 1}</div>
              <h3>{t.title}</h3>
              <div className="tag">{t.tag}</div>
              <p>{t.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CtaBand() {
  return (
    <section>
      <div className="container">
        <Reveal className="cta-band">
          <div>
            <h2>Ready to modernize, optimize and scale?</h2>
            <p>Start with a discovery conversation with our engineering leaders.</p>
          </div>
          <Link to="/contact" className="btn">Start a conversation <span className="arr">→</span></Link>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Intro />
      <Capabilities />
      <Industries />
      <Talent />
      <GlobalDelivery />
      <CtaBand />
    </>
  )
}
