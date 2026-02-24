'use client'
import { useState } from 'react'
import { useInView } from '@/hooks/useInView'
import { FAQ_ITEMS } from '@/lib/data'

export default function FAQ() {
  const { ref, inView } = useInView<HTMLElement>()
  const [open, setOpen] = useState<number | null>(0)

  const toggle = (i: number) => setOpen(prev => (prev === i ? null : i))

  return (
    <>
      <style>{`
        .faq { background: var(--surface); }
        .faq-layout {
          display: grid;
          grid-template-columns: 5fr 7fr;
          gap: clamp(48px, 6vw, 96px);
        }
        .faq-h2 {
          font-family: var(--font-display);
          font-size: clamp(28px, 3.5vw, 52px);
          font-weight: 900;
          letter-spacing: -0.025em;
          line-height: 0.92;
          position: sticky;
          top: 120px;
        }
        .faq-list { display: flex; flex-direction: column; }
        .faq-item { border-bottom: 1px solid var(--border); }
        .faq-item:first-child { border-top: 1px solid var(--border); }
        .faq-trigger {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 24px;
          padding: 24px 0;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
          transition: opacity 0.2s;
        }
        .faq-trigger:hover { opacity: 0.85; }
        .faq-question {
          font-family: var(--font-display);
          font-size: clamp(13px, 1.3vw, 16px);
          font-weight: 700;
          letter-spacing: -0.015em;
          color: var(--ink);
          line-height: 1.3;
          padding-top: 1px;
        }
        .faq-icon {
          font-family: var(--font-mono);
          font-size: 18px;
          color: var(--red);
          flex-shrink: 0;
          line-height: 1;
          transition: transform 0.35s var(--ease-out);
          margin-top: 2px;
        }
        .faq-icon.open { transform: rotate(45deg); }
        .faq-answer {
          overflow: hidden;
          transition: max-height 0.4s var(--ease-out);
          max-height: 0;
        }
        .faq-answer.open { max-height: 300px; }
        .faq-answer-inner {
          padding-bottom: 24px;
          padding-right: clamp(32px, 4vw, 56px);
        }
        .faq-answer-text {
          font-family: var(--font-mono);
          font-size: clamp(11px, 1vw, 13px);
          line-height: 1.82;
          color: var(--muted);
        }
        @media (max-width: 768px) {
          .faq-layout { grid-template-columns: 1fr; }
          .faq-h2 { position: static; }
        }
      `}</style>

      <section
        className="section faq"
        id="faq"
        ref={ref}
        aria-labelledby="faq-heading"
      >
        <div className={`section-label reveal${inView ? ' is-visible' : ''}`}>
          Frequently Asked
        </div>

        <div className="faq-layout">
          <div>
            <h2
              id="faq-heading"
              className={`faq-h2 reveal delay-1${inView ? ' is-visible' : ''}`}
            >
              Questions<br />We Get<br /><span style={{ color: 'var(--red)' }}>Asked.</span>
            </h2>
          </div>

          <div
            className={`faq-list reveal delay-2${inView ? ' is-visible' : ''}`}
            role="list"
          >
            {FAQ_ITEMS.map((item, i) => (
              <div
                key={i}
                className="faq-item"
                role="listitem"
              >
                <button
                  className="faq-trigger"
                  onClick={() => toggle(i)}
                  aria-expanded={open === i}
                  aria-controls={`faq-answer-${i}`}
                  id={`faq-trigger-${i}`}
                >
                  <span className="faq-question">{item.question}</span>
                  <span
                    className={`faq-icon${open === i ? ' open' : ''}`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                <div
                  id={`faq-answer-${i}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${i}`}
                  className={`faq-answer${open === i ? ' open' : ''}`}
                >
                  <div className="faq-answer-inner">
                    <p className="faq-answer-text">{item.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
