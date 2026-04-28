import Badge from '../../components/ui/Badge/Badge'
import Button from '../../components/ui/Button/Button'
import styles from './OurFundsPage.module.scss'

const heroImg = '/assets/images/our-funds-section-image-cta-4d2691f2.webp'
const ctaBg = '/assets/images/our-funds-section-image-cta-b7f18e96.webp'
const fundImgs = [
  '/assets/images/our-funds-section-image-cta-3233b210.webp',
  '/assets/images/our-funds-section-image-cta-4d2691f2.webp',
  '/assets/images/our-funds-section-image-cta-b7f18e96.webp',
  '/assets/images/our-funds-section-image-cta-3233b210.webp',
  '/assets/images/our-funds-section-image-cta-4d2691f2.webp',
]

const whatWeDo = [
  { num: '01', title: 'Real Estate Investment', body: 'We facilitate access to exclusively structured real estate opportunities, meticulously selected for their potential to deliver robust yields and long-term capital appreciation.' },
  { num: '02', title: 'Fixed Income Investments', body: 'We provide a resilient foundation for capital preservation by engineering portfolios of high-grade government and corporate instruments designed to deliver secure, stable returns and consistent liquidity.' },
  { num: '03', title: 'Equities Investment', body: 'Our approach provides disciplined exposure to high-performing global and local equities, blending fundamental research with technical analysis to capture alpha across evolving market cycles.' },
]

const funds = [
  {
    title: 'Investment Advisory',
    body: 'We deliver high-fidelity, actionable intelligence that distills global market complexity into the strategic clarity required for informed, high-conviction decision-making across diverse asset classes. By synthesizing macroeconomic forecasting with proprietary technical analysis, we empower our clients to navigate shifting regulatory landscapes and volatile cycles with absolute confidence.',
    img: fundImgs[0],
  },
  {
    title: 'Fixed Income Investments',
    body: 'We provide a resilient foundation for capital preservation by engineering portfolios of high-grade government and corporate instruments designed to deliver secure, stable returns and consistent liquidity. This strategy serves as a critical ballast within the broader portfolio, utilizing active duration management and credit analysis to hedge against volatility while ensuring steady cash-flow generation.',
    img: fundImgs[1],
  },
  {
    title: 'Equities Investment',
    body: 'Our approach provides disciplined exposure to high-performing global and local equities, blending rigorous fundamental research with active management to capture alpha in evolving market regimes. We prioritize the identification of market leaders with sustainable competitive moats, ensuring that every allocation balances aggressive capital appreciation with sophisticated downside protection.',
    img: fundImgs[2],
  },
  {
    title: 'Real Estate Investment',
    body: 'We facilitate access to exclusively structured real estate opportunities, meticulously selected for their potential to deliver robust yields and long-term capital appreciation in high-barrier institutional markets. Our focus remains on tangible assets with strong underlying fundamentals, providing our clients with a powerful inflation hedge and a source of uncorrelated returns.',
    img: fundImgs[3],
  },
  {
    title: 'Wealth Management',
    body: 'Our firm provides a holistic architectural framework for wealth, integrating comprehensive financial planning and tactical asset allocation with sophisticated legacy and estate structuring for multi-generational impact. We move beyond simple portfolio management to oversee your entire financial ecosystem, ensuring that your capital is optimized for current liquidity needs while being fortified for future transfer.',
    img: fundImgs[4],
  },
]

export default function OurFundsPage() {
  return (
    <div className={styles.page}>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <img src={heroImg} alt="" aria-hidden="true" />
          <div className={styles.heroOverlay} aria-hidden="true" />
        </div>
        <div className={styles.heroContent}>
          <span className={styles.heroEyebrow}>OUR FUNDS</span>
          <h1 className={styles.heroHeadline}>Resilient Portfolios for Complex Objectives.</h1>
        </div>
      </section>

      {/* ── What We Do ───────────────────────────────────────────────────── */}
      <section className={styles.whatWeDo}>
        <div className="container">
          <div className={styles.whatWeMeta}>
            <Badge>WHAT WE DO</Badge>
            <h2 className={styles.whatWeHeadline}>Precision Management Across the Global Asset Spectrum.</h2>
            <p className={styles.whatWeSub}>
              We design and manage diversified portfolios across multiple asset classes to achieve optimal returns while managing risk exposure.
            </p>
          </div>
          <div className={styles.whatWeGrid}>
            {whatWeDo.map((w) => (
              <div key={w.num} className={styles.whatWeCard}>
                <span className={styles.whatWeNum}>{w.num}</span>
                <div className={styles.whatWeText}>
                  <h3 className={styles.whatWeTitle}>{w.title}</h3>
                  <p className={styles.whatWeBody}>{w.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Fund detail rows ──────────────────────────────────────────────── */}
      <section className={styles.fundsList}>
        <div className="container">
          {funds.map((f, i) => (
            <div key={f.title} className={[styles.fundRow, i % 2 !== 0 ? styles.fundRowReverse : ''].filter(Boolean).join(' ')}>
              <div className={styles.fundText}>
                <div className={styles.fundLabel}>
                  <span className={styles.fundLabelBar} aria-hidden="true" />
                  <h2 className={styles.fundTitle}>{f.title}</h2>
                </div>
                <p className={styles.fundBody}>{f.body}</p>
                <Button to="/contact" variant="highlight" size="sm">ENQUIRE NOW</Button>
              </div>
              <div className={styles.fundImg}>
                <img src={f.img} alt={f.title} loading="lazy" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CEO Testimonial ───────────────────────────────────────────────── */}
      <section className={styles.ceoQuote}>
        <div className="container">
          <div className={styles.ceoCard}>
            <span className={styles.ceoOpenQuote}>"</span>
            <blockquote className={styles.ceoText}>
              Driving strategic growth and investment excellence at Flamestar Capital.
            </blockquote>
            <div className={styles.ceoMeta}>
              <p className={styles.ceoName}>YAHAYA BLESSING</p>
              <p className={styles.ceoRole}>CHIEF EXECUTIVE OFFICER</p>
            </div>
            <div className={styles.ceoPhoto}>
              <img src={fundImgs[0]} alt="CEO" />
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
