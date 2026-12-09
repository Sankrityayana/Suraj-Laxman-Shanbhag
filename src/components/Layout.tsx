import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { colophon, profile } from '../content'

const links = [
  { to: '/', label: 'Home' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

/** Work is a parent with two children, so it gets its own small dropdown. */
const workLinks = [
  { to: '/work', label: 'Projects', desc: 'Sentinel SOC lab, in detail' },
  { to: '/research', label: 'Research Papers', desc: 'Write-ups and preprints' },
  { to: '/experience', label: 'Experience', desc: 'Roles and placements' },
]

export default function Layout() {
  const { pathname } = useLocation()
  const [subOpen, setSubOpen] = useState(false)
  const itemRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    window.scrollTo(0, 0)
    setSubOpen(false)
  }, [pathname])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSubOpen(false)
    }
    const onDown = (event: PointerEvent) => {
      if (!itemRef.current?.contains(event.target as Node)) setSubOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [])

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])

  const inWork =
    pathname.startsWith('/work') || pathname.startsWith('/research') || pathname.startsWith('/experience')

  const hoverOpen = () => {
    window.clearTimeout(closeTimer.current)
    if (!window.matchMedia('(hover: none)').matches) setSubOpen(true)
  }
  const hoverClose = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setSubOpen(false), 150)
  }

  return (
    <>
      <header className="nav">
        <div className="shell nav__inner">
          <Link to="/" className="brand">
            {profile.name}
          </Link>

          <nav className="nav__links" aria-label="Main">
            <NavLink to="/" end>
              Home
            </NavLink>

            <div
              className={`nav__item${subOpen ? ' is-open' : ''}`}
              ref={itemRef}
              onMouseEnter={hoverOpen}
              onMouseLeave={hoverClose}
            >
              <button
                type="button"
                className={`nav__parent${inWork ? ' is-active' : ''}`}
                aria-expanded={subOpen}
                aria-controls="work-submenu"
                aria-haspopup="true"
                onClick={() => setSubOpen((v) => !v)}
              >
                Work
                <span className="nav__chev" aria-hidden="true" />
              </button>

              <div id="work-submenu" className="subnav" aria-hidden={!subOpen}>
                {workLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`subnav__item${pathname === item.to ? ' is-current' : ''}`}
                    onClick={() => setSubOpen(false)}
                  >
                    <span className="subnav__label">{item.label}</span>
                    <span className="subnav__desc">{item.desc}</span>
                  </Link>
                ))}
              </div>
            </div>

            {links.slice(1).map((link) => (
              <NavLink key={link.to} to={link.to}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/contact" className="nav__cta">
            Get in touch
          </Link>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="shell">
          <div className="footer__grid">
            <div>
              <h2>Open to opportunities.</h2>
              <a href={`mailto:${profile.email}`} className="footer__mail">
                {profile.email}
              </a>
            </div>
            <div className="footer__col">
              <h3>Pages</h3>
              <ul>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/work">Projects</Link>
                </li>
                <li>
                  <Link to="/research">Research Papers</Link>
                </li>
                <li>
                  <Link to="/blog">Blog</Link>
                </li>
                <li>
                  <Link to="/experience">Experience</Link>
                </li>
                <li>
                  <Link to="/about">About</Link>
                </li>
                <li>
                  <Link to="/contact">Contact</Link>
                </li>
              </ul>
            </div>
            <div className="footer__col">
              <h3>Elsewhere</h3>
              <ul>
                {profile.socials.map((social) => (
                  <li key={social.href}>
                    <a href={social.href} target="_blank" rel="noreferrer">
                      {social.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="colophon">
            <p>
              © {new Date().getFullYear()} {profile.name}
            </p>
            <p>{colophon.updated}</p>
          </div>
        </div>
      </footer>
    </>
  )
}
