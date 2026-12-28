import { useEffect, useRef, useState } from 'react'
import ResumeLink from './ResumeLink.jsx'
import ThemeToggle from './ThemeToggle.jsx'

const navigation = [
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
]
const mobileNavigation = '(max-width: 660px)'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef(null)
  const firstLink = useRef(null)

  useEffect(() => {
    if (!menuOpen) return

    firstLink.current?.focus()
    const mobile = window.matchMedia(mobileNavigation)
    function closeOnDesktop(event) {
      if (!event.matches) setMenuOpen(false)
    }
    mobile.addEventListener('change', closeOnDesktop)
    return () => mobile.removeEventListener('change', closeOnDesktop)
  }, [menuOpen])

  function handleKeyDown(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false)
      menuButton.current?.focus()
    }
  }

  function handleBlur(event) {
    if (menuOpen && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
      setMenuOpen(false)
    }
  }

  return (
    <header className="site-header" id="top" tabIndex={-1} onKeyDown={handleKeyDown} onBlur={handleBlur}>
      <div className="shell header-inner">
        <a className="wordmark" href="#top" aria-label="Bharath Kumar Guttha, top">
          BG<span>.</span>
        </a>
        <nav id="site-nav" className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Main">
          {navigation.map(([label, href], index) => (
            <a key={href} href={href} ref={index === 0 ? firstLink : null} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <ResumeLink className="button button-outline header-resume" />
          <button
            ref={menuButton}
            type="button"
            className="button button-outline menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="menu-icon" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  )
}
