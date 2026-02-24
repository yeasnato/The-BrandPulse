import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '404 — Page Not Found',
  description: 'The page you\'re looking for doesn\'t exist.',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '40px 24px',
        background: 'var(--bg)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Grid background */}
      <div className="grid-bg" style={{ opacity: 0.4 }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Big 404 */}
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'clamp(96px, 20vw, 240px)',
            fontWeight: 400,
            color: 'rgba(255,45,45,0.07)',
            lineHeight: 1,
            letterSpacing: '-0.05em',
            userSelect: 'none',
            marginBottom: '-20px',
          }}
        >
          404
        </div>

        {/* Label */}
        <div className="section-label" style={{ justifyContent: 'center', marginBottom: 32 }}>
          Page Not Found
        </div>

        {/* Headline */}
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(28px, 4vw, 52px)',
            fontWeight: 900,
            letterSpacing: '-0.025em',
            lineHeight: 0.95,
            marginBottom: 24,
          }}
        >
          This page doesn't<br /><span className="text-red">exist.</span>
        </h1>

        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
            color: 'var(--muted)',
            lineHeight: 1.75,
            maxWidth: 380,
            margin: '0 auto 40px',
          }}
        >
          The page you're looking for may have been moved, renamed, or never existed.
          Let's get you back on track.
        </p>

        <Link href="/" className="btn btn-primary">
          ← Back to Home
        </Link>
      </div>
    </main>
  )
}
