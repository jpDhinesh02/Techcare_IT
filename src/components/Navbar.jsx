import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import { businessConfig } from '../config/businessConfig'

const links = [
  ['Home', '/'], ['Services', '/services'], ['Business Solutions', '/business-solutions'],
  ['Home Solutions', '/home-solutions'], ['About', '/about'], ['Our Team', '/team'], ['Contact', '/contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    const onKeyDown = event => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 1100) setOpen(false)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    document.body.classList.toggle('menu-open', open)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
      document.body.classList.remove('menu-open')
    }
  }, [open])

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container nav-inner">
        <Link className="brand" to="/" onClick={() => setOpen(false)} aria-label={`${businessConfig.name} home`}>
          <span className="brand-mark">TC</span>
          <span className="brand-copy"><strong>Take Care</strong><small>IT Support</small></span>
        </Link>
        <nav className={`nav-links ${open ? 'open' : ''}`} id="main-navigation" aria-label="Main navigation">
          {links.map(([label, to]) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
          <Link className="nav-mobile-cta" to="/contact" onClick={() => setOpen(false)}>Get IT Support</Link>
        </nav>
        <div className="nav-actions">
          {businessConfig.phones.primary && <a className="nav-phone" href={`tel:${businessConfig.phones.primary}`} aria-label="Call Take Care IT Support"><Phone size={16} /></a>}
          <Link className="nav-cta" to="/contact" onClick={() => setOpen(false)}>Get IT Support</Link>
          <button className="menu-button" type="button" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-controls="main-navigation" aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
  )
}
