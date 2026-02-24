'use client'
import { useEffect, useRef, useState } from 'react'
import { useInView } from '@/hooks/useInView'
import { TESTIMONIALS } from '@/lib/data'

export default function Testimonials() {
  const { ref, inView } = useInView<HTMLElement>()
  const [active, setActive] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval>>()

  const startInterval = () => {
    clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => {
      setActive(i => (i + 1) % TESTIMONIALS.length)
    }, 5500)
  }

  useEffect(() => {
    startInterval()
    return () => clearInterval(intervalRef.current)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const goTo = (i: number) => {
    setActive(i)
    startInterval()
  }

  const t = TESTIMONIALS[active]

  return (
    <>
      <style>{`
        .testimonials { background: var(--bg); }
        .testimonials-layout {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: clamp(48px, 6vw, 96px);
          align-items: start;
        }
        .testimonials-h2 {
          font-family: var(--font-display);
          font-size: clamp(28px, 3.5vw, 52px);
          font-weight: 900;
          letter-spacing: -0.025em;
          line-height: 0.92;
          position: sticky;
          top: 120px;
        }
        .testimonials-card {
          background: var(--surface);
          border: 1px solid var(--border);
          padding: clamp(36px, 4vw, 56px);
          position: relative;
          overflow: hidden;
          min-height: 280px;
        }
        .testimonials-card::before {
          content: '"';
          position: absolute;
          top: 20px; right: 32px;
          font-family: var(--font-display);
          font-size: 120px;
          font-weight: 900;
          color: rgba(255,45,45,0.07);
          line-height: 1;
          pointer-events: none;
        }
        .testimonials-quote {
          font-family: var(--font-mono);
          font-size: clamp(12px, 1.2vw, 15px);
          line-height: 1.85;
          color: var(--ink-2);
          margin-bottom: 36px;
          position: relative;
          z-index: 1;
          transition: opacity 0.3s;
        }
        .testimonials-author {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          flex-wrap: wrap;
          gap: 16px;
        }
        .testimonials-author-info { display: flex; flex-direction: column; gap: 4px; }
        .testimonials-author-name {
          font-family: var(--font-display);
          font-size: 14px;
          font-weight: 700;
          letter-spacing: -0.01em;
        }
        .testimonials-author-role {
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--muted);
          letter-spacing: 0.05em;
        }
        .testimonials-result {
          font-family: var(--font-mono);
          font-size: 9px;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: var(--red);
          border: 1px solid rgba(255,45,45,0.2);
          background: var(--red-dim);
          padding: 6px 12px;
          white-space: nowrap;
        }
        .testimonials-controls {
          display: flex;
          align-items: center;
          gap: 24px;
          margin-top: 32px;
        }
        .testimonials-dots {
          display: flex;
          gap: 8px;
        }
        .testimonials-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          border: 1px solid rgba(240,237,232,0.25);
          background: transparent;
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s, transform 0.2s;
          padding: 0;
        }
        .testimonials-dot.active {
          background: var(--red);
          border-color: var(--red);
          transform: scale(1.3);
        }
        .testimonials-dot:hover:not(.active) {
          background: rgba(240,237,232,0.2);
          border-color: rgba(240,237,232,0.4);
        }
        .testimonials-nav {
          display: flex;
          gap: 8px;
        }
        .testimonials-nav-btn {
          width: 36px; height: 36px;
          border: 1px solid var(--border-2);
          background: none;
          color: var(--muted);
          font-family: var(--font-mono);
          font-size: 14px;
          cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: border-color 0.2s, color 0.2s;
        }
        .testimonials-nav-btn:hover { border-color: var(--ink); color: var(--ink); }
        .testimonials-counter {
          font-family: var(--font-mono);
          font-size: 9px;
          color: var(--muted);
          letter-spacing: 0.15em;
          margin-left: auto;
        }
        @media (max-width: 768px) {
          .testimonials-layout { grid-template-columns: 1fr; }
          .testimonials-h2 { position: static; }
        }
      `}</style>

      <section
        className="section testimonials"
        id="testimonials"
        ref={ref}
        aria-labelledby="testimonials-heading"
        aria-live="polite"
      >
        <div className={`section-label reveal${inView ? ' is-visible' : ''}`}>
          Client Stories
        </div>

        <div className="testimonials-layout">
          <div>
            <h2
              id="testimonials-heading"
              className={`testimonials-h2 reveal delay-1${inView ? ' is-visible' : ''}`}
            >
              Don't Take<br />Our Word<br />For <span style={{ color: 'var(--red)' }}>It.</span>
            </h2>
          </div>

          <div className={`reveal delay-2${inView ? ' is-visible' : ''}`}>
            <div className="testimonials-card" aria-label={`Testimonial from ${t.author}`}>
              <blockquote>
                <p className="testimonials-quote">{t.quote}</p>
              </blockquote>

              <div className="testimonials-author">
                <div className="testimonials-author-info">
                  <span className="testimonials-author-name">{t.author}</span>
                  <span className="testimonials-author-role">
                    {t.role} · {t.company} · {t.industry}
                  </span>
                </div>
                <span className="testimonials-result" aria-label={`Result: ${t.result}`}>
                  {t.result}
                </span>
              </div>
            </div>

            {/* Controls */}
            <div className="testimonials-controls">
              <div className="testimonials-dots" role="tablist" aria-label="Testimonial selector">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    className={`testimonials-dot${active === i ? ' active' : ''}`}
                    onClick={() => goTo(i)}
                    role="tab"
                    aria-selected={active === i}
                    aria-label={`Testimonial ${i + 1} from ${TESTIMONIALS[i].author}`}
                  />
                ))}
              </div>

              <div className="testimonials-nav">
                <button
                  className="testimonials-nav-btn"
                  onClick={() => goTo((active - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                  aria-label="Previous testimonial"
                >
                  ←
                </button>
                <button
                  className="testimonials-nav-btn"
                  onClick={() => goTo((active + 1) % TESTIMONIALS.length)}
                  aria-label="Next testimonial"
                >
                  →
                </button>
              </div>

              <span className="testimonials-counter" aria-label={`${active + 1} of ${TESTIMONIALS.length}`}>
                {String(active + 1).padStart(2, '0')} / {String(TESTIMONIALS.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
