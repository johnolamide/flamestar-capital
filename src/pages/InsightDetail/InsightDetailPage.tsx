import { Link, useParams } from 'react-router-dom'
import styles from './InsightDetailPage.module.scss'

const heroImg = '/assets/images/insight-section-image-cta-620de991.webp'
const related = [
  { img: '/assets/images/insight-section-image-cta-703ce03d.webp', title: 'Nigerian investment opportunities', body: 'Or loop territories container creep model anomalies mifflin going forward break finance.', date: '02/10/2025', read: '3 MINS READ', slug: 'nigerian-investment-opportunities' },
  { img: '/assets/images/insight-section-image-cta-fac93e44.webp', title: 'Market Outlook', body: 'Or loop territories container creep model anomalies mifflin going forward break finance.', date: '02/10/2025', read: '3 MINS READ', slug: 'market-outlook' },
  { img: '/assets/images/insight-section-image-cta-fe327e20.webp', title: 'Fixed Income Strategies', body: 'Or loop territories container creep model anomalies mifflin going forward break finance.', date: '02/10/2025', read: '4 MINS READ', slug: 'fixed-income-strategies' },
]

export default function InsightDetailPage() {
  const { slug } = useParams()

  return (
    <div className={styles.page}>

      {/* ── Back nav ─────────────────────────────────────────────────────── */}
      <div className={styles.breadcrumb}>
        <div className="container">
          <Link to="/insights" className={styles.backLink}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M16 10H4M4 10l5-5M4 10l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back to Insights
          </Link>
        </div>
      </div>

      {/* ── Hero image ───────────────────────────────────────────────────── */}
      <div className={styles.heroImg}>
        <img src={heroImg} alt="Article hero" />
      </div>

      {/* ── Article content ───────────────────────────────────────────────── */}
      <article className={styles.article}>
        <div className="container">
          <div className={styles.articleLayout}>
            <div className={styles.articleMain}>
              <header className={styles.articleHeader}>
                <div className={styles.articleMeta}>
                  <span className={styles.articleDate}>02/10/2025</span>
                  <span className={styles.articleRead}>3 MINS READ</span>
                </div>
                <h1 className={styles.articleTitle}>
                  {slug?.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) ?? 'Article Title'}
                </h1>
              </header>
              <div className={styles.articleBody}>
                <p>
                  Flamestar Capital Ltd is a dynamic asset and portfolio management firm focused on delivering superior risk-adjusted returns through structured investment strategies. We combine local market intelligence with global investment principles to help clients grow and preserve capital.
                </p>
                <p>
                  Our investment philosophy is grounded in rigorous research, disciplined risk management, and a deep understanding of the African financial landscape. We believe that sustainable wealth creation requires a long-term perspective, diversified exposure, and unwavering commitment to our clients' objectives.
                </p>
                <h2>Key Insights</h2>
                <p>
                  The current macroeconomic environment presents both challenges and opportunities for investors. Rising interest rates, inflationary pressures, and geopolitical uncertainties have created volatility across asset classes. However, for disciplined investors with a long-term horizon, these conditions also present attractive entry points.
                </p>
                <p>
                  Fixed income markets, in particular, have seen significant repricing, with yields now offering compelling risk-adjusted returns for the first time in years. Our fixed income strategies are positioned to capitalize on these opportunities while maintaining appropriate duration and credit quality constraints.
                </p>
                <h2>Our Approach</h2>
                <p>
                  We employ a multi-factor investment process that combines top-down macroeconomic analysis with bottom-up security selection. This approach allows us to identify the most attractive opportunities across the risk-return spectrum while maintaining a diversified portfolio that can weather various market conditions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* ── Related articles ──────────────────────────────────────────────── */}
      <section className={styles.relatedSection}>
        <div className="container">
          <h2 className={styles.relatedHeadline}>Related Articles</h2>
          <div className={styles.relatedGrid}>
            {related.map((a) => (
              <Link to={`/insights/${a.slug}`} key={a.slug} className={styles.articleCard}>
                <div className={styles.articleCardImg}>
                  <img src={a.img} alt={a.title} loading="lazy" />
                </div>
                <div className={styles.articleCardBody}>
                  <h3 className={styles.articleCardTitle}>{a.title}</h3>
                  <p className={styles.articleCardExcerpt}>{a.body}</p>
                  <div className={styles.articleCardMeta}>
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
