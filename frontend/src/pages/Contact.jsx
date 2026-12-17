import { useEffect, useState } from 'react'
import Icon from '../components/Icon'
import { Reveal } from '../components/motion'
import { company, offices, topics, timelines } from '../data/content'
import { PageHero } from './About'

// Where the Python backend lives. Empty = same server (production) or the Vite proxy (development).
const API_URL = import.meta.env.VITE_API_URL || ''

const empty = { name: '', email: '', phone: '', subject: '', message: '', website: '' }
const rules = {
  name: (v) => v.trim().length > 1 || 'Please enter your name.',
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Please enter a valid business email.',
  message: (v) => v.trim().length > 9 || 'Tell us a little about your challenge (10+ characters).',
}

function Field({ id, label, type = 'text', value, onChange, error, full, textarea, max }) {
  const Tag = textarea ? 'textarea' : 'input'
  return (
    <div className={`field ${full ? 'full' : ''} ${error ? 'bad' : ''}`}>
      <Tag id={id} type={textarea ? undefined : type} placeholder=" " value={value} maxLength={max}
        onChange={(e) => onChange(id, e.target.value)} aria-invalid={!!error} />
      <label htmlFor={id}>{label}</label>
      {textarea && <span className="count">{value.length} / {max}</span>}
      {error && <div className="err">{error}</div>}
    </div>
  )
}

