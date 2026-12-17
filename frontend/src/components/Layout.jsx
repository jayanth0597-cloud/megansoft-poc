import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import logo from '../assets/logo.png'
import logoWhite from '../assets/logo-white.png'
import Icon from './Icon'
import { company, nav, offices } from '../data/content'

// Link that understands "/#section": goes to the page, then scrolls to the section.
export function SmartLink({ to, children, onClick, ...rest }) {
  const navigate = useNavigate()
  const [path, section] = to.split('#')
  if (!section) return <Link to={to} onClick={onClick} {...rest}>{children}</Link>
  return (
    <a href={`#${path || '/'}`} {...rest} onClick={(e) => {
      e.preventDefault()
      onClick?.()
      navigate(path || '/', { state: { section } })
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
              <li key={item.label}>
                {item.to.includes('#')
                  ? <SmartLink to={item.to}>{item.label}{item.children && <Icon name="down" size={14} className="caret" />}</SmartLink>
                  : <NavLink to={item.to}>{item.label}</NavLink>}
                {item.children && (
                  <div className="dropdown">
                    {item.children.map((c) => <SmartLink key={c.label} to={c.to}>{c.label}</SmartLink>)}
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
            <SmartLink to="/#capabilities">Product Engineering</SmartLink>
            <SmartLink to="/#capabilities">Cloud Capabilities</SmartLink>
            <SmartLink to="/#industries">Government</SmartLink>
            <SmartLink to="/#industries">ITSAC – Texas</SmartLink>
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
