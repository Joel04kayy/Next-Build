'use client'

import { useTheme } from '@/contexts/ThemeContext'
import { MoonIcon, SunIcon } from './icons'

export default function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggleTheme } = useTheme()
  const isLight = theme === 'light'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`icon-button press relative ${className}`}
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
    >
      <span
        className="absolute inline-flex transition-all duration-500"
        style={{ opacity: isLight ? 1 : 0, transform: isLight ? 'rotate(0deg) scale(1)' : 'rotate(-90deg) scale(0.6)' }}
      >
        <MoonIcon />
      </span>
      <span
        className="absolute inline-flex transition-all duration-500"
        style={{ opacity: isLight ? 0 : 1, transform: isLight ? 'rotate(90deg) scale(0.6)' : 'rotate(0deg) scale(1)' }}
      >
        <SunIcon />
      </span>
    </button>
  )
}
