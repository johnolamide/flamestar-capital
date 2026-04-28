import { lazy, Suspense } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import PageShell from '../components/layout/PageShell/PageShell'
import NotFoundPage from '../pages/NotFound/NotFoundPage'

// Eagerly load the landing page (above the fold, critical path)
import LandingPage from '../pages/Landing/LandingPage'

// Lazy-load all other routes
const AboutPage = lazy(() => import('../pages/About/AboutPage'))
const ServicesPage = lazy(() => import('../pages/Services/ServicesPage'))
const OurFundsPage = lazy(() => import('../pages/OurFunds/OurFundsPage'))
const TrackRecordPage = lazy(() => import('../pages/TrackRecord/TrackRecordPage'))
const InsightsPage = lazy(() => import('../pages/Insights/InsightsPage'))
const InsightDetailPage = lazy(() => import('../pages/InsightDetail/InsightDetailPage'))
const ContactPage = lazy(() => import('../pages/Contact/ContactPage'))
const PrivacyPolicyPage = lazy(() => import('../pages/PrivacyPolicy/PrivacyPolicyPage'))

// Minimal fallback — no layout shift, just invisible placeholder
function PageFallback() {
  return <div style={{ minHeight: '100vh' }} aria-hidden="true" />
}

function Lazy({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageFallback />}>{children}</Suspense>
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <PageShell />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: 'about', element: <Lazy><AboutPage /></Lazy> },
      { path: 'services', element: <Lazy><ServicesPage /></Lazy> },
      { path: 'our-funds', element: <Lazy><OurFundsPage /></Lazy> },
      { path: 'track-record', element: <Lazy><TrackRecordPage /></Lazy> },
      { path: 'insights', element: <Lazy><InsightsPage /></Lazy> },
      { path: 'insights/:slug', element: <Lazy><InsightDetailPage /></Lazy> },
      { path: 'contact', element: <Lazy><ContactPage /></Lazy> },
      { path: 'privacy-policy', element: <Lazy><PrivacyPolicyPage /></Lazy> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
