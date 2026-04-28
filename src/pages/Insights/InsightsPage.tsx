import { Link } from 'react-router-dom'
import Badge from '../../components/ui/Badge/Badge'
import styles from './InsightsPage.module.scss'

const heroImg = '/assets/images/insight-section-image-cta-620de991.webp'

const articles = [
  { img: '/assets/images/insight-section-image-cta-620de991.webp', title: 'Wealth creation', body: 'Or loop territories container creep model anomalies mifflin going forward break finance.', date: '02/10/2025', read: '3 MINS READ', slug: 'wealth-creation' },
  { img: '/assets/images/insight-section-image-cta-703ce03d.webp', title: 'Nigerian investment opportunities', body: 'Or loop territories container creep model anomalies mifflin going forward break finance.', date: '02/10/2025', read: '3 MINS READ', slug: 'nigerian-investment-opportunities' },
  { img: '/assets/images/insight-section-image-cta-fac93e44.webp', title: 'Market Outlook', body: 'Or loop territories container creep model anomalies mifflin going forward break finance.', date: '02/10/2025', read: '3 MINS READ', slug: 'market-outlook' },
  { img: '/assets/images/insight-section-image-cta-fe327e20.webp', title: 'Fixed Income Strategies', body: 'Or loop territories container creep model anomalies mifflin going forward break finance.', date: '02/10/2025', read: '4 MINS READ', slug: 'fixed-income-strategies' },
  { img: '/assets/images/insight-section-image-cta-ebaf7f2e.webp', title: 'Equities & Capital Markets', body: 'Or loop territories container creep model anomalies mifflin going forward break finance.', date: '02/10/2025', read: '5 MINS READ', slug: 'equities-capital-markets' },
  { img: '/assets/images/insight-section-image-cta-620de991.webp', title: 'Real Estate Investment Outlook', body: 'Or loop territories container creep model anomalies mifflin going forward break finance.', date: '02/10/2025', read: '3 MINS READ', slug: 'real-estate-outlook' },
]

export default function InsightsPage() {
  return (
    <div className={styles.page}>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <img src={heroImg} alt="" aria-hidden="true" />
          <div className={styles.heroOverlay} aria-hidden="true" />
        </div>
        <div className={styles.heroContent}>
          <span className={styles.heroEyebrow}>INSIGHTS</span>
          <h1 className={styles.heroHeadline}>Research &amp; Market Intelligence</h1>
          <p className={styles.heroSub}>
            Stay informed with our latest market outlooks, investment commentary, and educational resources.
          </p>
        </div>
      </section>

      {/* ── Articles grid ─────────────────────────────────────────────────── */}
      <section className={styles.articles}>
        <div className="container">
          <div className={styles.articlesHeader}>
            <Badge>NEWSROOM</Badge>
            <h2 className={styles.articlesHeadline}>Latest Articles</h2>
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

    </div>
  )
}
