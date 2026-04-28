import { Link } from 'react-router-dom'
import Badge from '../../components/ui/Badge/Badge'
import Button from '../../components/ui/Button/Button'
import { AnimatedChartCard, useChartTrigger } from '../../components/ui/AnimatedChartCard/AnimatedChartCard'
import styles from './TrackRecordPage.module.scss'

const heroImg = '/assets/images/track-record-section-image-cta-36b6e280.webp'
const ctaBg = '/assets/images/track-record-section-image-cta-5835c121.webp'
const caseStudyImg = '/assets/images/track-record-section-image-cta-7f70f40b.webp'
const articleImgs = [
  '/assets/images/track-record-section-image-cta-ecc25630.webp',
  '/assets/images/track-record-section-image-cta-f1077d42.webp',
  '/assets/images/track-record-section-image-cta-b32cc9cd.webp',
]

// Realistic market-trend data with volatility
const aumPoints = [0.06, 0.13, 0.10, 0.19, 0.16, 0.25, 0.32, 0.28, 0.40, 0.46, 0.42, 0.54, 0.60, 0.56, 0.65, 0.72, 0.68, 0.77, 0.82, 0.79, 0.87, 0.91, 0.88, 0.95, 1.0]
const roiPoints = [0.03, 0.09, 0.06, 0.15, 0.21, 0.17, 0.27, 0.34, 0.29, 0.41, 0.37, 0.49, 0.45, 0.57, 0.64, 0.59, 0.71, 0.67, 0.79, 0.75, 0.84, 0.89, 0.85, 0.94, 1.0]

const articles = [
  { img: articleImgs[0], title: 'Wealth creation', body: 'Or loop territories container creep model anomalies mifflin going forward break finance.', date: '02/10/2025', read: '3 MINS READ', slug: 'wealth-creation' },
  { img: articleImgs[1], title: 'Nigerian investment opportunities', body: 'Or loop territories container creep model anomalies mifflin going forward break finance.', date: '02/10/2025', read: '3 MINS READ', slug: 'nigerian-investment-opportunities' },
  { img: articleImgs[2], title: 'Market Outlook', body: 'Or loop territories container creep model anomalies mifflin going forward break finance.', date: '02/10/2025', read: '3 MINS READ', slug: 'market-outlook' },
]

const relatedArticles = [
  { title: 'Beforehand productize looking break', body: 'Back proceduralize helicopter sop shark high-level third first-order then anomalies view lift without should vec ground.', slug: 'beforehand-productize' },
  { title: 'No-brainer seems world pulling', body: "Light opportunity you're based most already roll functional supervisor able ladder low-hanging community old create wheel.", slug: 'no-brainer-world' },
  { title: 'Plan way cloud every', body: 'Able happenings note good roll key domains is jumping no-brainer diarize optimize savvy nobody hear nail.', slug: 'plan-way-cloud' },
]

export default function TrackRecordPage() {
  const { ref: perfRef, triggered } = useChartTrigger()

  return (
    <div className={styles.page}>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <img src={heroImg} alt="" aria-hidden="true" />
          <div className={styles.heroOverlay} aria-hidden="true" />
        </div>
        <div className={styles.heroContent}>
          <span className={styles.heroEyebrow}>TRACK RECORD</span>
          <h1 className={styles.heroHeadline}>Delivering Measurable Investment Performance</h1>
        </div>
      </section>

      {/* ── Performance Charts ────────────────────────────────────────────── */}
      <section className={styles.performance} ref={perfRef}>
        <div className="container">
          <div className={styles.perfMeta}>
            <Badge>PERFORMANCE CHART</Badge>
            <h2 className={styles.perfHeadline}>What makes our track record impressive</h2>
            <p className={styles.perfSub}>
              Our portfolio reflects a balanced mix of income-generating and growth-oriented assets.
            </p>
          </div>
          <div className={styles.chartsGrid}>
            <AnimatedChartCard
              value={10.8}
              prefix="$"
              suffix=" B"
              decimals={1}
              label="ASSETS UNDER MANAGEMENT"
              points={aumPoints}
              triggered={triggered}
            />
            <AnimatedChartCard
              value={184.2}
              prefix="+"
              suffix="%"
              decimals={1}
              label="ROI CUMULATIVE GROWTH"
              points={roiPoints}
              triggered={triggered}
            />
          </div>
        </div>
      </section>

      {/* ── Case Studies ──────────────────────────────────────────────────── */}
      <section className={styles.caseStudies}>
        <div className="container">
          <div className={styles.caseHeader}>
            <h2 className={styles.caseHeadline}>Case Studies</h2>
            <p className={styles.caseSub}>
              Stay informed with our latest market insights, investment commentary, and company updates.
            </p>
          </div>
          <div className={styles.caseGrid}>
            <div className={styles.caseFeatured}>
              <div className={styles.caseFeaturedImg}>
                <img src={caseStudyImg} alt="Case study" loading="lazy" />
              </div>
              <div className={styles.caseFeaturedBody}>
                <h3 className={styles.caseFeaturedTitle}>Chime here giant note wiggle manager switch cta.</h3>
                <p className={styles.caseFeaturedText}>
                  Heads-up tomorrow create when functional quick three lunch lot moving cross done marginalised paradigm if hop picture globalize innovation let productive invite winning support.
                </p>
                <Button to="/insights/case-study" variant="highlight" size="sm">CLICK TO READ</Button>
              </div>
            </div>
            <div className={styles.caseArticles}>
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
        </div>
      </section>

      {/* ── Related Articles ──────────────────────────────────────────────── */}
      <section className={styles.related}>
        <div className="container">
          <div className={styles.relatedBg}>
            <p className={styles.relatedIntro}>
              Discussion requirements switch pups floor world also design wheel of model interim solutionize pants low-hanging email box go stop ui can't investigation down incompetent.
            </p>
            <div className={styles.relatedGrid}>
              {relatedArticles.map((r) => (
                <div key={r.slug} className={styles.relatedItem}>
                  <div className={styles.relatedTop} aria-hidden="true" />
                  <h3 className={styles.relatedTitle}>{r.title}</h3>
                  <p className={styles.relatedBody}>{r.body}</p>
                  <Button to={`/insights/${r.slug}`} variant="highlight" size="sm">CLICK TO READ</Button>
                </div>
              ))}
            </div>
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
