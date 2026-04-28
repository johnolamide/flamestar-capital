import { useState, useEffect, useRef } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { navLinks } from '../../../data/navLinks'
import styles from './MobileMenu.module.scss'

type Props = {
  open: boolean
  onClose: () => void
}

function MobileMenu({ open, onClose }: Props) {
  const [investOpen, setInvestOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) setInvestOpen(false)
  }, [open])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    if (open) {
      const first = menuRef.current?.querySelector<HTMLElement>('a, button')
      first?.focus()
    }
  }, [open])

  if (!open) return null

  return (
    <>
      <div className={styles.overlay} onClick={onClose} aria-hidden="true" />
      <div
        ref={menuRef}
        id="mobile-menu"
        className={styles.drawer}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
      >
        <nav>
          <ul className={styles.list}>
            {navLinks.map((item) =>
              item.megaMenu ? (
                <li key={item.label}>
                  <button
                    className={styles.groupTrigger}
                    aria-expanded={investOpen}
                    onClick={() => setInvestOpen((v) => !v)}
                  >
                    {item.label}
                    <svg
                      className={[styles.chevron, investOpen ? styles.chevronOpen : ''].join(' ')}
                      width="16" height="16" viewBox="0 0 16 16" fill="none"
                      aria-hidden="true"
                    >
                      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  {investOpen && (
                    <ul className={styles.subList}>
                      {item.megaMenu.categories.map((cat) => (
                        <li key={cat.label}>
                          <NavLink
                            to={cat.path}
                            className={({ isActive }) =>
                              [styles.subLink, isActive ? styles.active : ''].filter(Boolean).join(' ')
                            }
                            onClick={onClose}
                          >
                            {cat.label}
                          </NavLink>
                        </li>
                      ))}
                      <li className={styles.subDivider} aria-hidden="true" />
                      {item.megaMenu.subItems.map((sub) => (
                        <li key={sub.label}>
                          <NavLink
                            to={sub.path}
                            className={({ isActive }) =>
                              [styles.subLink, styles.subLinkSmall, isActive ? styles.active : ''].filter(Boolean).join(' ')
                            }
                            onClick={onClose}
                          >
                            {sub.label}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ) : (
                <li key={item.label}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      [styles.link, isActive ? styles.active : ''].filter(Boolean).join(' ')
                    }
                    onClick={onClose}
                  >
                    {item.label}
                  </NavLink>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className={styles.footer}>
          <Link to="/contact" className={styles.loginBtn} onClick={onClose}>
            Client Login
          </Link>
        </div>
      </div>
    </>
  )
}

export default MobileMenu
