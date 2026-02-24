'use client'
import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Hide on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return

    let mx = 0, my = 0
    let rx = 0, ry = 0
    let raf: number

    const onMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      if (dotRef.current) {
        dotRef.current.style.left = `${mx}px`
        dotRef.current.style.top  = `${my}px`
      }
    }

    const loop = () => {
      rx += (mx - rx) * 0.11
      ry += (my - ry) * 0.11
      if (ringRef.current) {
        ringRef.current.style.left = `${rx}px`
        ringRef.current.style.top  = `${ry}px`
      }
      raf = requestAnimationFrame(loop)
    }

    const onEnter = () => ringRef.current?.classList.add('cursor-ring--hover')
    const onLeave = () => ringRef.current?.classList.remove('cursor-ring--hover')
    const onDown  = () => dotRef.current?.classList.add('cursor-dot--press')
    const onUp    = () => dotRef.current?.classList.remove('cursor-dot--press')

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup',   onUp)

    const addListeners = () => {
      document.querySelectorAll('a, button, [data-cursor-hover]').forEach(el => {
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })
    }
    addListeners()

    // Observe DOM changes for dynamically added elements
    const mutObs = new MutationObserver(addListeners)
    mutObs.observe(document.body, { childList: true, subtree: true })

    raf = requestAnimationFrame(loop)
    document.body.style.cursor = 'none'

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup',   onUp)
      cancelAnimationFrame(raf)
      mutObs.disconnect()
      document.body.style.cursor = ''
    }
  }, [])

  return (
    <>
      <style>{`
        .cursor-dot {
          position: fixed;
          width: 8px;
          height: 8px;
          background: var(--red);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          transform: translate(-50%, -50%);
          transition: width 0.2s, height 0.2s, background 0.2s;
          mix-blend-mode: normal;
        }
        .cursor-dot--press {
          width: 5px;
          height: 5px;
          background: var(--red-2);
        }
        .cursor-ring {
          position: fixed;
          width: 38px;
          height: 38px;
          border: 1px solid rgba(255, 45, 45, 0.4);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9998;
          transform: translate(-50%, -50%);
          transition: width 0.35s var(--ease-out), height 0.35s var(--ease-out), border-color 0.3s;
        }
        .cursor-ring--hover {
          width: 58px;
          height: 58px;
          border-color: var(--red);
        }
        @media (pointer: coarse) {
          .cursor-dot, .cursor-ring { display: none; }
        }
      `}</style>
      <div ref={dotRef}  className="cursor-dot"  aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  )
}
