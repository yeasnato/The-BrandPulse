'use client'
import { useInView } from '@/hooks/useInView'
import { CASE_STUDIES } from '@/lib/data'

export default function Work() {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <>
      <style>{`
        .work { background: var(--surface); }
        .work-grid {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .case-card {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 0;
          background: var(--bg);
          border-top: 1px solid var(--border);
          transition: background 0.3s;
          cursor: default;
        }
        .case-card:last-child { border-bottom: 1px solid var(--border); }
        .case-card:hover { background: var(--surface-2); }
        .case-col {
          padding: clamp(28px, 3.5vw, 48px);
          border-right: 1px solid var(--border);
        }
        .case-col:last-child { border-right: none; }
        .case-client {
          font-family: var(--font-display);
          font-size: clamp(20px, 2.5vw, 30px);
          font-weight: 900;
          letter-spacing: -0.02em;
          margin-bottom: 6px;
        }
        .case-meta {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
        }
        .case-industry {
          font-family: var(--font-mono);
          font-size: 8px;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: var(--muted);
        }
        .case-path-badge {
          font-family: var(--font-mono);
          font-size: 7px;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          padding: 3px 7px;
          border: 1px solid rgba(255,45,45,0.25);
          color: var(--red);
          background: var(--red-dim);
        }
        .case-text-label {
          font-family: var(--font-mono);
          font-size: 8px;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: var(--red);
          margin-bottom: 10px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .case-text-label::before {
          content: '';
          display: block;
          width: 12px;
          height: 1px;
          background: var(--red);
          flex-shrink: 0;
        }
        .case-text {
          font-family: var(--font-mono);
          font-size: 11px;
          line-height: 1.8;
          color: var(--muted);
        }
        .case-metrics {
          display: flex;
          flex-direction: column;
          gap: 20px;
          justify-content: center;
        }
        .case-metric-val {
          font-family: var(--font-display);
          font-size: clamp(22px, 2.5vw, 32px);
          font-weight: 900;
          letter-spacing: -0.025em;
          line-height: 1;
          color: var(--ink);
        }
        .case-metric-lbl {
          font-family: var(--font-mono);
          font-size: 9px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--muted);
          margin-top: 4px;
        }
        .case-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 28px;
        }
        .case-tag {
          font-family: var(--font-mono);
          font-size: 8px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--muted);
          border: 1px solid var(--border);
          padding: 4px 9px;
        }
        .work-cta-row {
          display: flex;
          justify-content: center;
          margin-top: clamp(40px, 5vw, 64px);
        }
        @media (max-width: 900px) {
          .case-card {
            grid-template-columns: 1fr;
          }
          .case-col {
            border-right: none;
            border-bottom: 1px solid var(--border);
          }
          .case-col:last-child { border-bottom: none; }
          .case-metrics { flex-direction: row; flex-wrap: wrap; gap: 24px 32px; }
        }
      `}</style>

      <section
        className="section work"
        id="work"
        ref={ref}
        aria-labelledby="work-heading"
      >
        <div className={`section-label reveal${inView ? ' is-visible' : ''}`}>
          Selected Work
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: 'clamp(40px, 5vw, 64px)',
          flexWrap: 'wrap',
          gap: 24,
        }}>
          <h2
            id="work-heading"
            className={`reveal delay-1${inView ? ' is-visible' : ''}`}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px, 3.5vw, 52px)',
              fontWeight: 900,
              letterSpacing: '-0.025em',
              lineHeight: 0.95,
            }}
          >
            Results That<br /><span style={{ color: 'var(--red)' }}>Speak.</span>
          </h2>

          <p className={`reveal delay-2${inView ? ' is-visible' : ''}`} style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '12px',
            color: 'var(--muted)',
            lineHeight: 1.75,
            maxWidth: 360,
          }}>
            A selection of brands we've built from the ground up and businesses we've
            scaled to new heights.
          </p>
        </div>

        <div className="work-grid" role="list">
          {CASE_STUDIES.map((cs, i) => (
            <article
              key={cs.client}
              className={`case-card reveal delay-${i + 1}${inView ? ' is-visible' : ''}`}
              role="listitem"
              aria-label={`${cs.client} case study`}
            >
              {/* Col 1 — Overview */}
              <div className="case-col">
                <h3 className="case-client">{cs.client}</h3>
                <div className="case-meta">
                  <span className="case-industry">{cs.industry}</span>
                  <span className="case-path-badge">{cs.path}</span>
                </div>
                <div className="case-tags">
                  {cs.tags.map(t => (
                    <span key={t} className="case-tag">{t}</span>
                  ))}
                </div>
              </div>

              {/* Col 2 — Challenge / Outcome */}
              <div className="case-col">
                <div style={{ marginBottom: 28 }}>
                  <div className="case-text-label">Challenge</div>
                  <p className="case-text">{cs.challenge}</p>
                </div>
                <div>
                  <div className="case-text-label">Outcome</div>
                  <p className="case-text">{cs.outcome}</p>
                </div>
              </div>

              {/* Col 3 — Metrics */}
              <div className="case-col">
                <div className="case-text-label" style={{ marginBottom: 24 }}>Key Results</div>
                <div className="case-metrics">
                  {cs.metrics.map(m => (
                    <div key={m.label}>
                      <div className="case-metric-val">{m.value}</div>
                      <div className="case-metric-lbl">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className={`work-cta-row reveal${inView ? ' is-visible' : ''}`}>
          <a href="#contact" className="btn btn-ghost">
            See if we're the right fit →
          </a>
        </div>
      </section>
    </>
  )
}
