'use client'

import { useEffect, useState } from 'react'
import SectionHeader from './SectionHeader'
import { ChevronLeftIcon, ChevronRightIcon } from './icons'
import { reviews } from '@/lib/reviews'

// Renders nothing until real reviews are added in src/lib/reviews.ts
export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = reviews.length

  useEffect(() => {
    if (count < 2 || paused) return
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 6000)
    return () => clearInterval(id)
  }, [count, paused])

  if (count === 0) return null

  const review = reviews[index]
  const go = (delta: number) => setIndex((i) => (i + delta + count) % count)

  return (
    <section id="testimonials" className="relative px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeader eyebrow="Reviews" title="What clients say." />

        <figure
          className="glass glass-card reveal relative mt-12 px-6 py-12 text-center sm:px-16 sm:py-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          aria-live="polite"
        >
          <div className="flex justify-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
            {Array.from({ length: review.rating }, (_, i) => (
              <svg key={i} width="20" height="20" viewBox="0 0 20 20" fill="#f5c451" aria-hidden="true">
                <path d="M9.05 2.93c.3-.92 1.6-.92 1.9 0l1.07 3.29a1 1 0 00.95.69h3.46c.97 0 1.37 1.24.59 1.81l-2.8 2.03a1 1 0 00-.36 1.12l1.07 3.29c.3.92-.76 1.69-1.54 1.12l-2.8-2.03a1 1 0 00-1.18 0l-2.8 2.03c-.78.57-1.84-.2-1.54-1.12l1.07-3.29a1 1 0 00-.36-1.12L2.98 8.72c-.78-.57-.38-1.81.59-1.81h3.46a1 1 0 00.95-.69l1.07-3.29z" />
              </svg>
            ))}
          </div>
          <blockquote key={index} className="sheet-in mt-6 text-[clamp(1.25rem,1rem+1vw,1.75rem)] font-medium leading-snug tracking-[-0.02em] text-label">
            &ldquo;{review.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-6">
            <div className="font-semibold text-label">{review.name}</div>
            <div className="text-label-2">{review.role}</div>
          </figcaption>

          {count > 1 && (
            <>
              <button type="button" onClick={() => go(-1)} className="icon-button liquid press absolute left-3 top-1/2 -translate-y-1/2" aria-label="Previous review">
                <ChevronLeftIcon />
              </button>
              <button type="button" onClick={() => go(1)} className="icon-button liquid press absolute right-3 top-1/2 -translate-y-1/2" aria-label="Next review">
                <ChevronRightIcon />
              </button>
            </>
          )}
        </figure>
      </div>
    </section>
  )
}
