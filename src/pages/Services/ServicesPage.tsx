import { Link } from 'react-router-dom'
import Button from '../../components/ui/Button/Button'
import styles from './ServicesPage.module.scss'

const heroImg = '/assets/images/services-section-image-cta-30aba7ae.webp'
const ctaBg = '/assets/images/services-section-image-cta-858caf44.webp'
const serviceImgs = [
  '/assets/images/services-section-image-cta-605163f9.webp',
  '/assets/images/services-section-image-cta-b281176b.webp',
  '/assets/images/services-section-image-cta-d9fcdd1c.webp',
]
const articleImgs = [
  '/assets/images/landing-section-image-cta-1c5e727b.webp',
  '/assets/images/landing-section-image-cta-4debc429.webp',
  '/assets/images/landing-section-image-cta-73637c48.webp',
]

const services = [
  {
    title: 'Fixed Income Investment',
    body: 'We provide a resilient foundation for capital preservation by engineering portfolios of high-grade government and corporate instruments designed to deliver secure, stable returns and consistent liquidity. Our active duration management and credit analysis hedge against volatility while ensuring steady cash-flow generation.',
    img: serviceImgs[0],
  },
  {
    title: 'Money Market & Treasury Solutions',
    body: 'We offer access to short-duration, highly liquid instruments that preserve capital while generating competitive yields. Our treasury solutions are designed for institutional and high-net-worth clients seeking safety, liquidity, and consistent income in dynamic market environments.',
    img: serviceImgs[1],
  },
  {
    title: 'Equities & Capital Markets',
    body: 'Our approach provides disciplined exposure to high-performing global and local equities, blending fundamental research with technical analysis to capture alpha across evolving market cycles. We prioritize market leaders with sustainable competitive moats, balancing aggressive capital appreciation with sophisticated downside protection.',
    img: serviceImgs[2],
  },
]

const articles = [
  { img: articleImgs[0], title: 'Wealth creation', body: 'Or loop territories container creep model anomalies mifflin going forward break finance.', date: '02/10/2025', read: '3 MINS READ', slug: 'wealth-creation' },
  { img: articleImgs[1], title: 'Nigerian investment opportunities', body: 'Or loop territories container creep model anomalies mifflin going forward break finance.', date: '02/10/2025', read: '3 MINS READ', slug: 'nigerian-investment-opportunities' },
  { img: articleImgs[2], title: 'Market Outlook', body: 'Or loop territories container creep model anomalies mifflin going forward break finance.', date: '02/10/2025', read: '3 MINS READ', slug: 'market-outlook' },
]

export default function ServicesPage() {
  return (
    <div className={styles.page}>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <img src={heroImg} alt="" aria-hidden="true" />
          <div className={styles.heroOverlay} aria-hidden="true" />
        </div>
        <div className={styles.heroContent}>
          <span className={styles.heroEyebrow}>SERVICES</span>
          <h1 className={styles.heroHeadline}>
            Latest without conversation tiger switch these when join teeth management.
          </h1>
          <p className={styles.heroSub}>
            Support based resources decisions shift key deploy driving idea pole kpis domains territories floor previous vec quarter respectively indicators dear lean unit pants call nail better pee wheel.
          </p>
          <Button variant="highlight" size="sm" to="/contact">SCHEDULE CONSULTATION</Button>
        </div>
      </section>

      {/* ── Intro ────────────────────────────────────────────────────────── */}
      <section className={styles.intro}>
        <div className="container">
          <div className={styles.introGrid}>
            <h2 className={styles.introTitle}>Give community crack comms</h2>
            <p className={styles.introBody}>
              Fruit design donuts down of eager initiative hanging circle my. Client power eye also die new most hours deck. Comes team high-level boil conversation. Turn next dog air invested clean. Back-end revision enable close long moving. Culture also pups launch vendor incompetent cause new hanging please. Gmail red-flag criticality teams ask. Chime talk looking sandwich and today.
            </p>
          </div>
        </div>
      </section>

      {/* ── Service detail rows ───────────────────────────────────────────── */}
      <section className={styles.servicesList}>
        <div className="container">
          {services.map((s, i) => (
            <div key={s.title} className={[styles.serviceRow, i % 2 !== 0 ? styles.serviceRowReverse : ''].filter(Boolean).join(' ')}>
              <div className={styles.serviceText}>
                <div className={styles.serviceLabel}>
                  <span className={styles.serviceLabelBar} aria-hidden="true" />
                  <h2 className={styles.serviceTitle}>{s.title}</h2>
                </div>
                <p className={styles.serviceBody}>{s.body}</p>
              </div>
              <div className={styles.serviceImg}>
                <img src={s.img} alt={s.title} loading="lazy" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Testimonial ──────────────────────────────────────────────────── */}
      <section className={styles.testimonial}>
        <div className="container">
          <div className={styles.testimonialCard}>
            <div className={styles.testimonialLogo}>
              <img src="/assets/icons/services-icon-logo-ea0227ef.svg" alt="Client logo" />
            </div>
            <blockquote className={styles.testimonialQuote}>
              "Best synchronise by teeth based base after canatics recap uat food bed timepoint die most goto status are keep bed."
            </blockquote>
            <div className={styles.testimonialMeta}>
              <span className={styles.testimonialName}>BABATUNDE ISHOLA MARSHALL</span>
              <span className={styles.testimonialRole}>MANAGING DIRECTOR</span>
            </div>
            <Button to="/contact" variant="primary" size="md">Schedule a Consultation</Button>
          </div>
        </div>
      </section>

      {/* ── Other Articles ────────────────────────────────────────────────── */}
      <section className={styles.articles}>
        <div className="container">
          <div className={styles.articlesHeader}>
            <h2 className={styles.articlesHeadline}>Other Articles</h2>
            <p className={styles.articlesSub}>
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
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────────────── */}
      <section className={styles.ctaBanner}>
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
