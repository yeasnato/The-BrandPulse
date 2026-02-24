'use client'
import { useInView } from '@/hooks/useInView'

export default function CTA() {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.3 })

  return (
    <>
      <style>{`
        .cta-section {
          background: var(--red);
          border-bottom: none;
          position: relative;
          overflow: hidden;
          padding: clamp(64px, 9vw, 112px) var(--pad-x);
        }
        .cta-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            45deg,
            transparent,
            transparent 24px,
            rgba(0,0,0,0.04) 24px,
            rgba(0,0,0,0.04) 25px
          );
          pointer-events: none;
        }
        .cta-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 40px;
          position: relative;
          z-index: 1;
        }
        .cta-eyebrow {
          font-family: var(--font-mono);
          font-size: 9px;
          letter-spacing: 0.4em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.55);
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .cta-eyebrow::before {
          content: '';
          display: block;
          width: 20px;
          height: 1px;
          background: rgba(255,255,255,0.4);
        }
        .cta-h2 {
          font-family: var(--font-display);
          font-size: clamp(28px, 4.5vw, 66px);
          font-weight: 900;
          letter-spacing: -0.025em;
          line-height: 0.92;
          color: #fff;
        }
        .cta-note {
          font-family: var(--font-mono);
          font-size: 10px;
          color: rgba(255,255,255,0.55);
          margin-top: 16px;
          letter-spacing: 0.05em;
        }
        .cta-actions {
          display: flex;
          flex-direction: column;
          gap: 12px;
          align-items: flex-start;
          flex-shrink: 0;
        }
      `}</style>

      <section
        className="cta-section"
        ref={ref}
        aria-labelledby="cta-heading"
      >
        <div className={`cta-inner reveal${inView ? ' is-visible' : ''}`}>
          <div>
            <p className="cta-eyebrow">Ready to start?</p>
            <h2 id="cta-heading" className="cta-h2">
              Your Brand's<br />Best Days<br />Are Ahead.
            </h2>
            <p className="cta-note">Free 30-min discovery call. No obligation, no pitch deck.</p>
          </div>

          <div className="cta-actions">
            <a href="#contact" className="btn btn-white">
              Book a Free Discovery Call →
            </a>
            <a
              href="mailto:hello@thebrandpulse.co"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                letterSpacing: '0.15em',
                color: 'rgba(255,255,255,0.65)',
                textDecoration: 'none',
                transition: 'color 0.2s',
                paddingLeft: '8px',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}
            >
              Or email us directly →
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
