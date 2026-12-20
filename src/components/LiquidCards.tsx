'use client'

import { useEffect } from 'react'
import { attachAutoSized } from '@/lib/liquidGlass'

const CARD_RADIUS = 28

// Gives every .glass-card on the page (service panel, step and value tiles,
// build cards, stats, contact cards, footer, build sheet...) the same liquid
// glass refraction as the nav. Watches the DOM so cards that appear later,
// like the build sheet or "Show all builds", get it too.
export default function LiquidCards() {
  useEffect(() => {
    const attached = new Map<HTMLElement, () => void>()

    const scan = () => {
      document.querySelectorAll<HTMLElement>('.glass-card').forEach((el) => {
        if (attached.has(el)) return
        // Feature panels get a thicker, stronger lens so the bend is obvious
        const strong = el.classList.contains('liquid-panel')
        attached.set(el, attachAutoSized(el, strong ? { bezel: 36, scale: 56, radius: CARD_RADIUS, pull: 0.7 } : { bezel: 22, scale: 30, radius: CARD_RADIUS, pull: 0.5 }))
      })
      attached.forEach((cleanup, el) => {
        if (!el.isConnected) {
          cleanup()
          attached.delete(el)
        }
      })
    }

    scan()
    let queued = false
    const mo = new MutationObserver(() => {
      if (queued) return
      queued = true
      requestAnimationFrame(() => {
        queued = false
        scan()
      })
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      mo.disconnect()
      attached.forEach((cleanup) => cleanup())
    }
  }, [])

  return null
}
