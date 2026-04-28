import { useState } from 'react'
import styles from './PrivacyPolicyPage.module.scss'

const heroImg = '/assets/images/privacy-policy-section-image-cta-738ca695.webp'

const sections = [
  {
    title: 'Information We Collect',
    content: 'We collect information you provide directly to us, such as when you create an account, make an investment, or contact us for support. This includes personal identification information (name, email address, phone number), financial information (investment preferences, portfolio data), and communication data.',
  },
  {
    title: 'How We Use Your Information',
    content: 'We use the information we collect to provide, maintain, and improve our services, process transactions, send you technical notices and support messages, respond to your comments and questions, and send you information about products and services.',
  },
  {
    title: 'Information Sharing',
    content: 'We do not share your personal information with third parties except as described in this policy. We may share your information with service providers who assist us in our operations, with regulatory authorities as required by law, and with your consent.',
  },
  {
    title: 'Data Security',
    content: 'We take reasonable measures to help protect information about you from loss, theft, misuse, unauthorized access, disclosure, alteration, and destruction. We use industry-standard encryption and security protocols to protect your data.',
  },
  {
    title: 'Your Rights',
    content: 'You have the right to access, update, or delete your personal information. You may also have the right to object to or restrict certain processing of your information. To exercise these rights, please contact us at info@flamestarcapital.com.',
  },
  {
    title: 'Cookies',
    content: 'We use cookies and similar tracking technologies to track activity on our service and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.',
  },
  {
    title: 'Changes to This Policy',
    content: 'We may update this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the effective date.',
  },
  {
    title: 'Contact Us',
    content: 'If you have any questions about this privacy policy, please contact us at: Flamestar Capital Ltd, 9A Oki Lane, Mende, Maryland, Lagos State. Email: info@flamestarcapital.com. Phone: (801) 123 456 1289.',
  },
]

function AccordionItem({ title, content }: { title: string; content: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={styles.accordionItem}>
      <button
        className={styles.accordionTrigger}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{title}</span>
        <svg
          className={[styles.accordionChevron, open ? styles.accordionChevronOpen : ''].join(' ')}
          width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"
        >
          <path d="M5 8l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      {open && <div className={styles.accordionContent}><p>{content}</p></div>}
    </div>
  )
}

export default function PrivacyPolicyPage() {
  return (
    <div className={styles.page}>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <img src={heroImg} alt="" aria-hidden="true" />
          <div className={styles.heroOverlay} aria-hidden="true" />
        </div>
        <div className={styles.heroContent}>
          <span className={styles.heroEyebrow}>LEGAL</span>
          <h1 className={styles.heroHeadline}>Privacy Policy</h1>
          <p className={styles.heroSub}>
            Last updated: January 2026. This policy describes how Flamestar Capital Ltd collects, uses, and protects your personal information.
          </p>
        </div>
      </section>

      {/* ── Contact info strip ────────────────────────────────────────────── */}
      <section className={styles.contactStrip}>
        <div className="container">
          <div className={styles.contactItems}>
            <div className={styles.contactItem}>
              <img src="/assets/icons/privacy-policy-icon-tabler-icon-user-54d4a2f6.svg" alt="" aria-hidden="true" width={20} height={20} />
              <span>Flamestar Capital Ltd</span>
            </div>
            <div className={styles.contactItem}>
              <img src="/assets/icons/privacy-policy-icon-tabler-icon-at-8c2645f5.svg" alt="" aria-hidden="true" width={20} height={20} />
              <a href="mailto:info@flamestarcapital.com">info@flamestarcapital.com</a>
            </div>
            <div className={styles.contactItem}>
              <img src="/assets/icons/privacy-policy-icon-tabler-icon-device-mobile-eeee599f.svg" alt="" aria-hidden="true" width={20} height={20} />
              <span>(801) 123 456 1289</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Intro ────────────────────────────────────────────────────────── */}
      <section className={styles.intro}>
        <div className="container">
          <div className={styles.introLayout}>
            <div className={styles.introText}>
              <h2 className={styles.introHeadline}>Our Commitment to Your Privacy</h2>
              <p className={styles.introBody}>
                At Flamestar Capital Ltd, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our services.
              </p>
              <p className={styles.introBody}>
                By using our services, you agree to the collection and use of information in accordance with this policy. We will not use or share your information with anyone except as described in this Privacy Policy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Accordion sections ────────────────────────────────────────────── */}
      <section className={styles.accordion}>
        <div className="container">
          <div className={styles.accordionList}>
            {sections.map((s) => (
              <AccordionItem key={s.title} title={s.title} content={s.content} />
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
