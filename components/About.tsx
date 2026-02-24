'use client'
import { useInView } from '@/hooks/useInView'

export default function About() {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <>
      <style>{`
        .about { background: var(--surface); overflow: hidden; }
        .about-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(48px, 6vw, 96px);
          align-items: center;
        }
        .about-h2 {
          font-family: var(--font-display);
          font-size: clamp(32px, 4.5vw, 64px);
          font-weight: 900;
          letter-spacing: -0.025em;
          line-height: 0.92;
          margin-bottom: 36px;
        }
        .about-body {
          font-family: var(--font-mono);
          font-size: clamp(11px, 1vw, 13px);
          color: var(--muted);
          line-height: 1.85;
          max-width: 460px;
        }
        .about-body + .about-body { margin-top: 20px; }
        .about-attributes {
          display: flex;
          gap: clamp(24px, 3vw, 40px);
          margin-top: 48px;
          padding-top: 36px;
          border-top: 1px solid var(--border);
          flex-wrap: wrap;
        }
        .about-attr-title {
          font-family: var(--font-display);
          font-size: 14px;
          font-weight: 700;
          margin-bottom: 5px;
        }
        .about-attr-sub {
          font-family: var(--font-mono);
          font-size: 9px;
          color: var(--muted);
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }
        /* Visual panel */
        .about-visual { position: relative; }
        .about-panel {
          aspect-ratio: 3 / 4;
          background: var(--surface-2);
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }
        .about-rings { position: relative; width: 200px; height: 200px; }
        .about-ring {
          position: absolute;
          border-radius: 50%;
          border-style: solid;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          animation: pulseRing 3s cubic-bezier(0.21,1.02,0.73,1) infinite;
        }
        .about-ring:nth-child(2) { animation-delay: 0.5s; }
        .about-ring:nth-child(3) { animation-delay: 1s; }
        .about-ring-center {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 4px;
        }
        .about-ring-center span {
          font-family: var(--font-display);
          font-size: 12px;
          font-weight: 900;
          letter-spacing: -0.01em;
        }
        .about-corner {
          position: absolute;
          font-family: var(--font-mono);
          font-size: 7.5px;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: var(--faint);
        }
        .about-badge {
          position: absolute;
          bottom: -24px;
          right: -24px;
          background: var(--red);
          padding: 24px 28px;
        }
        .about-badge-num {
          font-family: var(--font-display);
          font-size: 32px;
          font-weight: 900;
          color: #fff;
          line-height: 1;
        }
        .about-badge-lbl {
          font-family: var(--font-mono);
          font-size: 8px;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.65);
          margin-top: 4px;
        }
        @media (max-width: 768px) {
          .about-layout { grid-template-columns: 1fr; }
          .about-visual { display: none; }
        }
      `}</style>

      <section
        className="section about"
        id="about"
        ref={ref}
        aria-labelledby="about-heading"
      >
        <div className={`section-label reveal${inView ? ' is-visible' : ''}`}>
          About Us
        </div>

        <div className="about-layout">
          <div>
            <h2
              id="about-heading"
              className={`about-h2 reveal delay-1${inView ? ' is-visible' : ''}`}
            >
              We Don't<br />Just Build<br />Brands.<br />
              <span style={{ color: 'var(--red)' }}>We Build</span><br />Futures.
            </h2>

            <p className={`about-body reveal delay-2${inView ? ' is-visible' : ''}`}>
              The Brand Pulse was born from a simple conviction: every great business starts
              with a heartbeat — an idea that pulses with potential. Our role is to amplify
              that pulse until the world can't ignore it.
            </p>

            <p className={`about-body reveal delay-3${inView ? ' is-visible' : ''}`}>
              We're a boutique growth agency that combines strategic rigour with creative
              excellence. No bloated account teams. No generic playbooks passed down from
              last decade. Just sharp thinking, purposeful design, and obsessive attention to
              the results that actually move your business forward.
            </p>

            <div className={`about-attributes reveal delay-4${inView ? ' is-visible' : ''}`}>
              {[
                ['Boutique',   'Small team, full focus'],
                ['Proven',     'Track record that speaks'],
                ['Embedded',   'Part of your team'],
                ['Honest',     'No spin, just results'],
              ].map(([title, sub]) => (
                <div key={title}>
                  <div className="about-attr-title">{title}</div>
                  <div className="about-attr-sub">{sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div
            className={`about-visual reveal delay-3${inView ? ' is-visible' : ''}`}
            aria-hidden="true"
          >
            <div className="about-panel">
              {/* Animated rings */}
              <div className="about-rings">
                <div className="about-ring" style={{ width:180, height:180, borderWidth:2, borderColor:'var(--red)' }} />
                <div className="about-ring" style={{ width:140, height:140, borderWidth:1, borderColor:'rgba(255,45,45,0.4)' }} />
                <div className="about-ring" style={{ width:96,  height:96,  borderWidth:1, borderColor:'rgba(255,45,45,0.2)' }} />
                <div className="about-ring-center">
                  <span>the brand</span>
                  <span style={{ color: 'var(--red)' }}>pulse.</span>
                </div>
              </div>

              {/* Corner labels */}
              <span className="about-corner" style={{ top:24, left:24 }}>STRATEGY</span>
              <span className="about-corner" style={{ top:24, right:24 }}>IDENTITY</span>
              <span className="about-corner" style={{ bottom:24, left:24 }}>GROWTH</span>
              <span className="about-corner" style={{ bottom:24, right:24 }}>RESULTS</span>
            </div>

            {/* Floating metric */}
            <div className="about-badge">
              <div className="about-badge-num">3×</div>
              <div className="about-badge-lbl">Avg Growth</div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
