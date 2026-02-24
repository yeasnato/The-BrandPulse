'use client'
import { useInView } from '@/hooks/useInView'
import { WHY_US } from '@/lib/data'

export default function WhyUs() {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <>
      <style>{`
        .why { background: var(--bg); }
        .why-layout {
          display: grid;
          grid-template-columns: 5fr 7fr;
          gap: clamp(48px, 6vw, 96px);
          align-items: start;
        }
        .why-h2 {
          font-family: var(--font-display);
          font-size: clamp(28px, 3.5vw, 52px);
          font-weight: 900;
          letter-spacing: -0.025em;
          line-height: 0.92;
          position: sticky;
          top: 120px;
        }
        .why-cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1px;
          background: var(--border);
        }
        .why-card {
          padding: clamp(28px, 3vw, 44px);
          background: var(--surface);
          transition: background 0.3s;
          cursor: default;
          position: relative;
          overflow: hidden;
        }
        .why-card:hover { background: var(--surface-2); }
        .why-card::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 2px;
          background: var(--red);
          transform: scaleY(0);
          transform-origin: top;
          transition: transform 0.35s var(--ease-out);
        }
        .why-card:hover::before { transform: scaleY(1); }
        .why-icon {
          font-size: 22px;
          color: var(--red);
          margin-bottom: 18px;
          display: block;
        }
        .why-title {
          font-family: var(--font-display);
          font-size: clamp(14px, 1.5vw, 17px);
          font-weight: 700;
          letter-spacing: -0.015em;
          line-height: 1.15;
          margin-bottom: 12px;
        }
        .why-desc {
          font-family: var(--font-mono);
          font-size: 11px;
          line-height: 1.8;
          color: var(--muted);
        }
        @media (max-width: 768px) {
          .why-layout { grid-template-columns: 1fr; }
          .why-h2 { position: static; }
        }
        @media (max-width: 520px) {
          .why-cards { grid-template-columns: 1fr; }
        }
      `}</style>

      <section
        className="section why"
        id="why-us"
        ref={ref}
        aria-labelledby="why-heading"
      >
        <div className={`section-label reveal${inView ? ' is-visible' : ''}`}>
          Why The Brand Pulse
        </div>

        <div className="why-layout">
          <div>
            <h2
              id="why-heading"
              className={`why-h2 reveal delay-1${inView ? ' is-visible' : ''}`}
            >
              The<br />Difference<br />Is In<br />
              <span style={{ color: 'var(--red)' }}>The Detail.</span>
            </h2>
          </div>

          <div className="why-cards" role="list">
            {WHY_US.map((item, i) => (
              <article
                key={item.title}
                className={`why-card reveal delay-${i + 1}${inView ? ' is-visible' : ''}`}
                role="listitem"
                aria-labelledby={`why-title-${i}`}
              >
                <span className="why-icon" aria-hidden="true">{item.icon}</span>
                <h3 id={`why-title-${i}`} className="why-title">{item.title}</h3>
                <p className="why-desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
