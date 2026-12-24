import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import logo from '../assets/logo.png'
import logoWhite from '../assets/logo-white.png'
import Icon from './Icon'
import { capabilities, company, nav, offices } from '../data/content'

// Link that understands "/#section" and "/#section:item": goes to the page, scrolls to the
// section and, when an item is given, lets that section open it (see Explorer).
export function SmartLink({ to, children, onClick, ...rest }) {
  const navigate = useNavigate()
  const [path, hash] = to.split('#')
  const [section, item] = (hash || '').split(':')
  if (!section) return <Link to={to} onClick={onClick} {...rest}>{children}</Link>
  return (
    <a href={`#${path || '/'}`} {...rest} onClick={(e) => {
      e.preventDefault()
      onClick?.()
      navigate(path || '/', { state: { section, item } })
    }}>{children}</a>
  )
}

// After each navigation: scroll to the requested section, or to the top.
function ScrollManager() {
  const { pathname, state } = useLocation()
  useEffect(() => {
    if (state?.section) {
      const go = () => document.getElementById(state.section)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setTimeout(go, 60)
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, state])
  return null
}

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [shut, setShut] = useState(false)
  const closeMega = () => { setShut(true); document.activeElement?.blur() }
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on(); window.addEventListener('scroll', on)
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <>
      <div className="topbar">
        <div className="container">
          <span className="concept"><b>CONCEPT</b> Website redesign preview for Megansoft — not the official site</span>
          <span className="right">
            <span>Michigan · Hyderabad · Chennai · Dubai</span>
            <a href={company.phoneHref}>{company.phone}</a>
          </span>
        </div>
      </div>
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <Link to="/" className="logo" aria-label="Megan Soft home"><img src={logo} alt="Megan Soft — Expertise. Excellence." /></Link>
          <ul className="menu">
            {nav.map((item) => (
              <li key={item.label} className={shut ? 'shut' : ''} onMouseLeave={() => setShut(false)} onFocus={() => setShut(false)}>
                {item.to.includes('#')
                  ? <SmartLink to={item.to}>{item.label}{item.mega && <Icon name="down" size={14} className="caret" />}</SmartLink>
                  : <NavLink to={item.to}>{item.label}</NavLink>}
                {item.mega && (
                  <div className="mega">
                    <div className="mega-grid">
                      {capabilities.map((c) => (
                        <SmartLink key={c.key} to={`/#capabilities:${c.key}`} onClick={closeMega}>
                          <span className="ic"><Icon name={c.icon} size={22} /></span>
                          <span><b>{c.title}</b><small>{c.short}</small></span>
                        </SmartLink>
                      ))}
                    </div>
                    <Link to="/contact" className="mega-foot" onClick={closeMega}>Not sure where to start? <b>Talk to an expert <span className="arr">→</span></b></Link>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <Link to="/contact" className="btn btn-primary">Contact Us <span className="arr">→</span></Link>
          <button className="burger" aria-label="Open menu" onClick={() => setOpen(true)}><span /><span /><span /></button>
        </div>
      </header>
      <div className={`mobile-nav ${open ? 'open' : ''}`}>
        <div className="mtop">
          <img src={logo} alt="Megan Soft" style={{ height: 38 }} />
          <button className="close" aria-label="Close menu" onClick={() => setOpen(false)}>×</button>
        </div>
        {nav.map((i) => <SmartLink key={i.label} to={i.to} className="m" onClick={() => setOpen(false)}>{i.label}</SmartLink>)}
        <SmartLink to="/contact" className="m" onClick={() => setOpen(false)}>Contact Us</SmartLink>
      </div>
    </>
  )
}

function Footer() {
  const hq = offices[0]
  return (
    <footer className="footer">
      <div className="container">
        <div className="f-grid">
          <div>
            <img src={logoWhite} alt="Megan Soft" />
            <p>Global IT consulting and engineering with over two decades of proven delivery. Based in Michigan, serving clients worldwide.</p>
          </div>
          <div>
            <h4>Company</h4>
            <Link to="/about">About Us</Link>
            <SmartLink to="/#industries">Clientele</SmartLink>
            <SmartLink to="/#talent">Careers</SmartLink>
            <Link to="/contact">Contact Us</Link>
          </div>
          <div>
            <h4>Capabilities</h4>
            <SmartLink to="/#capabilities:product">Product Engineering</SmartLink>
            <SmartLink to="/#capabilities:cloud">Cloud Capabilities</SmartLink>
            <SmartLink to="/#government">Government</SmartLink>
            <SmartLink to="/#government">ITSAC – Texas</SmartLink>
          </div>
          <div>
            <h4>Head Office</h4>
            <address>{hq.address}</address>
            <a href={hq.phoneHref} style={{ marginTop: '.8rem', color: '#fff' }}>{hq.phone}</a>
          </div>
        </div>
        <div className="f-bottom">
          <span>©2026 Megansoft Inc, Michigan, United States. All rights reserved.</span>
          <span>Built with React &amp; Python (FastAPI) · Concept preview</span>
        </div>
      </div>
    </footer>
  )
}

function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700)
    window.addEventListener('scroll', on)
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <button className={`back-top ${show ? 'show' : ''}`} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <Icon name="up" size={22} stroke={2.2} />
    </button>
  )
}

export default function Layout() {
  return (
    <>
      <ScrollManager />
      <Header />
      <main><Outlet /></main>
      <Footer />
      <BackToTop />
    </>
  )
}
