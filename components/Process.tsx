'use client'
import { useInView } from '@/hooks/useInView'
import { PROCESS_STEPS } from '@/lib/data'

export default function Process() {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <>
      <style>{`
        .process { background: var(--bg); }
        .process-inner {
          display: grid;
          grid-template-columns: 5fr 7fr;
          gap: clamp(48px, 6vw, 96px);
          align-items: start;
        }
        .process-sticky {
          position: sticky;
          top: 120px;
        }
        .process-h2 {
          font-family: var(--font-display);
          font-size: clamp(32px, 4.5vw, 64px);
          font-weight: 900;
          letter-spacing: -0.025em;
          line-height: 0.92;
          margin-bottom: 28px;
        }
        .process-sub {
          font-family: var(--font-mono);
          font-size: clamp(11px, 1vw, 13px);
          color: var(--muted);
          line-height: 1.85;
          max-width: 360px;
          margin-bottom: 36px;
        }
        .process-indicator {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .process-indicator-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--red);
          transition: opacity 0.3s;
        }
        .process-steps-col { display: flex; flex-direction: column; }
        .process-step {
          display: grid;
          grid-template-columns: 56px 1fr;
          gap: 24px;
          padding: 32px 0;
          border-bottom: 1px solid var(--border);
          transition: background 0.2s;
        }
        .process-step:first-child { border-top: 1px solid var(--border); }
        .step-num {
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--red);
          letter-spacing: 0.1em;
          padding-top: 3px;
          flex-shrink: 0;
        }
        .step-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 10px;
          gap: 16px;
        }
        .step-title {
          font-family: var(--font-display);
          font-size: clamp(15px, 1.5vw, 19px);
          font-weight: 700;
          letter-spacing: -0.015em;
        }
        .step-duration {
          font-family: var(--font-mono);
          font-size: 8px;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: var(--muted);
          flex-shrink: 0;
        }
        .step-desc {
          font-family: var(--font-mono);
          font-size: 11px;
          line-height: 1.8;
          color: var(--muted);
        }
        @media (max-width: 768px) {
          .process-inner { grid-template-columns: 1fr; }
          .process-sticky { position: static; }
        }
      `}</style>

      <section
        className="section process"
        id="process"
        ref={ref}
        aria-labelledby="process-heading"
      >
        <div className={`section-label reveal${inView ? ' is-visible' : ''}`}>
          How We Work
        </div>

        <div className="process-inner">
          {/* Left — sticky header */}
          <div className="process-sticky">
            <h2
              id="process-heading"
              className={`process-h2 reveal delay-1${inView ? ' is-visible' : ''}`}
            >
              Our<br /><span style={{ color: 'var(--red)' }}>Process</span><br />Is the<br />Product.
            </h2>

            <p className={`process-sub reveal delay-2${inView ? ' is-visible' : ''}`}>
              Great outcomes aren't accidents — they're engineered through a deliberate,
              battle-tested process that eliminates guesswork and maximises every hour.
            </p>

            <div className={`process-indicator reveal delay-3${inView ? ' is-visible' : ''}`} aria-hidden="true">
              {PROCESS_STEPS.map((_, i) => (
                <span
                  key={i}
                  className="process-indicator-dot"
                  style={{ opacity: i === 0 ? 1 : 0.25 + i * 0.1 }}
                />
              ))}
            </div>
          </div>

          {/* Right — steps */}
          <ol className="process-steps-col" aria-label="Our 5-step process">
            {PROCESS_STEPS.map((step, i) => (
              <li
                key={step.number}
                className={`process-step reveal delay-${i + 1}${inView ? ' is-visible' : ''}`}
              >
                <span className="step-num" aria-label={`Step ${step.number}`}>{step.number}</span>
                <div>
                  <div className="step-header">
                    <span className="step-title">{step.phase}</span>
                    <span className="step-duration" aria-label={`Duration: ${step.duration}`}>
                      {step.duration}
                    </span>
                  </div>
                  <p className="step-desc">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
