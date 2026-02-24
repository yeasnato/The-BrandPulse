'use client'
import { useEffect, useState } from 'react'

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <style>{`
        .floating-cta {
          position: fixed;
          bottom: 32px;
          right: clamp(16px, 3vw, 40px);
          z-index: 400;
          display: flex;
          flex-direction: column;
          gap: 10px;
          align-items: flex-end;
          pointer-events: none;
        }
        .floating-cta.visible { pointer-events: all; }
        .floating-btn {
          padding: 12px 24px;
          background: var(--red);
          color: #fff;
          font-family: var(--font-mono);
          font-size: 9px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 8px;
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 0.35s, transform 0.35s var(--ease-out), background 0.2s;
          box-shadow: 0 8px 32px rgba(255,45,45,0.25);
          border: none;
          cursor: pointer;
        }
        .floating-btn.visible {
          opacity: 1;
          transform: translateY(0);
        }
        .floating-btn:hover { background: var(--red-2); }
        .floating-up {
          width: 38px;
          height: 38px;
          border: 1px solid var(--border-2);
          background: rgba(5,5,5,0.92);
          backdrop-filter: blur(8px);
          color: var(--muted);
          font-family: var(--font-mono);
          font-size: 14px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 0.35s 0.05s, transform 0.35s 0.05s var(--ease-out), color 0.2s, border-color 0.2s;
        }
        .floating-up.visible { opacity: 1; transform: translateY(0); }
        .floating-up:hover { color: var(--ink); border-color: var(--ink); }
        @media (max-width: 640px) {
          .floating-btn { display: none; }
        }
      `}</style>

      <div className={`floating-cta${visible ? ' visible' : ''}`} aria-hidden="true">
        <a
          href="#contact"
          className={`floating-btn${visible ? ' visible' : ''}`}
          tabIndex={visible ? 0 : -1}
          aria-label="Start a project"
        >
          Start a Project →
        </a>
        <button
          className={`floating-up${visible ? ' visible' : ''}`}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          tabIndex={visible ? 0 : -1}
          aria-label="Scroll to top"
        >
          ↑
        </button>
      </div>
    </>
  )
}
