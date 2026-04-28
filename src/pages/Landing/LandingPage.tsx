import { Link } from 'react-router-dom'
import { useEffect, useRef, useState, useCallback } from 'react'
import Badge from '../../components/ui/Badge/Badge'
import Button from '../../components/ui/Button/Button'
import { AnimatedChartCard } from '../../components/ui/AnimatedChartCard/AnimatedChartCard'
import styles from './LandingPage.module.scss'

const heroImg = '/assets/images/landing-section-image-cta-25b6bdc2.webp'
const ceoImg = '/assets/images/landing-section-image-cta-43d2af1f.webp'
const ctaBg = '/assets/images/landing-section-image-cta-f53f9684.webp'
const articleImgs = [
  '/assets/images/landing-section-image-cta-1c5e727b.webp',
  '/assets/images/landing-section-image-cta-4debc429.webp',
  '/assets/images/landing-section-image-cta-73637c48.webp',
]
const secLogo = '/assets/images/landing-icon-ida-tdv0-twj-logos1-b45adc17.webp'

const coreValues = [
  { num: '01', title: 'Financial Inclusion', body: 'We promote access to financial services for all, bridging the financial gap and empowering individuals and businesses.' },
  { num: '02', title: 'Sustainability', body: 'We embrace sustainable practices, considering environmental and social impacts in our decision-making, and contributing to the long-term well-being of communities and the economy.' },
  { num: '03', title: 'Learning', body: 'We foster a culture of continuous learning and development to enhance our expertise and stay ahead of industry advancements.' },
  { num: '04', title: 'Team Work', body: 'We foster a collaborative and inclusive culture.' },
  { num: '05', title: 'Accountability', body: 'We take responsibility for our actions, delivering on our commitments, and being transparent in our operations.' },
]

const services = [
  {
    icon: '/assets/icons/landing-icon-tabler-icon-network-248b3f22.svg',
    title: 'Investment Solutions',
    body: 'To shift illustration metal usability ocean.',
    cta: 'CLICK TO LEARN MORE',
    to: '/services',
  },
  {
    icon: '/assets/icons/landing-icon-tabler-icon-database-dollar-3076ce5f.svg',
    title: 'Funds & Investment Schemes',
    body: 'Horse also comes beforehand data cross-pollination see able offline circle.',
    cta: 'CLICK TO LEARN MORE',
    to: '/our-funds',
  },
  {
    icon: '/assets/icons/landing-icon-tabler-icon-building-skyscraper-f92984fd.svg',
    title: 'Advisory & Capital Solutions',
    body: 'Ui quick third identify light boy do.',
    cta: 'CLICK TO LEARN MORE',
    to: '/services',
  },
]

const trackPoints = [
  'Proven Performance',
  'Measurable Impact',
  'Rapidly scaling client base',
  'Strong pipeline for institutional capital',
]

const articles = [
  { img: articleImgs[0], title: 'Wealth creation', body: 'Or loop territories container creep model anomalies mifflin going forward break finance.', date: '02/10/2025', read: '3 MINS READ', slug: 'wealth-creation' },
  { img: articleImgs[1], title: 'Nigerian investment opportunities', body: 'Or loop territories container creep model anomalies mifflin going forward break finance.', date: '02/10/2025', read: '3 MINS READ', slug: 'nigerian-investment-opportunities' },
  { img: articleImgs[2], title: 'Market Outlook', body: 'Or loop territories container creep model anomalies mifflin going forward break finance.', date: '02/10/2025', read: '3 MINS READ', slug: 'market-outlook' },
]

// ── Chart SVG data ─────────────────────────────────────────────────────────
// Normalised [0..1] y-values — realistic market-style trend with volatility
// AUM: steady upward trend with minor dips (assets under management growth)
const aumPoints = [0.08, 0.14, 0.11, 0.18, 0.15, 0.24, 0.30, 0.27, 0.38, 0.44, 0.40, 0.52, 0.58, 0.54, 0.63, 0.70, 0.66, 0.75, 0.80, 0.77, 0.85, 0.90, 0.87, 0.94, 1.0]
// ROI: more volatile growth curve with sharper swings (cumulative return)
const roiPoints = [0.04, 0.10, 0.07, 0.16, 0.22, 0.18, 0.28, 0.35, 0.30, 0.42, 0.38, 0.50, 0.46, 0.58, 0.65, 0.60, 0.72, 0.68, 0.78, 0.74, 0.83, 0.88, 0.84, 0.93, 1.0]


