'use client'
import { useEffect, useState } from 'react'
import { STATS } from '@/lib/data'

const LINES = ['Into a Brand.', 'Into Reality.', 'Into an Empire.']

export default function Hero() {
  const [lineIdx, setLineIdx] = useState(0)
  const [fading,  setFading]  = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setFading(true)
      setTimeout(() => {
        setLineIdx(i => (i + 1) % LINES.length)
        setFading(false)
      }, 350)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      <style>{`
        .hero {
          min-height: 100svh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding-top: 120px;
          padding-bottom: 80px;
          padding-left: var(--pad-x);
          padding-right: var(--pad-x);
          position: relative;
          overflow: hidden;
          background: radial-gradient(ellipse 55% 60% at 85% 45%, rgba(255,45,45,0.05) 0%, transparent 65%);
          border-bottom: 1px solid var(--border);
        }
        .hero-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(var(--border) 1px, transparent 1px),
            linear-gradient(90deg, var(--border) 1px, transparent 1px);
          background-size: 72px 72px;
          opacity: 0.5;
          pointer-events: none;
        }
        /* Vignette over grid */
        .hero-grid-bg::after {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, var(--bg) 100%);
        }
        .hero-eyebrow {
          display: flex;
          align-items: center;
          gap: 14px;
          font-family: var(--font-mono);
          font-size: 9px;
          letter-spacing: 0.4em;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: clamp(28px, 3vw, 40px);
          animation: fadeUp 0.7s var(--ease-out) both;
        }
        .hero-eyebrow::before {
          content: '';
          display: block;
          width: 24px;
          height: 1px;
          background: var(--red);
          flex-shrink: 0;
        }
        .hero-eyebrow-sep {
          width: 1px;
          height: 14px;
          background: var(--border-2);
          display: inline-block;
        }
        .hero-headline {
          font-family: var(--font-display);
          font-weight: 900;
          line-height: 0.91;
          letter-spacing: -0.03em;
          animation: fadeUp 0.8s 0.1s var(--ease-out) both;
        }
        .hero-line {
          display: block;
          font-size: clamp(52px, 9.8vw, 144px);
          color: var(--ink);
        }
        .hero-line-animated {
          display: block;
          font-size: clamp(52px, 9.8vw, 144px);
          color: var(--red);
          transition: opacity 0.35s ease;
        }
        .hero-line-animated.fading { opacity: 0; }
        .hero-body {
          font-family: var(--font-mono);
          font-size: clamp(12px, 1.1vw, 14px);
          color: var(--muted);
          max-width: 500px;
          line-height: 1.85;
          margin-top: clamp(28px, 3vw, 40px);
          animation: fadeUp 0.8s 0.25s var(--ease-out) both;
        }
        .hero-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: clamp(32px, 4vw, 48px);
          animation: fadeUp 0.8s 0.4s var(--ease-out) both;
        }
        .hero-trust {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: clamp(28px, 3vw, 40px);
          font-family: var(--font-mono);
          font-size: 9px;
          color: var(--muted);
          letter-spacing: 0.1em;
          animation: fadeUp 0.8s 0.5s var(--ease-out) both;
        }
        .hero-trust-dots {
          display: flex;
          gap: 3px;
        }
        .hero-trust-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--red);
          opacity: 0.7;
        }
        .hero-stats {
          display: grid;
          grid-template-columns: repeat(4, auto);
          gap: clamp(24px, 4vw, 56px);
          margin-top: clamp(56px, 7vw, 88px);
          padding-top: clamp(32px, 4vw, 48px);
          border-top: 1px solid var(--border);
          width: fit-content;
          animation: fadeUp 0.8s 0.55s var(--ease-out) both;
        }
        .hero-stat-num {
          font-family: var(--font-display);
          font-size: clamp(28px, 3.5vw, 44px);
          font-weight: 900;
          letter-spacing: -0.03em;
          line-height: 1;
          color: var(--ink);
        }
        .hero-stat-lbl {
          font-family: var(--font-mono);
          font-size: 9px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--muted);
          margin-top: 6px;
        }
        /* Big decorative number */
        .hero-bg-num {
          position: absolute;
          right: var(--pad-x);
          top: 50%;
          transform: translateY(-50%);
          font-family: var(--font-mono);
          font-size: clamp(140px, 22vw, 320px);
          font-weight: 400;
          color: rgba(255, 45, 45, 0.04);
          line-height: 1;
          user-select: none;
          letter-spacing: -0.05em;
          pointer-events: none;
          animation: fadeIn 1.2s 0.6s both;
        }
        /* Scroll indicator */
        .hero-scroll {
          position: absolute;
          bottom: 36px;
          left: var(--pad-x);
          display: flex;
          align-items: center;
          gap: 12px;
          font-family: var(--font-mono);
          font-size: 8px;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: var(--muted);
          animation: fadeIn 1.2s 0.8s both;
          writing-mode: horizontal-tb;
        }
        .hero-scroll-line {
          width: 1px;
          height: 48px;
          background: linear-gradient(to bottom, var(--red), transparent);
          flex-shrink: 0;
        }
        @media (max-width: 768px) {
          .hero-stats { grid-template-columns: repeat(2, auto); }
          .hero-bg-num { display: none; }
          .hero-scroll { display: none; }
        }
      `}</style>

      <section className="hero" id="hero" aria-label="Hero">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="hero-bg-num" aria-hidden="true">01</div>

        <div style={{ position: 'relative', zIndex: 2 }}>
          <div className="hero-eyebrow" aria-hidden="true">
            <span>Est. {new Date().getFullYear()}</span>
            <span className="hero-eyebrow-sep" />
            <span>Growth Agency</span>
            <span className="hero-eyebrow-sep" />
            <span style={{ color: 'var(--red)' }}>Available Now</span>
          </div>

          <h1 className="hero-headline">
            <span className="hero-line">We Turn</span>
            <span className="hero-line">Your Idea</span>
            <span
              className={`hero-line-animated${fading ? ' fading' : ''}`}
              aria-live="polite"
            >
              {LINES[lineIdx]}
            </span>
          </h1>

          <p className="hero-body">
            Two paths. One mission. Whether you're holding a napkin sketch or running a
            business that's ready to break through — The Brand Pulse transforms potential
            into performance.
          </p>

          <div className="hero-trust" aria-label="Trusted by 120+ brands">
            <div className="hero-trust-dots" aria-hidden="true">
              <span className="hero-trust-dot" />
              <span className="hero-trust-dot" style={{ opacity: 0.5 }} />
              <span className="hero-trust-dot" style={{ opacity: 0.3 }} />
            </div>
            Trusted by 120+ brands worldwide
          </div>

          <div className="hero-actions">
            <a href="#services" className="btn btn-primary">
              Explore Services <span aria-hidden="true">→</span>
            </a>
            <a href="#contact" className="btn btn-ghost">
              Book a Free Call
            </a>
          </div>

          <div className="hero-stats" role="list" aria-label="Agency statistics">
            {STATS.map(stat => (
              <div key={stat.label} role="listitem">
                <div className="hero-stat-num">{stat.value}</div>
                <div className="hero-stat-lbl">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-scroll" aria-hidden="true">
          <span className="hero-scroll-line" />
          Scroll to explore
        </div>
      </section>
    </>
  )
}
