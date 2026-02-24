'use client'

export default function SkipLink() {
  return (
    <a
      href="#main"
      style={{
        position: 'absolute',
        top: -999,
        left: -999,
        zIndex: 9999,
        padding: '12px 24px',
        background: 'var(--red)',
        color: '#fff',
        fontFamily: 'var(--font-mono)',
        fontSize: '11px',
        letterSpacing: '0.1em',
      }}
      onFocus={e => {
        e.currentTarget.style.top  = '16px'
        e.currentTarget.style.left = '16px'
      }}
      onBlur={e => {
        e.currentTarget.style.top  = '-999px'
        e.currentTarget.style.left = '-999px'
      }}
    >
      Skip to main content
    </a>
  )
}
