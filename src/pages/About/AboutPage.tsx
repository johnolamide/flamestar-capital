import { useState, useRef } from 'react'
import Badge from '../../components/ui/Badge/Badge'
import Button from '../../components/ui/Button/Button'
import styles from './AboutPage.module.scss'

const heroImg = '/assets/images/about-section-image-cta-21d4785a.webp'
const ctaBg = '/assets/images/about-section-image-cta-56b76a4a.webp'
const missionImg = '/assets/images/about-section-image-cta-a4398dda.webp'
const teamImgs = [
  '/assets/images/about-section-image-cta-3546c682.webp',
  '/assets/images/about-section-image-cta-42f49808.webp',
  '/assets/images/about-section-image-cta-5b0a56c6.webp',
  '/assets/images/about-section-image-cta-fba80896.webp',
]

const stats = [
  { value: '$10.8B', label: 'in payments processed in 2025*' },
  { value: '2 Years', label: 'serving our clients' },
  { value: '97%', label: 'of client satisfaction & retention' },
  { value: '45', label: 'in team members & growing' },
]

const leadership = [
  { name: 'Randy Theophilus', role: 'CHAIRMAN, FLAMESTAR CAPITAL', img: teamImgs[0] },
  { name: 'Yetunde Rachael', role: 'HEAD OF FINANCE', img: teamImgs[1] },
  { name: 'Badmus Adebayo', role: 'HEAD OF INNOVATION', img: teamImgs[2] },
  { name: 'Mohammed Jimoh', role: 'HEAD OF OPERATIONS', img: teamImgs[3] },
  { name: 'Favor Nonso', role: 'HEAD OF STRATEGY', img: teamImgs[0] },
]

const engineroom = [
  { name: 'Randy Theophilus', role: 'R&D MANAGER', img: teamImgs[0] },
  { name: 'Yetunde Rachael', role: 'COMPLIANCE OFFICER', img: teamImgs[1] },
  { name: 'Badmus Adebayo', role: 'PRODUCT MANAGER', img: teamImgs[2] },
  { name: 'Mohammed Jimoh', role: 'OPERATIONS', img: teamImgs[3] },
  { name: 'Favor Nonso', role: 'ANALYST', img: teamImgs[0] },
  { name: 'Dada Joshua', role: 'DEVELOPER', img: teamImgs[1] },
  { name: 'Anu Alabi', role: 'DESIGNER', img: teamImgs[2] },
  { name: 'Gbenga Ahmed', role: 'MARKETING', img: teamImgs[3] },
]

const pressLogos = [
  { label: 'Forbes: Top RIA Firms: 2025', icon: '/assets/icons/about-icon-press-logos-299eba5d.svg' },
  { label: 'Inc. 5000 Fastest-Growing Private Companies 2023', icon: '/assets/icons/about-icon-press-logos1-e68c5aec.svg' },
  { label: 'Top 50 Fastest Growing RIA Firms 2024', icon: '/assets/icons/about-icon-press-logos2-3a545fbf.svg' },
  { label: 'Top 100 RIA Firms 2023, 2021', icon: '/assets/icons/about-icon-press-logos3-9ce24dd2.svg' },
  { label: "Nigeria's Top RIA Firms 2022, 2021", icon: '/assets/icons/about-icon-press-logos-299eba5d.svg' },
  { label: 'Inc. Best Workplaces - Top Financial Services 2022 - 2025', icon: '/assets/icons/about-icon-press-logos1-e68c5aec.svg' },
  { label: 'Top Advisory Firms 2024', icon: '/assets/icons/about-icon-press-logos2-3a545fbf.svg' },
  { label: 'Top 50 ETF Power Users 2023', icon: '/assets/icons/about-icon-press-logos3-9ce24dd2.svg' },
]

// ── Team Carousel ──────────────────────────────────────────────────────────
// Figma: left sidebar with name list + horizontal scrollable photo cards
// 3 cards visible at a time, prev/next chevrons, dot pagination
const CARDS_VISIBLE = 3

type Member = { name: string; role: string; img: string }

