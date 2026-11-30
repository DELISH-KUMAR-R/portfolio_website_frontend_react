import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Briefcase, Calendar, MapPin } from 'lucide-react'
import { experience } from '../data/portfolio'
import { BentoTiltCard } from './BentoMark'
import SectionHeading from './SectionHeading'

const milestoneTags = [
  'Full-Stack Delivery',
  'REST APIs & JWT',
  'React & Redux UI',
  'MySQL / PostgreSQL',
  'Testing & Deployments',
  'Agile / Scrum',
]

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null)

  // Unique Scroll Transition #5: Scroll-Drawn Neural SVG Spine
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  })

  const pathLength = useSpring(scrollYProgress, { stiffness: 160, damping: 24 })

  return (
    <section id="experience" className="section experience-section">
      <div className="section__container">
        <SectionHeading
          kicker="03 · Experience"
          title="Production engineering at scale."
          subtitle="Building resilient full-stack business platforms, API integrations, and dynamic workflows."
        />

        <div className="experience-layout">
          {/* Left Sticky Company Bento Card */}
          <div className="experience-sticky">
            <motion.div
              initial={{ opacity: 0, x: -36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <BentoTiltCard theme="cobalt" maxTilt={5}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span className="bento-chip bento-chip--translucent">
                      <Briefcase size={13} /> Current Role
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', opacity: 0.85 }}>
                      2 Yrs 6 Mos
                    </span>
                  </div>

                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '26px',
                        fontWeight: 800,
                        letterSpacing: '-0.025em',
                        lineHeight: 1.15,
                        marginBottom: '6px',
                      }}
                    >
                      {experience.company}
                    </h3>
                    <p style={{ fontSize: '16px', fontWeight: 600, opacity: 0.9 }}>{experience.role}</p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.2)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', opacity: 0.9 }}>
                      <Calendar size={14} /> {experience.period}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', opacity: 0.9 }}>
                      <MapPin size={14} /> {experience.location}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', paddingTop: '4px' }}>
                    {['React', 'Spring Boot', 'TypeScript', 'JWT / RBAC', 'MySQL / PostgreSQL', 'Agile'].map((tag) => (
                      <span key={tag} className="bento-chip bento-chip--translucent" style={{ fontSize: '11px' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </BentoTiltCard>
            </motion.div>
          </div>

          {/* Right Scroll-Drawn Timeline */}
          <div className="experience-timeline" ref={timelineRef}>
            <svg
              className="experience-spine-svg"
              viewBox="0 0 6 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line x1="3" y1="0" x2="3" y2="100" stroke="rgba(29, 99, 220, 0.16)" strokeWidth="2.5" />
              <motion.line
                x1="3"
                y1="0"
                x2="3"
                y2="100"
                stroke="#1D63DC"
                strokeWidth="3"
                strokeLinecap="round"
                style={{ pathLength }}
              />
            </svg>

            {experience.highlights.map((item, idx) => (
              <div key={idx} className="experience-milestone">
                <motion.span
                  className="experience-milestone__node"
                  aria-hidden="true"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.div
                  className="bento-card bento-card--white experience-milestone__card"
                  initial={{ opacity: 0, y: 20, clipPath: 'inset(0 8% 0 0)' }}
                  whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0% 0 0)' }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <span className="experience-milestone__num">{String(idx + 1).padStart(2, '0')}</span>
                  <div className="experience-milestone__body">
                    <span className="experience-milestone__tag">{milestoneTags[idx] ?? 'Engineering'}</span>
                    <p style={{ fontSize: '15px', color: 'var(--ink-secondary)', lineHeight: 1.7 }}>{item}</p>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