export default function LandingPage() {
  const [chartTriggered, setChartTriggered] = useState(false)
  const trackRef = useRef<HTMLElement>(null)

  // One-time IntersectionObserver — fires when track section enters viewport
  const observerCb = useCallback((entries: IntersectionObserverEntry[]) => {
    if (entries[0].isIntersecting) {
      setChartTriggered(true)
    }
  }, [])

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const observer = new IntersectionObserver(observerCb, { threshold: 0.25 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [observerCb])

  return (
    <div className={styles.page}>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className={styles.hero} aria-label="Hero">
        <div className={styles.heroBg}>
          <img src={heroImg} alt="" aria-hidden="true" fetchPriority="high" />
          <div className={styles.heroOverlay} aria-hidden="true" />
        </div>
        <div className={styles.heroContent}>
          <h1 className={styles.heroHeadline}>
            Empowering Institutional-Grade Wealth Creation
          </h1>
          <p className={styles.heroSub}>
            We provide disciplined, data-driven investment strategies across fixed income, equities, and alternative investments designed to preserve capital and deliver consistent returns.
          </p>
          <Button to="/contact" variant="primary" size="md" className={styles.heroBtn}>
            INVEST WITH US
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Button>
        </div>

        {/* Glass button — absolutely positioned far right at x:1029 y:677 */}
        <a href="#" className={styles.glassBtn}>
          Download Investor Brochure
        </a>
      </section>

      {/* ── Hero stats strip (below hero image, on white bg) ─────────────── */}
      <div className={styles.heroStats}>
        <div className="container">
          <div className={styles.statsInner}>
            <p className={styles.statsTrust}>
              We are your trusted partner on your financial journey. We specialize in providing tailored investment solutions designed to help you achieve your goals, and grow your wealth.
            </p>
            <div className={styles.statsGroup}>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>Assets Under Management</span>
                <span className={styles.statValue}>$10.8B</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>Years in Service</span>
                <span className={styles.statValue}>2 Years</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>Retention Rate</span>
                <span className={styles.statValue}>97%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Core Values ──────────────────────────────────────────────────── */}
      <section className={styles.values} aria-labelledby="values-heading">
        <div className={styles.valuesInner}>
          {/* Ellipse 9 — decorative radial glow, x:289 y:182 w:863 h:863 in 1440px frame */}
          <div className={styles.valuesEllipse} aria-hidden="true" />
          <div className={styles.valuesMeta}>
            <Badge>OUR CORE VALUES</Badge>
            <h2 id="values-heading" className={styles.valuesHeadline}>
              More highlights drive club then flesh economy client flesh move hits give.
            </h2>
          </div>
          <div className={styles.valuesGrid}>
            {coreValues.map((v) => (
              <div key={v.num} className={styles.valueCard}>
                <span className={styles.valueNum}>{v.num}</span>
                <div className={styles.valueText}>
                  <h3 className={styles.valueTitle}>{v.title}</h3>
                  <p className={styles.valueBody}>{v.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services / Features ─────────────────────────────────────────── */}
      <section className={styles.services} aria-labelledby="services-heading">
        <div className="container">
          <div className={styles.servicesHeader}>
            <h2 id="services-heading" className={styles.servicesHeadline}>
              Today bandwagon picture finish eow food better who&apos;s.
            </h2>
            <p className={styles.servicesSub}>
              Give slipstream product dogpile problem stakeholder build hammer today low-hanging believe encourage disband price not idea barn meat tent asserts spaces panel horse users moving eow waste in diarize light.
            </p>
          </div>
          <div className={styles.servicesGrid}>
            {services.map((s) => (
              <div key={s.title} className={styles.serviceCard}>
                <img src={s.icon} alt="" aria-hidden="true" className={styles.serviceIcon} />
                <h3 className={styles.serviceTitle}>{s.title}</h3>
                <p className={styles.serviceBody}>{s.body}</p>
                <Button to={s.to} variant="highlight" size="sm">{s.cta}</Button>
              </div>
            ))}
          </div>
          <div className={styles.servicesCta}>
            <Button to="/services" variant="primary" size="md">
              VIEW ALL SERVICES
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Track Record ─────────────────────────────────────────────────── */}
      <section className={styles.track} aria-labelledby="track-heading" ref={trackRef}>
        <div className="container">
          <div className={styles.trackGrid}>
            {/* Left: text + bullet points */}
            <div className={styles.trackLeft}>
              <h2 id="track-heading" className={styles.trackHeadline}>
                Say kpis good ground without incentivization feelers replied.
              </h2>
              <ul className={styles.trackPoints}>
                {trackPoints.map((p) => (
                  <li key={p} className={styles.trackPoint}>
                    <span className={styles.trackDot} aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            {/* Right: animated chart cards */}
            <div className={styles.trackRight}>
              <AnimatedChartCard
                value={10.8}
                prefix="$"
                suffix=" B"
                decimals={1}
                label="ASSETS UNDER MANAGEMENT"
                points={aumPoints}
                triggered={chartTriggered}
                cardClassName={styles.chartCard}
              />
              <AnimatedChartCard
                value={184.2}
                prefix="+"
                suffix="%"
                decimals={1}
                label="ROI CUMULATIVE GROWTH"
                points={roiPoints}
                triggered={chartTriggered}
                cardClassName={styles.chartCard}
              />
            </div>
          </div>
          {/* Trust bar */}
          <div className={styles.trustBar}>
            <div className={styles.trustItem}>
              <span className={styles.trustText}>Registered &amp; Regulated by SEC</span>
              <img src={secLogo} alt="SEC logo" className={styles.trustLogo} />
            </div>
            <div className={styles.trustDivider} aria-hidden="true" />
            <div className={styles.trustItem}>
              <span className={styles.trustText}>Transparent reporting</span>
            </div>
            <div className={styles.trustDivider} aria-hidden="true" />
            <div className={styles.trustItem}>
              <span className={styles.trustText}>Risk-managed investment approach</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Leadership ───────────────────────────────────────────────────── */}
      <section className={styles.leadership} aria-labelledby="leadership-heading">
        <div className="container">
          <div className={styles.leadershipMeta}>
            <Badge>LEADERSHIP</Badge>
            <h2 id="leadership-heading" className={styles.leadershipHeadline}>Leadership you can trust</h2>
          </div>
          <div className={styles.leadershipCard}>
            <div className={styles.leaderPhoto}>
              <img src={ceoImg} alt="Yahaya Blessing, CEO" />
            </div>
            <div className={styles.leaderInfo}>
              <blockquote className={styles.leaderQuote}>
                "Vision-driven investment professional with a track record of building scalable financial platforms and delivering strong portfolio performance."
              </blockquote>
              <p className={styles.leaderName}>YAHAYA BLESSING</p>
              <p className={styles.leaderRole}>CEO FLAMESTAR CAPITAL</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Newsroom ─────────────────────────────────────────────────────── */}
      <section className={styles.newsroom} aria-labelledby="newsroom-heading">
        <div className="container">
          <div className={styles.newsroomHeader}>
            <h2 id="newsroom-heading" className={styles.newsroomHeadline}>Newsroom</h2>
            <p className={styles.newsroomSub}>
              Stay informed with our latest market insights, investment commentary, and company updates.
            </p>
          </div>
          <div className={styles.articlesGrid}>
            {articles.map((a) => (
              <Link to={`/insights/${a.slug}`} key={a.slug} className={styles.articleCard}>
                <div className={styles.articleImg}>
                  <img src={a.img} alt={a.title} loading="lazy" />
                </div>
                <div className={styles.articleBody}>
                  <h3 className={styles.articleTitle}>{a.title}</h3>
                  <p className={styles.articleExcerpt}>{a.body}</p>
                  <div className={styles.articleMeta}>
                    <span>{a.date}</span>
                    <span>{a.read}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className={styles.newsroomCta}>
            <Button to="/insights" variant="primary" size="md">
              VIEW ALL ARTICLES
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Button>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────────────── */}
      <section className={styles.ctaBanner} aria-label="Call to action">
        <div className={styles.ctaBannerBg}>
          <img src={ctaBg} alt="" aria-hidden="true" />
          <div className={styles.ctaBannerOverlay} aria-hidden="true" />
        </div>
        <div className={styles.ctaBannerContent}>
          <h2 className={styles.ctaBannerHeadline}>
            Partner with a company that prioritizes capital preservation and strategic growth.
          </h2>
          <Button to="/contact" variant="ghost" size="lg" className={styles.ctaBannerBtn}>
            INVEST NOW
          </Button>
        </div>
      </section>

    </div>
  )
}
