'use client'

import { useEffect, useRef } from 'react'

const GRID = 56

// Background for the whole site: a blueprint grid with a warm orange glow behind
// it, plus a spotlight that lights up the grid under the cursor.
//
// The aurora is static on purpose: a moving background makes every frosted
// element re-blur each frame, which is what made scrolling lag. The
// spotlight only moves a small square with transform, so it stays cheap.
export default function Wallpaper() {
  const spotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const spot = spotRef.current
    if (!spot || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    let frame = 0
    let x = 0
    let y = 0

    const paint = () => {
      frame = 0
      spot.style.transform = `translate3d(${x}px, ${y}px, 0)`
      // The square's top-left sits at (x - 260, y - 260). Offset its grid by
      // the same amount so its lines land exactly on the page grid.
      const ox = -((x - 260) % GRID)
      const oy = -((y - 260) % GRID)
      spot.style.backgroundPosition = `0 0, ${ox}px ${oy}px, ${ox}px ${oy}px`
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x = e.clientX
      y = e.clientY
      spot.dataset.active = 'true'
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const onLeave = () => {
      spot.dataset.active = 'false'
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="wallpaper" aria-hidden="true">
      <div className="aurora" />
      <div className="aurora aurora-low" />
      <div className="grid-lines" />
      <div ref={spotRef} className="grid-spotlight" data-active="false" />
    </div>
  )
}
