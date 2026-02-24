const ITEMS = [
  'Brand Strategy',
  'Visual Identity',
  'Growth Marketing',
  'Digital Presence',
  'Idea to Brand',
  'Scale & Grow',
  'Brand Systems',
  'Performance',
  'Positioning',
  'Launch Ready',
]

export default function Ticker() {
  const full = [...ITEMS, ...ITEMS, ...ITEMS]

  return (
    <>
      <style>{`
        .ticker {
          overflow: hidden;
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          padding: 15px 0;
          background: var(--surface);
          user-select: none;
        }
        .ticker-track {
          display: flex;
          gap: 56px;
          white-space: nowrap;
          width: max-content;
          animation: ticker 40s linear infinite;
        }
        .ticker-track:hover { animation-play-state: paused; }
        .ticker-item {
          display: flex;
          align-items: center;
          gap: 24px;
          font-family: var(--font-mono);
          font-size: 9px;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: var(--muted);
        }
        .ticker-sep {
          width: 4px;
          height: 4px;
          background: var(--red);
          border-radius: 50%;
          flex-shrink: 0;
          opacity: 0.7;
        }
      `}</style>

      <div className="ticker" aria-hidden="true" role="marquee">
        <div className="ticker-track">
          {full.map((item, i) => (
            <span key={i} className="ticker-item">
              {item}
              <span className="ticker-sep" />
            </span>
          ))}
        </div>
      </div>
    </>
  )
}
