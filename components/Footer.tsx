'use client'
import Link from 'next/link'
import { SITE } from '@/lib/data'

const FOOTER_LINKS = {
  Services: [
    { label: 'Brand Strategy',    href: '#services' },
    { label: 'Visual Identity',   href: '#services' },
    { label: 'Digital Presence',  href: '#services' },
    { label: 'Growth Marketing',  href: '#services' },
    { label: 'Brand Content',     href: '#services' },
    { label: 'Consulting',        href: '#services' },
  ],
  Company: [
    { label: 'About',     href: '#about'   },
    { label: 'Process',   href: '#process' },
    { label: 'Work',      href: '#work'    },
    { label: 'FAQ',       href: '#faq'     },
    { label: 'Contact',   href: '#contact' },
  ],
  Legal: [
    { label: 'Privacy Policy',    href: '/privacy' },
    { label: 'Terms of Service',  href: '/terms'   },
  ],
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <>
      <style>{`
        footer {
          background: var(--surface);
          border-top: 1px solid var(--border);
        }
        .footer-main {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: clamp(32px, 4vw, 64px);
          padding: clamp(56px, 6vw, 80px) var(--pad-x) clamp(48px, 5vw, 72px);
          border-bottom: 1px solid var(--border);
        }
        .footer-brand { display: flex; flex-direction: column; gap: 16px; }
        .footer-logo-name {
          font-family: var(--font-display);
          font-size: 13px;
          font-weight: 900;
          letter-spacing: -0.01em;
        }
        .footer-tagline {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--muted);
          line-height: 1.75;
          max-width: 260px;
        }
        .footer-social {
          display: flex;
          gap: 10px;
          margin-top: 4px;
        }
        .footer-social-link {
          width: 32px; height: 32px;
          border: 1px solid var(--border-2);
          display: flex; align-items: center; justify-content: center;
          font-family: var(--font-mono);
          font-size: 9px;
          color: var(--muted);
          text-decoration: none;
          transition: border-color 0.2s, color 0.2s;
          letter-spacing: 0;
        }
        .footer-social-link:hover { border-color: var(--ink); color: var(--ink); }
        .footer-col-title {
          font-family: var(--font-mono);
          font-size: 8px;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: var(--ink);
          margin-bottom: 20px;
          padding-bottom: 12px;
          border-bottom: 1px solid var(--border);
        }
        .footer-col-links {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer-col-link {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--muted);
          text-decoration: none;
          transition: color 0.2s;
          letter-spacing: 0.02em;
          width: fit-content;
          position: relative;
        }
        .footer-col-link::after {
          content: '';
          position: absolute;
          bottom: -1px; left: 0;
          width: 0; height: 1px;
          background: var(--red);
          transition: width 0.2s;
        }
        .footer-col-link:hover { color: var(--ink); }
        .footer-col-link:hover::after { width: 100%; }
        /* Bottom bar */
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          padding: 20px var(--pad-x);
        }
        .footer-copy {
          font-family: var(--font-mono);
          font-size: 9px;
          color: var(--muted);
          letter-spacing: 0.1em;
        }
        .footer-credit {
          font-family: var(--font-mono);
          font-size: 9px;
          color: var(--muted);
          letter-spacing: 0.1em;
        }
        .footer-back-top {
          font-family: var(--font-mono);
          font-size: 9px;
          color: var(--muted);
          text-decoration: none;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: color 0.2s;
          border: none;
          background: none;
          cursor: pointer;
          padding: 0;
        }
        .footer-back-top:hover { color: var(--ink); }
        @media (max-width: 900px) {
          .footer-main { grid-template-columns: 1fr 1fr; }
          .footer-brand { grid-column: 1 / -1; }
        }
        @media (max-width: 520px) {
          .footer-main { grid-template-columns: 1fr; }
          .footer-brand { grid-column: auto; }
          .footer-bottom { flex-direction: column; align-items: flex-start; gap: 8px; }
        }
      `}</style>

      <footer aria-label="Site footer">
        <div className="footer-main">
          {/* Brand */}
          <div className="footer-brand">
            <Link href="/" className="footer-logo-name" aria-label="The Brand Pulse home">
              the brand{' '}
              <span style={{ color: 'var(--red)' }}>pulse</span>
              <span style={{ color: 'var(--red)' }}>.</span>
            </Link>

            <p className="footer-tagline">
              We turn ideas into brands and brands into market leaders. Build. Brand. Scale.
            </p>

            <nav className="footer-social" aria-label="Social media links">
              <a
                href={SITE.linkedin}
                className="footer-social-link"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                Li
              </a>
              <a
                href={SITE.instagram}
                className="footer-social-link"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ig
              </a>
              <a
                href={`https://twitter.com/${SITE.twitter.replace('@', '')}`}
                className="footer-social-link"
                aria-label="X / Twitter"
                target="_blank"
                rel="noopener noreferrer"
              >
                X
              </a>
            </nav>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([col, links]) => (
            <nav key={col} aria-labelledby={`footer-col-${col}`}>
              <h3 id={`footer-col-${col}`} className="footer-col-title">{col}</h3>
              <ul className="footer-col-links" role="list">
                {links.map(link => (
                  <li key={link.label} role="listitem">
                    <a href={link.href} className="footer-col-link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <span className="footer-copy">
            © {year} {SITE.name}. All rights reserved.
          </span>

          <span className="footer-credit">
            Built with <span style={{ color: 'var(--red)' }}>♥</span> for bold brands
          </span>

          <button
            className="footer-back-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll back to top"
          >
            ↑ Back to top
          </button>
        </div>
      </footer>
    </>
  )
}
