'use client'

import { useEffect, useRef, type RefObject } from 'react'

/*
  Real liquid glass refraction, same technique as joelkayy.com.

  For each glass element we paint a small displacement map on a canvas: near
  the rounded edge, pixels get pushed toward the centre, like light bending
  through the thick rim of a glass lens. That map goes into an SVG
  feDisplacementMap filter, and the element uses it as its backdrop-filter.

  Only Chromium can use an SVG filter inside backdrop-filter. Everywhere else
  html[data-liquid] stays unset and the CSS falls back to a light blur.
*/

const SVG_NS = 'http://www.w3.org/2000/svg'
// Maps are smooth, so big cards get drawn smaller and stretched by the filter
const MAX_MAP_SIZE = 360
let defs: SVGDefsElement | null = null
let counter = 0

export function supportsRefraction() {
  if (typeof navigator === 'undefined') return false
  const brands = (navigator as Navigator & { userAgentData?: { brands?: { brand: string }[] } }).userAgentData?.brands
  return Boolean(brands?.some((b) => /Chromium/i.test(b.brand)))
}

function getDefs() {
  if (defs) return defs
  const svg = document.createElementNS(SVG_NS, 'svg')
  svg.setAttribute('aria-hidden', 'true')
  svg.setAttribute('width', '0')
  svg.setAttribute('height', '0')
  svg.style.position = 'absolute'
  svg.style.pointerEvents = 'none'
  defs = document.createElementNS(SVG_NS, 'defs')
  svg.appendChild(defs)
  document.body.appendChild(svg)
  return defs
}

// Displacement map for a rounded rectangle. R and G hold the x/y offset;
// 128 means "don't move". radius defaults to a pill (half the height).
function displacementMap(fullW: number, fullH: number, fullBezel: number, fullRadius?: number, pull = 0) {
  const k = Math.min(1, MAX_MAP_SIZE / Math.max(fullW, fullH))
  const w = Math.max(2, Math.round(fullW * k))
  const h = Math.max(2, Math.round(fullH * k))
  const bezel = Math.max(1, fullBezel * k)
  const r = Math.min((fullRadius ?? Math.min(fullW, fullH) / 2) * k, w / 2, h / 2)

  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''
  const img = ctx.createImageData(w, h)
  const cx = w / 2
  const cy = h / 2

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - cx
      const py = y + 0.5 - cy
      const qx = Math.abs(px) - (w / 2 - r)
      const qy = Math.abs(py) - (h / 2 - r)
      // Signed distance to the edge, positive inside
      const d = -(Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r)

      let m = 0
      let nx = 0
      let ny = 0
      if (d > 0 && d < bezel) {
        if (qx > 0 && qy > 0) {
          const len = Math.hypot(qx, qy) || 1
          nx = (qx / len) * Math.sign(px)
          ny = (qy / len) * Math.sign(py)
        } else if (qx > qy) {
          nx = Math.sign(px)
        } else {
          ny = Math.sign(py)
        }
        // Convex lens profile: strongest bend right at the rim, easing to zero
        const t = 1 - d / bezel
        m = t * t
      }

      // Besides pushing straight in from the edge, pull the rim toward the
      // centre too. That bends lines that cross the edge, not just the ones
      // running alongside it, so the warp is visible on every side.
      const ox = Math.max(-1, Math.min(1, (nx + (px / (w / 2)) * pull) * m))
      const oy = Math.max(-1, Math.min(1, (ny + (py / (h / 2)) * pull) * m))

      const i = (y * w + x) * 4
      img.data[i] = 128 - ox * 127
      img.data[i + 1] = 128 - oy * 127
      img.data[i + 2] = 128
      img.data[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  return canvas.toDataURL()
}

interface Options {
  /** How far in from the edge the glass bends light, in px */
  bezel?: number
  /** Strength of the bend, in px */
  scale?: number
  /** Corner radius in px. Defaults to a pill. */
  radius?: number
  /** Extra pull toward the centre so lines crossing the edge bend too (cards) */
  pull?: number
}

interface Attached {
  draw: (w: number, h: number) => void
  destroy: () => void
}

// Creates the SVG filter for one element and points --lg-filter at it.
// Returns null when the browser can't do refraction.
export function attachLiquidGlass(el: HTMLElement, { bezel = 14, scale = 22, radius, pull = 0 }: Options = {}): Attached | null {
  if (!supportsRefraction()) return null
  document.documentElement.dataset.liquid = 'refract'

  const id = `lg-${++counter}`
  const filter = document.createElementNS(SVG_NS, 'filter')
  filter.setAttribute('id', id)
  filter.setAttribute('filterUnits', 'userSpaceOnUse')
  filter.setAttribute('color-interpolation-filters', 'sRGB')
  filter.setAttribute('x', '0')
  filter.setAttribute('y', '0')
  const image = document.createElementNS(SVG_NS, 'feImage')
  image.setAttribute('x', '0')
  image.setAttribute('y', '0')
  image.setAttribute('preserveAspectRatio', 'none')
  image.setAttribute('result', 'map')
  const disp = document.createElementNS(SVG_NS, 'feDisplacementMap')
  disp.setAttribute('in', 'SourceGraphic')
  disp.setAttribute('in2', 'map')
  disp.setAttribute('scale', String(scale))
  disp.setAttribute('xChannelSelector', 'R')
  disp.setAttribute('yChannelSelector', 'G')
  filter.append(image, disp)
  getDefs().appendChild(filter)
  el.style.setProperty('--lg-filter', `url(#${id})`)

  let last = ''
  return {
    draw(w, h) {
      w = Math.round(w)
      h = Math.round(h)
      if (w < 2 || h < 2) return
      const key = `${w}x${h}`
      if (key === last) return
      last = key
      filter.setAttribute('width', String(w))
      filter.setAttribute('height', String(h))
      image.setAttribute('width', String(w))
      image.setAttribute('height', String(h))
      image.setAttribute('href', displacementMap(w, h, Math.min(bezel, h / 2), radius, pull))
    },
    destroy() {
      filter.remove()
      el.style.removeProperty('--lg-filter')
    },
  }
}

// Draws at the element's own size and redraws when it resizes
export function attachAutoSized(el: HTMLElement, options?: Options) {
  const glass = attachLiquidGlass(el, options)
  if (!glass) return () => {}
  const ro = new ResizeObserver(([entry]) => {
    const box = entry.borderBoxSize?.[0]
    glass.draw(box ? box.inlineSize : el.offsetWidth, box ? box.blockSize : el.offsetHeight)
  })
  ro.observe(el)
  return () => {
    ro.disconnect()
    glass.destroy()
  }
}

interface HookOptions extends Options {
  /** Fixed size to draw the map at. Use for elements that animate their width. */
  size?: { w: number; h: number }
}

export function useLiquidGlass(ref: RefObject<HTMLElement | null>, { bezel, scale, radius, size }: HookOptions = {}) {
  const glassRef = useRef<Attached | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (size) {
      glassRef.current = attachLiquidGlass(el, { bezel, scale, radius })
      return () => {
        glassRef.current?.destroy()
        glassRef.current = null
      }
    }
    return attachAutoSized(el, { bezel, scale, radius })
    // size is handled by the effect below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, bezel, scale, radius, Boolean(size)])

  useEffect(() => {
    if (size) glassRef.current?.draw(size.w, size.h)
  }, [size?.w, size?.h]) // eslint-disable-line react-hooks/exhaustive-deps
}