function TeamCarousel({ members }: { members: Member[] }) {
  const [activeIdx, setActiveIdx] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)

  const totalSlides = Math.max(0, members.length - CARDS_VISIBLE + 1)

  function goTo(idx: number) {
    const clamped = Math.max(0, Math.min(idx, totalSlides - 1))
    setActiveIdx(clamped)
    if (trackRef.current) {
      const cardWidth = trackRef.current.scrollWidth / members.length
      trackRef.current.scrollTo({ left: clamped * cardWidth, behavior: 'smooth' })
    }
  }

  return (
    <div className={styles.carousel}>
      {/* Left: name list sidebar */}
      <div className={styles.carouselSidebar}>
        {members.map((m, i) => (
          <button
            key={m.name + i}
            className={[styles.sidebarItem, i === activeIdx ? styles.sidebarItemActive : ''].filter(Boolean).join(' ')}
            onClick={() => goTo(i)}
          >
            <span className={[styles.sidebarDot, i === activeIdx ? styles.sidebarDotActive : ''].filter(Boolean).join(' ')} aria-hidden="true" />
            <span className={styles.sidebarName}>{m.name}</span>
          </button>
        ))}
      </div>

      {/* Right: scrollable photo cards + controls */}
      <div className={styles.carouselRight}>
        {/* Photo track */}
        <div className={styles.carouselTrack} ref={trackRef}>
          {members.map((m, i) => (
            <div key={m.name + i} className={styles.carouselCard}>
              <div className={styles.carouselPhoto}>
                <img src={m.img} alt={m.name} loading="lazy" />
              </div>
            </div>
          ))}
        </div>

        {/* Name + role below active card */}
        <div className={styles.carouselMeta}>
          <p className={styles.carouselName}>{members[activeIdx]?.name}</p>
          <p className={styles.carouselRole}>{members[activeIdx]?.role}</p>
        </div>

        {/* Controls row: dots left, chevrons right */}
        <div className={styles.carouselControls}>
          <div className={styles.carouselDots} role="tablist" aria-label="Carousel pagination">
            {Array.from({ length: totalSlides }).map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === activeIdx}
                aria-label={`Slide ${i + 1}`}
                className={[styles.dot, i === activeIdx ? styles.dotActive : ''].filter(Boolean).join(' ')}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
          <div className={styles.carouselChevrons}>
            <button
              className={styles.chevronBtn}
              onClick={() => goTo(activeIdx - 1)}
              disabled={activeIdx === 0}
              aria-label="Previous"
            >
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <rect x="0.5" y="0.5" width="27" height="27" rx="5.5" stroke="currentColor"/>
                <path d="M16 9l-5 5 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              className={styles.chevronBtn}
              onClick={() => goTo(activeIdx + 1)}
              disabled={activeIdx >= totalSlides - 1}
              aria-label="Next"
            >
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <rect x="0.5" y="0.5" width="27" height="27" rx="5.5" stroke="currentColor"/>
                <path d="M12 9l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AboutPage() {
  return (
    <div className={styles.page}>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <img src={heroImg} alt="" aria-hidden="true" />
          <div className={styles.heroOverlay} aria-hidden="true" />
        </div>
        <div className={styles.heroContent}>
          <span className={styles.heroEyebrow}>ABOUT US</span>
          <h1 className={styles.heroHeadline}>
            A New Standard in African for Fund/Portfolio and Asset Management
          </h1>
          <p className={styles.heroSub}>
            Flamestar Capital Ltd is an investment management company focused on delivering sustainable wealth solutions. We combine local market intelligence with global investment principles to help clients grow and preserve capital.
          </p>
        </div>
        <p className={styles.photoCredit}>
          Zuma Rock, Abuja, Nigeria. Image Courtesy of iStockphoto &amp; Lingbeek
        </p>
      </section>

      {/* ── About intro ──────────────────────────────────────────────────── */}
      <section className={styles.intro}>
        <div className="container">
          <div className={styles.introGrid}>
            <h2 className={styles.introTitle}>About Flamestar Capital</h2>
            <div className={styles.introRight}>
              <p className={styles.introBody}>
                Flamestar Capital Ltd is a dynamic asset and portfolio management firm focused on delivering superior risk-adjusted returns through structured investment strategies. We serve:
              </p>
              <ul className={styles.clientList}>
                <li><span className={styles.clientBar} aria-hidden="true" />High Net Worth Individuals (HNWIs)</li>
                <li><span className={styles.clientBar} aria-hidden="true" />Corporate Clients</li>
                <li><span className={styles.clientBar} aria-hidden="true" />Institutional Investors</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────────────────────── */}
      <section className={styles.stats}>
        <div className="container">
          <div className={styles.statsGrid}>
            {stats.map((s) => (
              <div key={s.label} className={styles.statItem}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission / Vision ─────────────────────────────────────────────── */}
      <section className={styles.mission}>
        <div className="container">
          <div className={styles.missionBox}>
            <div className={styles.missionRow}>
              <Badge>OUR MISSION</Badge>
              <div className={styles.missionContent}>
                <p className={styles.missionText}>
                  To empower clients with smart, data-driven investment solutions that create sustainable wealth.
                </p>
                <div className={styles.missionImg}>
                  <img src={missionImg} alt="Mission" loading="lazy" />
                </div>
              </div>
            </div>
            <div className={styles.visionRow}>
              <Badge>OUR VISION</Badge>
              <p className={styles.visionText}>
                To become a leading investment management firm in Africa, recognized for performance, integrity, and innovation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Meet the Team ─────────────────────────────────────────────────── */}
      <section className={styles.team} id="team">
        <div className="container">
          <div className={styles.teamMeta}>
            <Badge>MEET THE TEAM</Badge>
          </div>

          {/* Leadership */}
          <h2 className={styles.teamHeadline}>
            Leadership Ownership is the job at every level
          </h2>
          <TeamCarousel members={leadership} />

          <hr className={styles.teamDivider} />

          {/* Engineroom */}
          <h2 className={styles.teamSubHeadline}>
            Engineroom — The amazing people keeping the boat running and making our clients happy
          </h2>
          <TeamCarousel members={engineroom} />
        </div>
      </section>

      {/* ── Press / Awards ────────────────────────────────────────────────── */}
      <section className={styles.press}>
        <div className="container">
          <h2 className={styles.pressHeadline}>
            We&apos;re honoured to be recognised by some of the most respected names in the industry
          </h2>
          <div className={styles.pressGrid}>
            {pressLogos.map((p) => (
              <div key={p.label} className={styles.pressItem}>
                <div className={styles.pressTopLine} aria-hidden="true" />
                <div className={styles.pressLogoWrap}>
                  <img src={p.icon} alt={p.label} className={styles.pressLogo} />
                </div>
                <p className={styles.pressLabel}>{p.label}</p>
              </div>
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
