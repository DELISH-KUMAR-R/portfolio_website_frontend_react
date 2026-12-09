import { motion } from 'framer-motion'
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react'
import sjitLogo from '../assets/sjit-logo.png'
import { certifications, education } from '../data/portfolio'
import { BentoTiltCard } from './BentoMark'
import { CertLogo } from './CredentialLogos'
import SectionHeading from './SectionHeading'

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1]

export default function Education() {
  return (
    <section id="education" className="section education-section">
      <div className="section__container">
        <SectionHeading
          kicker="06 · Credentials"
          title="Academic foundation & certifications."
          subtitle="Strong computer science grounding combined with verified enterprise Java, Python, and communication credentials."
        />

        <div className="credentials-grid">
          {/* Unique Scroll Transition #8: Split Wing Entrance */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.7, ease }}
          >
            <BentoTiltCard theme="emerald" className="bento-card--stretch" maxTilt={4}>
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%', gap: '22px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '14px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <span className="bento-chip bento-chip--translucent" style={{ width: 'fit-content' }}>
                      <GraduationCap size={14} /> Degree
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, opacity: 0.9 }}>
                      {education.period}
                    </span>
                  </div>

                  <motion.div
                    className="college-crest-badge"
                    whileHover={{ scale: 1.07, rotate: 2 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  >
                    <img
                      src={sjitLogo}
                      alt="St. Joseph's Institute of Technology OMR Chennai Crest"
                      className="college-crest-badge__img"
                    />
                  </motion.div>
                </div>

                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(36px, 4vw, 52px)',
                      fontWeight: 800,
                      letterSpacing: '-0.04em',
                      lineHeight: 1,
                      marginBottom: '12px',
                    }}
                  >
                    {education.grade}
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '24px',
                      fontWeight: 800,
                      letterSpacing: '-0.02em',
                      marginBottom: '4px',
                    }}
                  >
                    {education.degree}
                  </h3>
                  <p style={{ fontSize: '16px', fontWeight: 600, opacity: 0.92, marginBottom: '6px' }}>
                    {education.field}
                  </p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', paddingTop: '14px', borderTop: '1px solid rgba(255,255,255,0.2)', fontSize: '13px' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <MapPin size={14} style={{ flexShrink: 0 }} /> {education.institution}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Calendar size={14} style={{ flexShrink: 0 }} /> Class of 2024
                  </span>
                </div>
              </div>
            </BentoTiltCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
          >
            <BentoTiltCard theme="glass" className="bento-card--stretch" maxTilt={4}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', height: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="bento-chip bento-chip--soft">
                    <Award size={14} /> Certifications
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--ink-muted)' }}>
                    03 VERIFIED
                  </span>
                </div>

                <div className="cert-list">
                  {certifications.map((cert, idx) => (
                    <motion.div
                      key={cert.title}
                      className="cert-item"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.45, delay: 0.2 + idx * 0.1 }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                        <span className="cert-logo-badge">
                          <CertLogo title={cert.title} size={24} />
                        </span>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontFamily: 'var(--font-display)', fontSize: '14px', fontWeight: 700, color: 'var(--ink)' }}>
                            {cert.title}
                          </div>
                          <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>{cert.issuer}</div>
                        </div>
                      </div>
                      <span className="bento-chip bento-chip--soft" style={{ fontSize: '11px', flexShrink: 0 }}>
                        {cert.badge}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </BentoTiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
