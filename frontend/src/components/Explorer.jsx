import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Icon from './Icon'
import Scene from './Scene'
import { Reveal } from './motion'
import { capabilities } from '../data/content'

// List of capabilities beside one detail panel. Menu links such as "/#capabilities:cloud"
// arrive as location.state.item and open the matching entry.
export default function Explorer() {
  const { state } = useLocation()
  const [key, setKey] = useState(capabilities[0].key)
  useEffect(() => {
    if (state?.section === 'capabilities' && capabilities.some((c) => c.key === state.item)) setKey(state.item)
  }, [state])

  const c = capabilities.find((x) => x.key === key)
  return (
    <section id="capabilities">
      <div className="container">
        <Reveal className="sec-head">
          <div><span className="eyebrow">What we do</span><h2>Specialists in the detail. <span className="hl">Partners in the outcome.</span></h2></div>
          <p>Strategic consulting combined with hands-on engineering. Choose a capability to see what it covers.</p>
        </Reveal>
        <Reveal className="ex">
          <div className="ex-list" role="group" aria-label="Capabilities">
            {capabilities.map((x) => (
              <button key={x.key} aria-pressed={x.key === key} onClick={() => setKey(x.key)}>
                <Icon name={x.icon} size={22} />
                <span><b>{x.title}</b><small>{x.short}</small></span>
              </button>
            ))}
          </div>
          <div className="ex-panel" key={key}>
            <div className="ex-scene"><Scene name={key} /></div>
            <div className="ex-body">
              <h3>{c.lead}</h3>
              <p>{c.text}</p>
              <ul>{c.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              <Link to="/contact" className="link-arrow">Discuss {c.title} <span className="arr">→</span></Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
