'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { useLiquidGlass } from '@/lib/liquidGlass'

interface SegmentedProps<T extends string> {
  items: { id: T; label: string; shortLabel?: string }[]
  value: T
  onChange: (id: T) => void
  label: string
  className?: string
}

// iOS style segmented control. A single clear liquid-glass lens slides over
// the selected item and refracts the label underneath it, like joelkayy.com.
export default function Segmented<T extends string>({ items, value, onChange, label, className = '' }: SegmentedProps<T>) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})
  const [hovered, setHovered] = useState<T | null>(null)
  const [lens, setLens] = useState({ x: 0, w: 0, h: 0, ready: false })
  const lensRef = useRef<HTMLSpanElement>(null)
  useLiquidGlass(lensRef, { size: { w: lens.w, h: lens.h } })

  useLayoutEffect(() => {
    // Same as the nav: the lens follows the hovered item, then settles back
    // on the selected one when the mouse leaves
    const measure = () => {
      const el = refs.current[hovered ?? value]
      if (el) setLens({ x: el.offsetLeft, w: el.offsetWidth, h: el.offsetHeight, ready: true })
    }
    measure()
    window.addEventListener('resize', measure)
    // Fonts can shift widths after first paint
    document.fonts?.ready.then(measure).catch(() => {})
    return () => window.removeEventListener('resize', measure)
  }, [value, hovered, items.length])

  const onKeyDown = (e: React.KeyboardEvent) => {
    const i = items.findIndex((it) => it.id === value)
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      const next = items[(i + (e.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length]
      onChange(next.id)
      refs.current[next.id]?.focus()
    }
  }

  return (
    <div role="tablist" aria-label={label} className={`seg nav-menu ${className}`}
      onKeyDown={onKeyDown}
      onMouseLeave={() => setHovered(null)}
    >
      <span
        ref={lensRef}
        className="seg-lens"
        aria-hidden="true"
        style={{ width: lens.w, transform: `translateX(${lens.x}px)`, opacity: lens.ready ? 1 : 0 }}
      />
      {items.map((it) => (
        <button
          key={it.id}
          ref={(el) => {
            refs.current[it.id] = el
          }}
          type="button"
          role="tab"
          aria-selected={it.id === value}
          tabIndex={it.id === value ? 0 : -1}
          onClick={() => {
            onChange(it.id)
            setHovered(null)
          }}
          onMouseEnter={() => setHovered(it.id)}
          className="seg-item press"
        >
          {it.shortLabel ? (
            <>
              <span className="sm:hidden">{it.shortLabel}</span>
              <span className="hidden sm:inline">{it.label}</span>
            </>
          ) : (
            it.label
          )}
        </button>
      ))}
    </div>
  )
}
