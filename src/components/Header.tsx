'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'
import { CloseIcon, MenuIcon } from './icons'
import { useLiquidGlass } from '@/lib/liquidGlass'

const navigation = [
  { id: 'services', name: 'Services' },
  { id: 'gallery', name: 'Builds' },
  { id: 'about', name: 'About' },
  { id: 'contact', name: 'Contact' },
]

export default function Header() {
  const [active, setActive] = useState<string>('')
  const [hovered, setHovered] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [lens, setLens] = useState({ x: 0, w: 0, h: 0, visible: false })
  const lensRef = useRef<HTMLSpanElement>(null)
  const shellRef = useRef<HTMLSpanElement>(null)
  useLiquidGlass(lensRef, { size: { w: lens.w, h: lens.h } })
  useLiquidGlass(shellRef, { bezel: 18, scale: 26 })
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})
  const sheetRef = useRef<HTMLDivElement>(null)

  // Highlight whichever section is in the middle of the screen
  useEffect(() => {
    const sections = navigation
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => Boolean(el))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    sections.forEach((s) => observer.observe(s))

    const hero = document.getElementById('home')
    const heroObserver = hero
      ? new IntersectionObserver(([e]) => e.isIntersecting && setActive(''), { rootMargin: '-45% 0px -50% 0px' })
      : null
    if (hero) heroObserver?.observe(hero)

    return () => {
      observer.disconnect()
      heroObserver?.disconnect()
    }
  }, [])

  // Shrink the nav a touch once the page scrolls
  useEffect(() => {
    const onScroll = () => {
      document.documentElement.dataset.scrolled = window.scrollY > 24 ? 'true' : 'false'
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // The glass lens follows the hovered link, otherwise rests on the active one
  useLayoutEffect(() => {
    const target = hovered ?? active
    const el = target ? linkRefs.current[target] : null
    if (el) setLens({ x: el.offsetLeft, w: el.offsetWidth, h: el.offsetHeight, visible: true })
    else setLens((l) => ({ ...l, visible: false }))
  }, [hovered, active])

  // Close the mobile sheet on Escape or an outside tap
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    const onDown = (e: PointerEvent) => {
      if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [menuOpen])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div ref={sheetRef} className="relative mx-auto max-w-6xl">
        <nav
          aria-label="Main"
          className="nav-shell glass-pill relative flex h-[60px] items-center justify-between gap-3 pl-5 pr-2"
        >
          {/* The shell's glass is its own layer so the inner menu can still
              see (and blur) the page through it */}
          <span ref={shellRef} className="nav-shell-glass liquid" aria-hidden="true" />
          <a href="#home" className="press flex items-center rounded-full" aria-label="Next Build, back to top">
            <Logo height={40} priority />
          </a>

          {/* Desktop */}
          <div className="hidden items-center gap-2 md:flex">
            <div className="nav-menu flex items-center p-[5px]" onMouseLeave={() => setHovered(null)}>
              <span
                ref={lensRef}
                aria-hidden="true"
                className="seg-lens"
                style={{ width: lens.w, transform: `translateX(${lens.x}px)`, opacity: lens.visible ? 1 : 0 }}
              />
              {navigation.map((item) => (
                <a
                  key={item.id}
                  ref={(el) => {
                    linkRefs.current[item.id] = el
                  }}
                  href={`#${item.id}`}
                  className="nav-link"
                  data-active={active === item.id}
                  aria-current={active === item.id ? 'true' : undefined}
                  onMouseEnter={() => setHovered(item.id)}
                  onFocus={() => setHovered(item.id)}
                  onBlur={() => setHovered(null)}
                >
                  {item.name}
                </a>
              ))}
            </div>
            <ThemeToggle />
            <a href="#contact" className="btn btn-tint btn-sm press">
              Get a quote
            </a>
          </div>

          {/* Mobile */}
          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="icon-button press"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </nav>

        <div
          id="mobile-menu"
          data-open={menuOpen}
          className="mobile-sheet glass glass-frost glass-card shadow-[var(--liquid-shadow)] absolute right-0 top-[68px] w-[min(300px,100%)] p-2 md:hidden"
        >
          <ul className="grid gap-0.5">
            {navigation.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="press flex min-h-[48px] items-center rounded-[18px] px-4 text-[1.02rem] font-semibold"
                  style={{
                    color: active === item.id ? 'var(--tint)' : 'var(--label)',
                    background: active === item.id ? 'color-mix(in srgb, var(--label) 8%, transparent)' : undefined,
                  }}
                  tabIndex={menuOpen ? 0 : -1}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="btn btn-tint press mt-2 w-full"
            tabIndex={menuOpen ? 0 : -1}
          >
            Get a quote
          </a>
        </div>
      </div>
    </header>
  )
}
