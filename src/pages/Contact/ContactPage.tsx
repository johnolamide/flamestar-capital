import { useState, useRef, useEffect } from 'react'
import Input from '../../components/ui/Input/Input'
import Button from '../../components/ui/Button/Button'
import styles from './ContactPage.module.scss'

const heroImg = '/assets/images/contact-section-image-cta-baa68ae5.webp'

type FormState = {
  name: string; email: string; phone: string
  interest: string; message: string; source: string
}
type Errors = Partial<Record<keyof FormState, string>>

function validate(f: FormState): Errors {
  const e: Errors = {}
  if (!f.name.trim()) e.name = 'Name is required'
  if (!f.email.trim()) e.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Enter a valid email address'
  if (!f.phone.trim()) e.phone = 'Phone number is required'
  if (!f.message.trim()) e.message = 'Message is required'
  return e
}

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', phone: '', interest: '', message: '', source: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const firstErrorRef = useRef<HTMLDivElement>(null)

  // Move focus to first error field after failed submit
  useEffect(() => {
    if (Object.keys(errors).length > 0 && firstErrorRef.current) {
      const firstInput = firstErrorRef.current.querySelector<HTMLElement>('input, textarea')
      firstInput?.focus()
    }
  }, [errors])

  function handleChange(field: keyof FormState) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((f) => ({ ...f, [field]: e.target.value }))
      if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }))
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setSubmitted(true)
  }

  // Field order for focus management — first errored field gets ref
  const fields: { key: keyof FormState; label: string; type?: string; multiline?: true; placeholder: string }[] = [
    { key: 'name', label: 'Name*', placeholder: 'Your full name' },
    { key: 'email', label: 'Email Address*', type: 'email', placeholder: 'you@example.com' },
    { key: 'phone', label: 'Phone Number*', type: 'tel', placeholder: '+234 000 000 0000' },
    { key: 'interest', label: 'Investment Interest*', placeholder: 'e.g. Fixed Income, Equities' },
    { key: 'message', label: 'Message*', multiline: true, placeholder: 'Tell us about your goals...' },
    { key: 'source', label: 'How did you hear about us*', placeholder: 'e.g. Google, Referral' },
  ]

  const firstErrorKey = fields.find((f) => errors[f.key])?.key

  return (
    <div className={styles.page}>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className={styles.hero} aria-label="Contact hero">
        <div className={styles.heroBg}>
          <img src={heroImg} alt="" aria-hidden="true" />
          <div className={styles.heroOverlay} aria-hidden="true" />
        </div>
        <div className={styles.heroContent}>
          <span className={styles.heroEyebrow}>CONTACT US</span>
          <h1 className={styles.heroHeadline}>Let's Build Your Financial Future Together</h1>
        </div>
      </section>

      {/* ── Contact section ───────────────────────────────────────────────── */}
      <section className={styles.contact} aria-labelledby="contact-heading">
        <div className="container">
          <div className={styles.contactGrid}>
            {/* Left: info */}
            <div className={styles.contactInfo}>
              <h2 id="contact-heading" className={styles.contactHeadline}>
                Contact us today and get answers to your profound questions.
              </h2>
              <p className={styles.contactBody}>
                Not sure where to start? Fill out your information and our support staff will reach out to you. We tailor our services based on what matters to you. We read every message. So thanks in advance for making it a good one.
              </p>
              <p className={styles.trustedLabel}>TRUSTED BY VARIOUS CLIENTS</p>
              <div className={styles.trustedLogos} aria-label="Trusted clients">
                <img src="/assets/icons/contact-icon-logo-01c506af.svg" alt="Client logo" width={98} height={24} />
                <img src="/assets/icons/contact-icon-logo1-f1d54d32.svg" alt="Client logo" width={93} height={24} />
                <img src="/assets/icons/contact-icon-logo2-c4034f8e.svg" alt="Client logo" width={109} height={24} />
                <img src="/assets/icons/contact-icon-logo3-621cbadf.svg" alt="Client logo" width={93} height={24} />
              </div>
            </div>

            {/* Right: form */}
            <div className={styles.formCard}>
              {submitted ? (
                <div
                  className={styles.successMsg}
                  role="status"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <h3>Thank you!</h3>
                  <p>We've received your message and will be in touch shortly.</p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className={styles.form}
                  aria-label="Contact form"
                >
                  {fields.map((f) => {
                    const isFirstError = f.key === firstErrorKey
                    const fieldEl = f.multiline ? (
                      <Input
                        key={f.key}
                        label={f.label}
                        multiline
                        placeholder={f.placeholder}
                        value={form[f.key]}
                        onChange={handleChange(f.key)}
                        error={errors[f.key]}
                      />
                    ) : (
                      <Input
                        key={f.key}
                        label={f.label}
                        type={f.type}
                        placeholder={f.placeholder}
                        value={form[f.key]}
                        onChange={handleChange(f.key)}
                        error={errors[f.key]}
                      />
                    )
                    return isFirstError ? (
                      <div key={f.key} ref={firstErrorRef}>{fieldEl}</div>
                    ) : fieldEl
                  })}
                  <Button type="submit" variant="primary" size="md" className={styles.submitBtn}>
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Office info ───────────────────────────────────────────────────── */}
      <section className={styles.officeSection} aria-labelledby="office-heading">
        <div className="container">
          <div className={styles.officeGrid}>
            <div className={styles.officeCard}>
              <h2 id="office-heading" className="sr-only">Office contact information</h2>
              <div className={styles.officeItems}>
                <div className={styles.officeItem}>
                  <p className={styles.officeItemLabel}>FIND US</p>
                  <address className={styles.officeItemValue} style={{ fontStyle: 'normal' }}>
                    9A Oki Lane, Mende, Maryland, Lagos State
                  </address>
                </div>
                <div className={styles.officeItem}>
                  <p className={styles.officeItemLabel}>CALL US</p>
                  <a href="tel:+2348122220683" className={styles.officeItemValue}>08122220683</a>
                  <a
                    href="https://wa.me/2348122220683"
                    className={styles.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat with us on WhatsApp"
                  >
                    <img src="/assets/icons/contact-icon-symbol-svg-1d10008e.svg" alt="" aria-hidden="true" width={25} height={25} />
                    Chat with us
                  </a>
                </div>
                <div className={styles.officeItem}>
                  <p className={styles.officeItemLabel}>EMAIL US</p>
                  <a href="mailto:info@flamestarcapital.com" className={styles.officeItemValue}>
                    info@flamestarcapital.com
                  </a>
                </div>
              </div>
            </div>
            <div className={styles.mapCard}>
              <iframe
                title="Flamestar Capital office location map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.4!2d3.37!3d6.55!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMzMnMDAuMCJOIDPCsDIyJzEyLjAiRQ!5e0!3m2!1sen!2sng!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
