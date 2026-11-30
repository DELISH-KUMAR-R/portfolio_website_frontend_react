import { useRef, useState, type FormEvent } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react'
import { personalInfo } from '../data/portfolio'
import SectionHeading from './SectionHeading'

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null)
  const [submitted, setSubmitted] = useState(false)

  // Unique Scroll Transition #9: Expanding Bento Hub Reveal
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  })

  const hubScale = useTransform(scrollYProgress, [0, 1], [0.91, 1])
  const hubY = useTransform(scrollYProgress, [0, 1], [48, 0])

  const copyValue = async (type: 'email' | 'phone', val: string) => {
    try {
      await navigator.clipboard.writeText(val)
      setCopiedField(type)
      setTimeout(() => setCopiedField(null), 2000)
    } catch {
      // Fallback ignored gracefully
    }
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '')
    const email = String(data.get('email') ?? '')
    const message = String(data.get('message') ?? '')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3500)
    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      `Portfolio Inquiry from ${name}`
    )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`
  }

  return (
    <section id="contact" className="section contact-section" ref={sectionRef}>
      <div className="section__container">
        <SectionHeading
          kicker="07 · Connect"
          title="Let’s build something remarkable together."
          subtitle="Open to impactful Full Stack, Spring Boot, React, and AI-enabled engineering opportunities."
        />

        <motion.div className="bento-card bento-card--glass contact-hub" style={{ scale: hubScale, y: hubY }}>
          <div className="contact-tiles">
            <div className="bento-card bento-card--cobalt contact-tile">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                <Mail size={20} style={{ flexShrink: 0 }} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '11px', opacity: 0.8, fontWeight: 600 }}>Email</div>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '13px',
                      wordBreak: 'break-word',
                    }}
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="bento-btn bento-btn--white"
                style={{ padding: '7px 12px', fontSize: '11px', flexShrink: 0 }}
                onClick={() => copyValue('email', personalInfo.email)}
                aria-label="Copy email address"
              >
                {copiedField === 'email' ? <Check size={13} /> : <Copy size={13} />}
                {copiedField === 'email' ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="bento-card bento-card--obsidian contact-tile">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Phone size={20} />
                <div>
                  <div style={{ fontSize: '11px', opacity: 0.75, fontWeight: 600 }}>Phone</div>
                  <a href={`tel:${personalInfo.rawPhone}`} style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '14px' }}>
                    {personalInfo.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="bento-btn bento-btn--white"
                style={{ padding: '7px 12px', fontSize: '11px' }}
                onClick={() => copyValue('phone', personalInfo.rawPhone)}
                aria-label="Copy phone number"
              >
                {copiedField === 'phone' ? <Check size={13} /> : <Copy size={13} />}
                {copiedField === 'phone' ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="bento-card bento-card--emerald contact-tile">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <MapPin size={20} />
                <div>
                  <div style={{ fontSize: '11px', opacity: 0.8, fontWeight: 600 }}>Location</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '14px' }}>
                    {personalInfo.location}
                  </div>
                </div>
              </div>
              <span className="bento-chip bento-chip--translucent" style={{ fontSize: '11px' }}>
                2.5+ Yrs Exp
              </span>
            </div>

            <div className="bento-card bento-card--white" style={{ padding: '18px 20px' }}>
              <div style={{ fontFamily: 'var(--font-script)', fontSize: '26px', color: 'var(--bento-cobalt)', lineHeight: 1.1 }}>
                {personalInfo.handle}
              </div>
              <p style={{ fontSize: '13px', color: 'var(--ink-secondary)', marginTop: '4px' }}>
                Prefer quick chats? Send a note using the form or tap Copy on email/phone.
              </p>
            </div>
          </div>

          <form className="contact-form bento-card bento-card--white" onSubmit={handleSubmit}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '4px' }}>
              Send a message
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--ink-muted)', marginBottom: '8px' }}>
              Opens your default mail app pre-filled with your message for {personalInfo.email}.
            </p>

            <div className="contact-form__row">
              <div className="contact-field">
                <label htmlFor="contact-name">Your Name</label>
                <input id="contact-name" name="name" type="text" placeholder="Alex Rivera" required />
              </div>
              <div className="contact-field">
                <label htmlFor="contact-email">Your Email</label>
                <input id="contact-email" name="email" type="email" placeholder="alex@company.com" required />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Project or Opportunity</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Tell me about the role, architecture challenge, or project..."
                required
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginTop: '6px' }}>
              <button type="submit" className="bento-btn bento-btn--obsidian">
                Launch Email Draft <Send size={15} />
              </button>
              {submitted && (
                <span className="bento-chip bento-chip--soft" role="status">
                  <Check size={14} /> Opening mail client...
                </span>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
