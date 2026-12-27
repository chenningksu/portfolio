import { useEffect, useId, useRef, useState } from 'react'
import './Header.css'

export interface NavItem {
  readonly id: string
  readonly label: string
}

interface HeaderProps {
  readonly brand: string
  readonly navItems: readonly NavItem[]
}

/**
 * Must match the min-width media query in Header.css. Set from the width of
 * the current navigation; re-measure when sections are added (ARCHITECTURE §4.2).
 */
const WIDE_NAV_QUERY = '(min-width: 40em)'

/**
 * Site header with the owner's name and primary navigation (FR-001).
 * On narrow screens the links collapse into a WAI-ARIA disclosure menu
 * (FR-014, ARCHITECTURE §4.3): no focus trap, Escape closes it and returns
 * focus to the toggle, and choosing a link closes it.
 */
export function Header({ brand, navItems }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuId = useId()

  // Escape closes the open menu and returns focus to the toggle.
  useEffect(() => {
    if (!menuOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  // Close the menu if the viewport widens enough to show the full navigation.
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return
    const query = window.matchMedia(WIDE_NAV_QUERY)
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false)
    }
    query.addEventListener('change', handleChange)
    return () => query.removeEventListener('change', handleChange)
  }, [])

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="site-header__brand" href="#top">
          {brand}
        </a>
        {navItems.length > 0 && (
          <nav className="site-header__nav" aria-label="Primary">
            <button
              ref={toggleRef}
              type="button"
              className="site-header__toggle"
              aria-expanded={menuOpen}
              aria-controls={menuId}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="site-header__toggle-icon" aria-hidden="true" />
              Menu
            </button>
            <ul id={menuId} className={`site-header__list${menuOpen ? ' site-header__list--open' : ''}`}>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a className="site-header__link" href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  )
}
