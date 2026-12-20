'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

interface ThemeContextType {
  theme: Theme
  toggleTheme: (origin?: { x: number; y: number }) => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

// The inline script in layout.tsx sets data-theme before first paint, so this
// provider only mirrors what's already on <html> and keeps it in sync.
function readTheme(): Theme {
  if (typeof document === 'undefined') return 'dark'
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

function applyTheme(theme: Theme) {
  const root = document.documentElement
  root.dataset.theme = theme
  root.classList.toggle('dark', theme === 'dark')
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark')

  useEffect(() => {
    setTheme(readTheme())
  }, [])

  const toggleTheme = useCallback((origin?: { x: number; y: number }) => {
    const next: Theme = readTheme() === 'light' ? 'dark' : 'light'
    const swap = () => {
      applyTheme(next)
      setTheme(next)
    }
    try {
      localStorage.setItem('theme', next)
    } catch {
      // private mode, storage full, etc. Theme still switches for this visit.
    }

    type VT = { ready: Promise<void>; finished: Promise<void> }
    const doc = document as Document & { startViewTransition?: (cb: () => void) => VT }
    if (!doc.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      swap()
      return
    }

    // The new theme grows out of the toggle as a circle, like the iOS
    // appearance switch. Falls back to the top right corner if no origin.
    const x = origin?.x ?? window.innerWidth - 40
    const y = origin?.y ?? 40
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))

    const root = document.documentElement
    root.dataset.themeTransition = 'true'
    const transition = doc.startViewTransition(swap)
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: 'cubic-bezier(0.5, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' }
        )
      })
      .catch(() => {})
    transition.finished.finally(() => {
      delete root.dataset.themeTransition
    })
  }, [])

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    return { theme: 'dark' as Theme, toggleTheme: () => {} }
  }
  return context
}
