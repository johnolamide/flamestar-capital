import { useState, useRef, useEffect, useCallback } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { navLinks } from '../../../data/navLinks'
import MobileMenu from '../MobileMenu/MobileMenu'
import styles from './SiteHeader.module.scss'

function ArrowRight() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function SiteHeader() {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const dropdownRef = useRef<HTMLLIElement>(null)
  const location = useLocation()

  useEffect(() => {
    setDropdownOpen(false)
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      setDropdownOpen(false)
      setMobileOpen(false)
    }
  }, [])

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  const investmentPaths = ['/services', '/our-funds', '/track-record']
  const investmentActive = investmentPaths.some((p) => location.pathname.startsWith(p))

  return (
    <>
      <header className={styles.header} role="banner">
        <div className={styles.inner}>
          {/* Logo */}
          <Link to="/" className={styles.logo} aria-label="Flamestar Capital — go to homepage">
            <img
              src="/assets/icons/header-logo-flamestar-capital-1a8fd3eb.svg"
              alt="Flamestar Capital"
              width={178}
              height={70}
            />
          </Link>

          {/* Desktop nav */}
          <nav className={styles.nav} aria-label="Primary navigation">
            <ul className={styles.navList} role="list">
              {navLinks.map((item) =>
                item.megaMenu ? (
                  <li key={item.label} className={styles.dropdownItem} ref={dropdownRef}>
                    <button
                      className={[styles.dropdownTrigger, investmentActive ? styles.active : ''].filter(Boolean).join(' ')}
                      aria-expanded={dropdownOpen}
                      aria-haspopup="true"
                      aria-controls="investment-dropdown"
                      onClick={() => setDropdownOpen((v) => !v)}
                    >
                      {item.label}
                      <svg
                        className={[styles.chevron, dropdownOpen ? styles.chevronOpen : ''].join(' ')}
                        width="16" height="16" viewBox="0 0 16 16" fill="none"
                        aria-hidden="true"
                      >
                        <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>

                    {dropdownOpen && (
                      <div
                        id="investment-dropdown"
                        className={styles.megaMenu}
                        role="dialog"
                        aria-label="Investment Solutions menu"
                      >
                        {/* Left column — categories */}
                        <div className={styles.megaLeft}>
                          {item.megaMenu.categories.map((cat) => (
                            <Link
                              key={cat.label}
                              to={cat.path}
                              className={[styles.megaCatItem, cat.highlighted ? styles.megaCatHighlighted : ''].filter(Boolean).join(' ')}
                              onClick={() => setDropdownOpen(false)}
                              aria-current={location.pathname === cat.path ? 'page' : undefined}
                            >
                              <div className={styles.megaCatContent}>
                                <div className={styles.megaCatBadge}>
                                  <span className={styles.megaCatDot} aria-hidden="true" />
                                  <span className={styles.megaCatLabel}>{cat.label}</span>
                                </div>
                                <p className={styles.megaCatDesc}>{cat.description}</p>
                              </div>
                              <ArrowRight />
                            </Link>
                          ))}
                        </div>

                        {/* Vertical divider */}
                        <div className={styles.megaDivider} aria-hidden="true" />

                        {/* Right column — sub-items */}
                        <div className={styles.megaRight}>
                          {item.megaMenu.subItems.map((sub) => (
                            <Link
                              key={sub.label}
                              to={sub.path}
                              className={styles.megaSubItem}
                              onClick={() => setDropdownOpen(false)}
                            >
                              <span className={styles.megaSubLabel}>{sub.label}</span>
                              <p className={styles.megaSubDesc}>{sub.description}</p>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </li>
                ) : (
                  <li key={item.label}>
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        [styles.link, isActive ? styles.active : ''].filter(Boolean).join(' ')
                      }
                      aria-current={location.pathname === item.path ? 'page' : undefined}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                )
              )}
            </ul>
          </nav>

          {/* Client Login CTA */}
          <Link
            to="/contact"
            className={styles.loginBtn}
            aria-label="Client Login — go to contact page"
          >
            Client Login
          </Link>

          {/* Mobile hamburger */}
          <button
            className={styles.hamburger}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className={[styles.bar, mobileOpen ? styles.barTop : ''].join(' ')} />
            <span className={[styles.bar, mobileOpen ? styles.barMid : ''].join(' ')} />
            <span className={[styles.bar, mobileOpen ? styles.barBot : ''].join(' ')} />
          </button>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}

export default SiteHeader
