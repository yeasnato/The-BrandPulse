'use client'
import { useInView } from '@/hooks/useInView'
import { SERVICES } from '@/lib/data'

export default function Services() {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <>
      <style>{`
        .services { background: var(--surface); }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: var(--border);
        }
        .svc-card {
          padding: clamp(28px, 3.5vw, 48px);
          background: var(--bg);
          transition: background 0.3s;
          cursor: default;
          position: relative;
          overflow: hidden;
        }
        .svc-card:hover { background: var(--surface-2); }
        .svc-card:hover .svc-num { color: rgba(255,45,45,0.12) !important; }
        .svc-num {
          font-family: var(--font-mono);
          font-size: 52px;
          font-weight: 300;
          color: rgba(255,255,255,0.04);
          line-height: 1;
          margin-bottom: 24px;
          transition: color 0.3s;
        }
        .svc-cat {
          font-family: var(--font-mono);
          font-size: 8px;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: var(--red);
          margin-bottom: 10px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .svc-cat::before {
          content: '';
          display: block;
          width: 12px;
          height: 1px;
          background: var(--red);
          flex-shrink: 0;
        }
        .svc-title {
          font-family: var(--font-display);
          font-size: clamp(16px, 1.8vw, 22px);
          font-weight: 700;
          letter-spacing: -0.02em;
          margin-bottom: 14px;
          line-height: 1.1;
        }
        .svc-desc {
          font-family: var(--font-mono);
          font-size: 11px;
          line-height: 1.8;
          color: var(--muted);
        }
        .svc-card::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 2px;
          background: var(--red);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.35s var(--ease-out);
        }
        .svc-card:hover::after { transform: scaleX(1); }
        @media (max-width: 900px) {
          .services-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 540px) {
          .services-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <section
        className="section services"
        id="what-we-do"
        ref={ref}
        aria-labelledby="services-heading"
      >
        <div className={`section-label reveal${inView ? ' is-visible' : ''}`}>
          What We Do
        </div>

        <h2 id="services-heading" className={`reveal delay-1${inView ? ' is-visible' : ''}`} style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(28px, 3.5vw, 48px)',
          fontWeight: 900,
          letterSpacing: '-0.025em',
          lineHeight: 0.95,
          marginBottom: 'clamp(48px, 5vw, 72px)',
        }}>
          Six Ways We<br /><span style={{ color: 'var(--red)' }}>Move the Needle.</span>
        </h2>

        <div className="services-grid" role="list">
          {SERVICES.map((svc, i) => (
            <article
              key={svc.number}
              className={`svc-card reveal delay-${Math.min(i + 1, 6)}${inView ? ' is-visible' : ''}`}
              role="listitem"
              aria-labelledby={`svc-title-${svc.number}`}
            >
              <div className="svc-num" aria-hidden="true">{svc.number}</div>
              <div className="svc-cat" aria-hidden="true">{svc.category}</div>
              <h3 id={`svc-title-${svc.number}`} className="svc-title">{svc.title}</h3>
              <p className="svc-desc">{svc.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
