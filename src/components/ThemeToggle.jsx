import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const root = document.documentElement
  const [theme, setTheme] = useState(root.dataset.theme)

  useEffect(() => {
    const colorScheme = window.matchMedia('(prefers-color-scheme: dark)')
    function followSystem(event) {
      if (!root.dataset.themeChoice) {
        setTheme(event.matches ? 'dark' : 'light')
      }
    }
    colorScheme.addEventListener('change', followSystem)
    return () => colorScheme.removeEventListener('change', followSystem)
  }, [root])

  useEffect(() => {
    root.dataset.theme = theme
    const background = getComputedStyle(root).backgroundColor
    document.querySelector('meta[name="theme-color"]').content = background
  }, [root, theme])

  const nextTheme = theme === 'dark' ? 'light' : 'dark'
  const label = nextTheme === 'light' ? 'Light mode' : 'Dark mode'

  function toggleTheme() {
    root.dataset.themeChoice = nextTheme
    setTheme(nextTheme)
    try {
      localStorage.setItem('portfolio-theme', nextTheme)
    } catch {
      // The theme can still change for this visit.
    }
  }

  return (
    <button type="button" className="button button-outline theme-toggle" onClick={toggleTheme} title={label} aria-label={label}>
      <span className="theme-icon" aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
    </button>
  )
}
