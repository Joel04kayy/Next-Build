'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Segmented from './Segmented'
import SectionHeader from './SectionHeader'
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon, CloseIcon, PhotosIcon } from './icons'
import { type Build, builds, categories, photoPath } from '@/lib/builds'
import { prefillContact, trackSheen } from '@/lib/ui'

type CategoryId = (typeof categories)[number]['id']

const INITIAL_COUNT = 6

// Only show filters that actually have builds behind them
const visibleCategories = categories.filter((c) => c.id === 'all' || builds.some((b) => b.category === c.id))

const categoryName = (id: string) => categories.find((c) => c.id === id)?.name ?? id

const specRows = (b: Build) => [
  { label: 'GPU', value: b.specs[0] },
  { label: 'CPU', value: b.specs[1] },
  { label: 'Memory', value: b.specs[2] },
  { label: 'Storage', value: b.specs[3] },
]

export default function Gallery() {
  const [category, setCategory] = useState<CategoryId>('all')
  const [showAll, setShowAll] = useState(false)
  const [selected, setSelected] = useState<Build | null>(null)

  const filtered = useMemo(
    () => (category === 'all' ? builds : builds.filter((b) => b.category === category)),
    [category]
  )
  const shown = showAll ? filtered : filtered.slice(0, INITIAL_COUNT)

  return (
    <section id="gallery" className="relative px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Our builds"
          title="Real machines, built and shipped."
          lead="A look at recent custom PCs and full setups. Tap any build for photos and the full parts list."
        />

        <div className="mt-12 flex justify-center">
          <Segmented
            className="reveal"
            label="Filter builds"
            items={visibleCategories.map((c) => ({ id: c.id, label: c.name }))}
            value={category}
            onChange={(id) => {
              setCategory(id)
              setShowAll(false)
            }}
          />
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((build) => (
            <li key={build.id}>
              <button
                type="button"
                onClick={() => setSelected(build)}
                onPointerMove={trackSheen}
                className="glass liquid-panel glass-card glass-sheen lift reveal group flex h-full w-full flex-col overflow-hidden text-left"
                aria-label={`${build.title}, ${build.price}. View details`}
              >
                {/* Photo sits inset inside the glass so the liquid rim shows all the way round */}
                <div className="relative m-2 mb-0 aspect-[4/3] overflow-hidden rounded-[20px] shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)]">
                  <Image
                    src={build.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent" />
                  <span className="chip chip-photo absolute left-3 top-3">
                    <PhotosIcon size={14} />
                    {build.photos}
                  </span>
                  <span className="chip chip-photo absolute right-3 top-3 !text-[0.85rem]">{build.price}</span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="eyebrow !text-[0.72rem]">{categoryName(build.category)}</p>
                  <h3 className="mt-1.5 text-[1.2rem] font-semibold tracking-[-0.02em] text-label">{build.title}</h3>
                  <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t hairline pt-4">
                    {specRows(build).map((row) => (
                      <div key={row.label} className="min-w-0">
                        <dt className="text-[0.72rem] font-medium uppercase tracking-[0.06em] text-label-3">{row.label}</dt>
                        <dd className="truncate text-[0.9rem] font-medium text-label-2">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </button>
            </li>
          ))}
        </ul>

        {filtered.length > INITIAL_COUNT && (
          <div className="mt-10 flex justify-center">
            <button type="button" className="btn liquid btn-glass press" onClick={() => setShowAll((s) => !s)}>
              {showAll ? 'Show fewer' : `Show all ${filtered.length} builds`}
            </button>
          </div>
        )}

        {/* CTA */}
        <div
          onPointerMove={trackSheen}
          className="glass liquid-panel glass-card glass-sheen reveal mt-20 flex flex-col items-center px-6 py-14 text-center sm:py-16"
        >
          <h3 className="large-title max-w-2xl">Ready for a build of your own?</h3>
          <p className="lead mt-4 max-w-xl">
            Tell us what you play, make or run. We&apos;ll spec it, build it and set it up.
          </p>
          <a href="#contact" className="btn btn-tint press mt-8">
            Start your build
            <ArrowRightIcon size={18} />
          </a>
        </div>
      </div>

      {selected && <BuildSheet build={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}

function BuildSheet({ build, onClose }: { build: Build; onClose: () => void }) {
  const [index, setIndex] = useState(0)
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)

  const go = useCallback(
    (delta: number) => setIndex((i) => (i + delta + build.photos) % build.photos),
    [build.photos]
  )

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      opener?.focus()
    }
  }, [go, onClose])

  const askAbout = () => {
    onClose()
    prefillContact({
      service: build.category === 'setups' ? 'Setups' : 'Custom PCs',
      message: `Hi! I'm interested in a build like the "${build.title}" (${build.price}). `,
    })
  }

  const details = [
    { label: 'Gaming', value: build.performance.gaming },
    { label: 'Productivity', value: build.performance.productivity },
    { label: 'Cooling', value: build.performance.cooling },
    { label: 'Noise', value: build.performance.noise },
    { label: 'Dimensions', value: build.dimensions },
    { label: 'Weight', value: build.weight },
    { label: 'Warranty', value: build.warranty },
  ]

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="build-sheet-title"
    >
      <div className="fade-in absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="glass glass-frost glass-card sheet-in relative grid max-h-[92svh] w-full max-w-6xl overflow-hidden rounded-b-none sm:rounded-b-[28px] md:h-[min(760px,86svh)] md:grid-cols-2">
        {/* Photos */}
        <div
          className="relative aspect-[4/3] w-full bg-black/40 md:aspect-auto md:h-full"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return
            const dx = e.changedTouches[0].clientX - touchX.current
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
            touchX.current = null
          }}
        >
          <Image
            key={index}
            src={photoPath(build, index)}
            alt={`${build.title}, photo ${index + 1} of ${build.photos}`}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="fade-in object-contain"
          />

          <span className="chip chip-photo absolute left-4 top-4">
            {index + 1} / {build.photos}
          </span>

          {build.photos > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                className="icon-button liquid on-photo press absolute left-3 top-1/2 -translate-y-1/2"
                aria-label="Previous photo"
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="icon-button liquid on-photo press absolute right-3 top-1/2 -translate-y-1/2"
                aria-label="Next photo"
              >
                <ChevronRightIcon />
              </button>
              <div className="absolute inset-x-0 bottom-4 flex justify-center">
                <div className="chip-photo flex gap-1.5 rounded-full px-2.5 py-2">
                  {Array.from({ length: build.photos }, (_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Photo ${i + 1}`}
                      aria-current={i === index}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        i === index ? 'w-5 bg-white' : 'w-1.5 bg-white/45 hover:bg-white/70'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Details */}
        <div className="thin-scroll relative overflow-y-auto p-6 sm:p-8 lg:p-10">
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="icon-button liquid press absolute right-4 top-4"
            aria-label="Close"
          >
            <CloseIcon />
          </button>

          <p className="eyebrow">{categoryName(build.category)}</p>
          <h2 id="build-sheet-title" className="large-title mt-2 pr-12">
            {build.title}
          </h2>
          <p className="title-3 mt-3 text-tint">{build.price}</p>
          <p className="lead mt-5">{build.description}</p>

          <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.08em] text-label-3">Parts and features</h3>
          <ul className="mt-3 grid gap-2">
            {build.features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-label">
                <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: 'var(--tint)' }} />
                {f}
              </li>
            ))}
          </ul>

          <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.08em] text-label-3">At a glance</h3>
          <dl className="mt-3 divide-y overflow-hidden rounded-2xl border hairline [&>*]:border-[color:var(--separator)]">
            {details.map((d) => (
              <div key={d.label} className="flex justify-between gap-4 px-4 py-3">
                <dt className="text-label-2">{d.label}</dt>
                <dd className="text-right font-medium text-label">{d.value}</dd>
              </div>
            ))}
          </dl>

          <button type="button" onClick={askAbout} className="btn btn-tint press mt-8 w-full">
            Ask about a build like this
            <ArrowRightIcon size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
