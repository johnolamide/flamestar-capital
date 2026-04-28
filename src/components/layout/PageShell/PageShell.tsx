import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import SiteHeader from '../SiteHeader/SiteHeader'
import SiteFooter from '../SiteFooter/SiteFooter'
import ScrollToTop from '../../utils/ScrollToTop'
import { routeMeta } from '../../../data/routeMeta'
import styles from './PageShell.module.scss'

function PageShell() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = routeMeta[pathname]
    if (meta) {
      document.title = meta.title
      const desc = document.querySelector('meta[name="description"]')
      if (desc) desc.setAttribute('content', meta.description)
    }
  }, [pathname])

  return (
    <div className={styles.pageShell}>
      <ScrollToTop />

      {/* Skip to main content — first focusable element for keyboard users */}
      <a href="#main-content" className={styles.skipLink}>
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" className={styles.main} tabIndex={-1}>
        <Outlet />
      </main>

      <SiteFooter />
    </div>
  )
}

export default PageShell
