'use client'

import { useTheme } from '@/contexts/ThemeContext'
import { MoonIcon, SunIcon } from './icons'

// Sun in dark mode, moon in light mode. Hovering lifts a glass bubble behind
// the icon and gives it a little spin. Clicking passes the button's centre
// so the new theme can ripple out from it.
export default function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggleTheme } = useTheme()
  const isLight = theme === 'light'

  return (
    <button
      type="button"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 })
      }}
      className={`theme-toggle icon-button press relative ${className}`}
      data-mode={isLight ? 'light' : 'dark'}
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
    >
      <span className="theme-icon theme-icon-sun" aria-hidden="true">
        <SunIcon />
      </span>
      <span className="theme-icon theme-icon-moon" aria-hidden="true">
        <MoonIcon />
      </span>
    </button>
  )
}
