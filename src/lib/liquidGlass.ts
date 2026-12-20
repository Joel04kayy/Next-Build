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

// Displacement map for a rounded rectangle (radius = half the height, a pill).
// R and G hold the x/y offset; 128 means "don't move".
function displacementMap(w: number, h: number, bezel: number) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''
  const img = ctx.createImageData(w, h)
  const r = Math.min(h, w) / 2
  const cx = w / 2
  const cy = h / 2

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - cx
      const py = y + 0.5 - cy
      const qx = Math.abs(px) - (w / 2 - r)
      const qy = Math.abs(py) - (h / 2 - r)
      // Signed distance to the pill's edge, positive inside
      const outside = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r
      const d = -outside

      let nx = 0
      let ny = 0
      if (qx > 0 && qy > 0) {
        const len = Math.hypot(qx, qy) || 1
        nx = (qx / len) * Math.sign(px)
        ny = (qy / len) * Math.sign(py)
      } else if (qx > qy) {
        nx = Math.sign(px)
      } else {
        ny = Math.sign(py)
      }

      let m = 0
      if (d > 0 && d < bezel) {
        // Convex lens profile: strongest bend right at the rim, easing to zero
        const t = 1 - d / bezel
        m = t * t
      }

      const i = (y * w + x) * 4
      img.data[i] = 128 - nx * m * 127
      img.data[i + 1] = 128 - ny * m * 127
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
  /** Fixed size to draw the map at. Use for elements that animate their width. */
  size?: { w: number; h: number }
}

export function useLiquidGlass(ref: RefObject<HTMLElement | null>, { bezel = 14, scale = 22, size }: Options = {}) {
  const filterRef = useRef<{ filter: SVGFilterElement; image: SVGFEImageElement; id: string } | null>(null)
  const sizeKey = size ? `${Math.round(size.w)}x${Math.round(size.h)}` : ''

  useEffect(() => {
    const el = ref.current
    if (!el || !supportsRefraction()) return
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
    filterRef.current = { filter, image, id }
    el.style.setProperty('--lg-filter', `url(#${id})`)

    return () => {
      filter.remove()
      el.style.removeProperty('--lg-filter')
      filterRef.current = null
    }
  }, [ref, scale])

  useEffect(() => {
    const el = ref.current
    if (!el || !supportsRefraction()) return

    const draw = (w: number, h: number) => {
      const f = filterRef.current
      if (!f || w < 2 || h < 2) return
      w = Math.round(w)
      h = Math.round(h)
      f.filter.setAttribute('width', String(w))
      f.filter.setAttribute('height', String(h))
      f.image.setAttribute('width', String(w))
      f.image.setAttribute('height', String(h))
      f.image.setAttribute('href', displacementMap(w, h, Math.min(bezel, h / 2)))
    }

    if (size) {
      draw(size.w, size.h)
      return
    }

    const ro = new ResizeObserver(([entry]) => {
      const box = entry.borderBoxSize?.[0]
      draw(box ? box.inlineSize : el.offsetWidth, box ? box.blockSize : el.offsetHeight)
    })
    ro.observe(el)
    return () => ro.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, bezel, sizeKey])
}
