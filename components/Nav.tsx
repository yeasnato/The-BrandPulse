'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const NAV_LINKS = [
  { label: 'Services',  href: '#services'  },
  { label: 'Process',   href: '#process'   },
  { label: 'Work',      href: '#work'       },
  { label: 'About',     href: '#about'      },
  { label: 'FAQ',       href: '#faq'        },
]

export default function Nav() {
  const [scrolled,    setScrolled]    = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)
  const [activeHash,  setActiveHash]  = useState('')
  const mobileMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 900) setMobileOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Track active section
  useEffect(() => {
    const sections = NAV_LINKS.map(l => l.href.replace('#', ''))
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setActiveHash(`#${e.target.id}`)
        })
      },
      { threshold: 0.3 }
    )
    sections.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  // Trap focus in mobile menu
  useEffect(() => {
    if (mobileOpen) {
      mobileMenuRef.current?.focus()
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const closeMenu = () => setMobileOpen(false)

  return (
    <>
      <style>{`
        .nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 500;
          padding: 20px var(--pad-x);
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: background 0.4s, backdrop-filter 0.4s, border-color 0.4s, padding 0.3s;
        }
        .nav.scrolled {
          background: rgba(5, 5, 5, 0.94);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border);
          padding-top: 14px;
          padding-bottom: 14px;
        }
        .nav-logo {
          display: flex;
          flex-direction: column;
          gap: 3px;
          text-decoration: none;
          z-index: 10;
        }
        .nav-logo-name {
          font-family: var(--font-display);
          font-size: 11px;
          font-weight: 900;
          letter-spacing: -0.01em;
          color: var(--ink);
          line-height: 1;
        }
        .nav-logo-sub {
          font-family: var(--font-mono);
          font-size: 7px;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: var(--muted);
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 32px;
        }
        .nav-link {
          font-family: var(--font-mono);
          font-size: 9px;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: var(--muted);
          text-decoration: none;
          transition: color 0.2s;
          position: relative;
          padding-bottom: 2px;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 1px;
          background: var(--red);
          transition: width 0.2s;
        }
        .nav-link:hover,
        .nav-link.active { color: var(--ink); }
        .nav-link:hover::after,
        .nav-link.active::after { width: 100%; }
        .nav-cta {
          font-family: var(--font-mono);
          font-size: 9px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          background: var(--red);
          color: #fff;
          padding: 10px 22px;
          text-decoration: none;
          transition: background 0.2s, transform 0.2s;
        }
        .nav-cta:hover { background: var(--red-2); transform: translateY(-1px); }

        /* Mobile hamburger */
        .nav-hamburger {
          display: none;
          flex-direction: column;
          justify-content: center;
          align-items: flex-end;
          gap: 5px;
          width: 32px;
          height: 32px;
          background: none;
          border: none;
          cursor: pointer;
          z-index: 10;
          padding: 0;
        }
        .nav-hamburger span {
          display: block;
          height: 1px;
          background: var(--ink);
          transition: transform 0.3s, opacity 0.3s, width 0.3s;
        }
        .nav-hamburger span:nth-child(1) { width: 24px; }
        .nav-hamburger span:nth-child(2) { width: 16px; }
        .nav-hamburger span:nth-child(3) { width: 20px; }
        .nav-hamburger.open span:nth-child(1) { width: 24px; transform: translateY(6px) rotate(45deg); }
        .nav-hamburger.open span:nth-child(2) { opacity: 0; width: 0; }
        .nav-hamburger.open span:nth-child(3) { width: 24px; transform: translateY(-6px) rotate(-45deg); }

        /* Mobile menu overlay */
        .nav-mobile {
          position: fixed;
          inset: 0;
          background: rgba(5,5,5,0.98);
          z-index: 400;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          padding: 80px var(--pad-x) 48px;
          transform: translateX(100%);
          transition: transform 0.4s var(--ease-out);
        }
        .nav-mobile.open {
          transform: translateX(0);
        }
        .nav-mobile-links {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 48px;
        }
        .nav-mobile-link {
          font-family: var(--font-display);
          font-size: clamp(28px, 8vw, 48px);
          font-weight: 900;
          letter-spacing: -0.025em;
          color: var(--faint);
          text-decoration: none;
          line-height: 1.2;
          transition: color 0.2s;
        }
        .nav-mobile-link:hover { color: var(--ink); }

        @media (max-width: 900px) {
          .nav-links { display: none; }
          .nav-hamburger { display: flex; }
        }
      `}</style>

      <header role="banner">
        <nav className={`nav${scrolled ? ' scrolled' : ''}`} aria-label="Main navigation">
          <Link href="/" className="nav-logo" aria-label="The Brand Pulse home">
            <div className="nav-logo-name">
              the brand <span style={{ color: 'var(--red)' }}>pulse</span>
              <span style={{ color: 'var(--red)' }}>.</span>
            </div>
            <div className="nav-logo-sub">Build · Brand · Scale</div>
          </Link>

          {/* Desktop links */}
          <div className="nav-links" role="list">
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link${activeHash === link.href ? ' active' : ''}`}
                role="listitem"
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" className="nav-cta">Start a Project</a>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`nav-hamburger${mobileOpen ? ' open' : ''}`}
            onClick={() => setMobileOpen(v => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
          >
            <span /><span /><span />
          </button>
        </nav>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          ref={mobileMenuRef}
          className={`nav-mobile${mobileOpen ? ' open' : ''}`}
          aria-hidden={!mobileOpen}
          tabIndex={mobileOpen ? 0 : -1}
          role="dialog"
          aria-label="Mobile navigation"
        >
          <nav className="nav-mobile-links" aria-label="Mobile navigation links">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-mobile-link"
                onClick={closeMenu}
                style={{ transitionDelay: `${i * 0.04}s`, color: mobileOpen ? 'var(--ink-2)' : 'var(--faint)' }}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="btn btn-primary" onClick={closeMenu}>
            Start a Project →
          </a>
          <div style={{ marginTop: 48, fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--muted)' }}>
            hello@thebrandpulse.co
          </div>
        </div>
      </header>
    </>
  )
}