function ContactForm() {
  const [form, setForm] = useState(empty)
  const [topicSel, setTopicSel] = useState([])
  const [timeline, setTimeline] = useState('')
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done | error
  const [result, setResult] = useState(null)

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }))
    if (errors[k] && rules[k]?.(v) === true) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  async function submit(e) {
    e.preventDefault()
    const errs = {}
    for (const k in rules) { const r = rules[k](form[k]); if (r !== true) errs[k] = r }
    setErrors(errs)
    if (Object.keys(errs).length) { document.getElementById(Object.keys(errs)[0])?.focus(); return }

    setStatus('sending')
    const payload = { ...form, topics: topicSel, timeline }
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
      })
      if (res.status === 422) {
        const data = await res.json()
        const fieldErrs = {}
        for (const d of data.detail || []) fieldErrs[d.loc?.at(-1)] = d.msg
        setErrors(fieldErrs); setStatus('idle'); return
      }
      if (!res.ok || !res.headers.get('content-type')?.includes('json')) throw new Error('no-backend')
      setResult(await res.json())
      setStatus('done')
    } catch {
      // Static hosting (e.g. GitHub Pages) has no Python backend: show the confirmation in demo mode.
      setResult({ reference: null, demo: true })
      setStatus('done')
    }
  }

  if (status === 'done') {
    return (
      <div className="success" role="status">
        <div className="tick"><svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></div>
        <h3>Thank you, {form.name.trim().split(' ')[0]}!</h3>
        <p>Your message has been received. Our team will be in touch soon.</p>
        {result?.reference && <span className="ref">Reference: {result.reference}</span>}
        {result?.demo && <span className="ref">Demo mode — the backend is not connected on this preview link</span>}
        <div style={{ marginTop: '1.8rem' }}>
          <button className="btn btn-outline-dark" onClick={() => { setForm(empty); setTopicSel([]); setTimeline(''); setStatus('idle') }}>Send another message</button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate>
      <h2>Reach out to us</h2>
      <p className="hint">Tell us what you are building or improving, the systems or devices involved, and your preferred timeline. A short description of the current challenge helps us bring the right engineering practice into the conversation.</p>

      <p className="q">What can we help with?</p>
      <div className="chips">
        {topics.map((t) => (
          <button type="button" key={t} className={`chip ${topicSel.includes(t) ? 'on' : ''}`} aria-pressed={topicSel.includes(t)}
            onClick={() => setTopicSel((s) => s.includes(t) ? s.filter((x) => x !== t) : [...s, t])}>{t}</button>
        ))}
      </div>
      <p className="q">Preferred timeline</p>
      <div className="chips">
        {timelines.map((t) => (
          <button type="button" key={t} className={`chip ${timeline === t ? 'on' : ''}`} aria-pressed={timeline === t}
            onClick={() => setTimeline(timeline === t ? '' : t)}>{t}</button>
        ))}
      </div>

      <div className="fields">
        <Field id="name" label="Name" value={form.name} onChange={set} error={errors.name} />
        <Field id="email" label="Business email" type="email" value={form.email} onChange={set} error={errors.email} />
        <Field id="phone" label="Phone" type="tel" value={form.phone} onChange={set} error={errors.phone} />
        <Field id="subject" label="Subject" value={form.subject} onChange={set} error={errors.subject} />
        <Field id="message" label="Message" textarea full max={2000} value={form.message} onChange={set} error={errors.message} />
        {/* Hidden spam trap: real visitors never fill this in. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website}
          onChange={(e) => set('website', e.target.value)} style={{ position: 'absolute', left: '-9999px' }} />
      </div>
      <div className="form-foot">
        <small>By submitting, you agree to be contacted by Megan Soft about your enquiry.</small>
        <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : <>Send message <span className="arr">→</span></>}
        </button>
      </div>
    </form>
  )
}

function useClock(tz) {
  const calc = () => {
    const now = new Date()
    const time = now.toLocaleTimeString('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit' })
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'short', hour: 'numeric', hour12: false })
      .formatToParts(now).map((p) => [p.type, p.value]))
    const h = Number(parts.hour) % 24
    return { time, open: !['Sat', 'Sun'].includes(parts.weekday) && h >= 9 && h < 18 }
  }
  const [s, setS] = useState(calc)
  useEffect(() => { const t = setInterval(() => setS(calc()), 30000); return () => clearInterval(t) }, [tz])
  return s
}

function OfficeCard({ o, delay }) {
  const { time, open } = useClock(o.tz)
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.address)}`
  return (
    <Reveal className={`oc ${o.hq ? 'hq' : ''}`} delay={delay}>
      <div className="top">
        <span className="flag">{o.label}</span>
        <span className="clock"><i className={open ? 'open' : ''} />{time} · {open ? 'Open' : 'Closed'}</span>
      </div>
      <h3>{o.city}</h3>
      <address>{o.address}</address>
      <a className="tel" href={o.phoneHref}>{o.phone}</a>
      <a className="link-arrow" href={maps} target="_blank" rel="noopener noreferrer">Get directions <span className="arr">→</span></a>
    </Reveal>
  )
}

export default function Contact() {
  return (
    <>
      <PageHero crumb="Contact Us" eyebrow="Contact us"
        title={<>Let’s talk about what you’re <span className="hl">building next</span></>}
        text="Headquartered in Michigan, operating worldwide. Tell us about your challenge and we’ll bring the right engineering practice into the conversation." />

      <section style={{ paddingTop: 0 }}>
        <div className="container contact-grid">
          <Reveal className="form-card"><ContactForm /></Reveal>
          <div className="aside">
            <Reveal className="aside-card" delay={120}>
              <h3>What happens next</h3>
              {[['We review your note', 'The right practice lead reads your challenge.'], ['Discovery call', 'We learn your goals, systems and constraints.'], ['Tailored proposal', 'A clear plan, team and timeline.']].map(([h, p], k) => (
                <div className="nx" key={h}><span className="n">{k + 1}</span><div><h4>{h}</h4><p>{p}</p></div></div>
              ))}
            </Reveal>
            <Reveal className="aside-card dark" delay={220}>
              <h3>Prefer to call?</h3>
              <p>Speak with our head office in Michigan.</p>
              <a className="tel" href={company.phoneHref}>{company.phone}</a>
              <span style={{ display: 'inline-flex', gap: '.5rem', alignItems: 'center', color: '#fff' }}><Icon name="pin" size={18} /> Livonia, Michigan</span>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-soft">
        <div className="container">
          <Reveal className="sec-head">
            <div><span className="eyebrow">Our offices</span><h2>Headquartered in Michigan, <span className="hl">operating worldwide</span></h2></div>
            <p>Local time and office hours update live, so you know who’s at their desk right now.</p>
          </Reveal>
          <div className="office-cards">
            {offices.map((o, k) => <OfficeCard key={o.city} o={o} delay={k * 100} />)}
          </div>
        </div>
      </section>
    </>
  )
}
