'use client'
import { useInView } from '@/hooks/useInView'

const BUILD_SERVICES = [
  'Brand Strategy & Positioning',
  'Visual Identity System',
  'Brand Voice & Messaging',
  'Website & Digital Presence',
  'Go-to-Market Strategy',
  'Launch Campaign',
]

const SCALE_SERVICES = [
  'Growth Audit & Diagnosis',
  'Performance Marketing',
  'Brand Refresh & Evolution',
  'Conversion Rate Optimisation',
  'Market Expansion Strategy',
  'Analytics & Reporting',
]

export default function TwoPaths() {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <>
      <style>{`
        .paths { background: var(--bg); }
        .paths-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2px;
          margin-top: 0;
        }
        .path-card {
          padding: clamp(40px, 5vw, 72px);
          position: relative;
          overflow: hidden;
          transition: background 0.3s;
          cursor: default;
          background: var(--surface);
        }
        .path-card:hover { background: var(--surface-2); }
        .path-card-build { border-top: 2px solid var(--red); }
        .path-card-scale { border-top: 2px solid rgba(240,237,232,0.14); transition: border-top-color 0.3s; }
        .path-card-scale:hover { border-top-color: rgba(240,237,232,0.3); }
        .path-card-num {
          position: absolute;
          top: 28px;
          right: 28px;
          font-family: var(--font-mono);
          font-size: 80px;
          font-weight: 400;
          line-height: 1;
          pointer-events: none;
          user-select: none;
          transition: color 0.3s;
        }
        .path-card-build .path-card-num { color: rgba(255,45,45,0.055); }
        .path-card-build:hover .path-card-num { color: rgba(255,45,45,0.09); }
        .path-card-scale .path-card-num { color: rgba(240,237,232,0.04); }
        .path-card-scale:hover .path-card-num { color: rgba(240,237,232,0.06); }

        .path-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          font-family: var(--font-mono);
          font-size: 7.5px;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          border: 1px solid;
          margin-bottom: 28px;
        }
        .path-badge-build {
          color: var(--red);
          border-color: rgba(255,45,45,0.2);
          background: var(--red-dim);
        }
        .path-badge-scale {
          color: var(--muted);
          border-color: var(--border-2);
          background: transparent;
        }
        .path-h2 {
          font-family: var(--font-display);
          font-size: clamp(28px, 3.5vw, 50px);
          font-weight: 900;
          letter-spacing: -0.025em;
          line-height: 0.92;
          margin-bottom: 20px;
        }
        .path-body {
          font-family: var(--font-mono);
          font-size: clamp(11px, 1vw, 13px);
          line-height: 1.82;
          color: var(--muted);
          margin-bottom: 32px;
          max-width: 420px;
        }
        .path-list {
          display: flex;
          flex-direction: column;
          gap: 11px;
          margin-bottom: 40px;
        }
        .path-list-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .path-list-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          flex-shrink: 0;
          margin-top: 1px;
        }
        .path-list-text {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--muted);
          letter-spacing: 0.03em;
        }
        .path-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          text-decoration: none;
          padding-bottom: 4px;
          border-bottom: 1px solid;
          transition: gap 0.25s, opacity 0.2s;
        }
        .path-link:hover { gap: 14px; }
        .path-link-build { color: var(--red); border-bottom-color: rgba(255,45,45,0.25); }
        .path-link-scale { color: var(--ink-2); border-bottom-color: var(--border-2); }

        .path-divider {
          display: none;
          height: 1px;
          background: var(--border);
          margin: 2px 0;
        }

        @media (max-width: 768px) {
          .paths-grid { grid-template-columns: 1fr; }
          .path-divider { display: block; }
        }
      `}</style>

      <section
        className="section paths"
        id="services"
        ref={ref}
        aria-labelledby="paths-heading"
      >
        <div className={`section-label reveal${inView ? ' is-visible' : ''}`}>
          Two Paths. One Partner.
        </div>

        <h2 id="paths-heading" className="sr-only">Our Service Paths</h2>

        <div className="paths-grid">
          {/* Path 1 — Build */}
          <article
            className={`path-card path-card-build reveal${inView ? ' is-visible' : ''}`}
            aria-labelledby="path-build-heading"
          >
            <div className="path-card-num" aria-hidden="true">01</div>

            <div className="path-badge path-badge-build" role="note">
              Starting Out
            </div>

            <h2 id="path-build-heading" className="path-h2">
              Idea to<br /><span style={{ color: 'var(--red)' }}>Brand</span>
            </h2>

            <p className="path-body">
              You have the vision. We have the blueprint. We shape your raw idea into a
              powerful, market-ready brand with the identity, strategy, and digital
              infrastructure that commands attention from day one.
            </p>

            <ul className="path-list" aria-label="Build path services">
              {BUILD_SERVICES.map(s => (
                <li key={s} className="path-list-item">
                  <span className="path-list-dot" style={{ background: 'var(--red)' }} aria-hidden="true" />
                  <span className="path-list-text">{s}</span>
                </li>
              ))}
            </ul>

            <a href="#contact" className="path-link path-link-build">
              Build My Brand <span aria-hidden="true">→</span>
            </a>
          </article>

          {/* Path 2 — Scale */}
          <article
            className={`path-card path-card-scale reveal delay-2${inView ? ' is-visible' : ''}`}
            aria-labelledby="path-scale-heading"
          >
            <div className="path-card-num" aria-hidden="true">02</div>

            <div className="path-badge path-badge-scale" role="note">
              Already Running
            </div>

            <h2 id="path-scale-heading" className="path-h2">
              Scale &<br />Grow
            </h2>

            <p className="path-body">
              Your business exists, but growth has stalled. We diagnose the real
              bottleneck and execute a precision growth strategy — scaling revenue,
              reach, and relevance without sacrificing what makes you distinct.
            </p>

            <ul className="path-list" aria-label="Scale path services">
              {SCALE_SERVICES.map(s => (
                <li key={s} className="path-list-item">
                  <span className="path-list-dot" style={{ background: 'var(--muted)' }} aria-hidden="true" />
                  <span className="path-list-text">{s}</span>
                </li>
              ))}
            </ul>

            <a href="#contact" className="path-link path-link-scale">
              Scale My Business <span aria-hidden="true">→</span>
            </a>
          </article>
        </div>
      </section>
    </>
  )
}
