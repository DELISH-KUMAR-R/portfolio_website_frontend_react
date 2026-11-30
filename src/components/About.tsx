import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Check, Copy, GraduationCap, Layers, MapPin, Sparkles, Trophy } from 'lucide-react'
import { education, personalInfo } from '../data/portfolio'
import { useIsDesktop } from '../hooks/useMediaQuery'
import { BentoTiltCard } from './BentoMark'
import SectionHeading from './SectionHeading'

export default function About() {
  const isDesktop = useIsDesktop()
  const sectionRef = useRef<HTMLElement>(null)
  const [copied, setCopied] = useState(false)

  // Unique Scroll Transition #3: Magnetic Bento Mosaic Convergence
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 95%', 'start 30%'],
  })

  const leftX = useTransform(scrollYProgress, [0, 1], [-24, 0])
  const leftRotateY = useTransform(scrollYProgress, [0, 1], [6, 0])
  const rightX = useTransform(scrollYProgress, [0, 1], [24, 0])
  const rightRotateY = useTransform(scrollYProgress, [0, 1], [-6, 0])
  const bottomY = useTransform(scrollYProgress, [0, 1], [40, 0])
  const tileOpacity = useTransform(scrollYProgress, [0, 0.55], [0.35, 1])
  const tileScale = useTransform(scrollYProgress, [0, 1], [0.95, 1])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${personalInfo.email}`
    }
  }

  return (
    <section id="about" className="section about-section" ref={sectionRef}>
      <div className="section__container">
        <SectionHeading
          kicker="01 · Overview"
          title="Engineering end-to-end systems with craft."
          subtitle="From RESTful Spring Boot microservices and JWT security to responsive React & TypeScript interfaces."
        />

        <div className="about-mosaic">
          {/* Tile A: Main Profile Summary (White Card) */}
          <motion.div
            className="about-mosaic__summary"
            style={
              isDesktop
                ? { x: leftX, rotateY: leftRotateY, opacity: tileOpacity, scale: tileScale }
                : undefined
            }
            initial={isDesktop ? undefined : { opacity: 0, y: 24, scale: 0.96 }}
            whileInView={isDesktop ? undefined : { opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <BentoTiltCard theme="white" className="bento-card--stretch" maxTilt={4}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '100%', justifyContent: 'space-between' }}>
                <div>
                  <div className="about-mosaic__badge-row" style={{ marginBottom: '16px' }}>
                    <span className="bento-chip bento-chip--soft">
                      <MapPin size={13} /> {personalInfo.location}
                    </span>
                    <span className="bento-chip bento-chip--soft">
                      <Sparkles size={13} /> {personalInfo.experienceDuration}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(22px, 2.4vw, 28px)',
                      fontWeight: 800,
                      letterSpacing: '-0.025em',
                      marginBottom: '12px',
                    }}
                  >
                    Motivated Full Stack Developer building scalable business solutions.
                  </h3>

                  <p style={{ color: 'var(--ink-secondary)', fontSize: '15px', lineHeight: 1.75 }}>
                    {personalInfo.summary} I specialize in turning complex operational workflows into fast, clean,
                    production-ready applications across backend services, relational &amp; NoSQL databases, and
                    modern UI architecture.
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', paddingTop: '14px', borderTop: '1px solid var(--border-light)' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--ink-muted)' }}>
                    {personalInfo.email}
                  </span>
                  <button type="button" className="bento-btn bento-btn--cobalt" onClick={copyEmail} style={{ padding: '9px 16px', fontSize: '12px' }}>
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? 'Copied Email!' : 'Copy Email'}
                  </button>
                </div>
              </div>
            </BentoTiltCard>
          </motion.div>

          {/* Tile B: Core Engineering Stack Spotlight (Cobalt Card) */}
          <motion.div
            className="about-mosaic__stack"
            style={
              isDesktop
                ? { x: rightX, rotateY: rightRotateY, opacity: tileOpacity, scale: tileScale }
                : undefined
            }
            initial={isDesktop ? undefined : { opacity: 0, y: 24, scale: 0.96 }}
            whileInView={isDesktop ? undefined : { opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <BentoTiltCard theme="cobalt" className="bento-card--stretch" maxTilt={5}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '100%', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <span className="bento-chip bento-chip--translucent" style={{ marginBottom: '12px' }}>
                      <Layers size={13} /> Core Architecture
                    </span>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 800, letterSpacing: '-0.02em' }}>
                      Spring Boot + React
                    </h3>
                  </div>
                </div>

                <p style={{ fontSize: '14px', opacity: 0.88, lineHeight: 1.65 }}>
                  RESTful APIs, Spring Security, JWT &amp; RBAC, WebSocket real-time channels, Apache Kafka messaging,
                  and Redux Toolkit state management.
                </p>

                <div className="about-stack-pills">
                  {['Java', 'Spring Boot', 'React.js', 'TypeScript', 'Redux Toolkit', 'Docker', 'Gen AI'].map((tag) => (
                    <span key={tag} className="bento-chip bento-chip--translucent" style={{ fontSize: '11px' }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </BentoTiltCard>
          </motion.div>

          {/* Tile C: Experience Stat (Obsidian Card) */}
          <motion.div
            className="about-mosaic__stat-exp"
            style={isDesktop ? { y: bottomY, opacity: tileOpacity, scale: tileScale } : undefined}
            initial={isDesktop ? undefined : { opacity: 0, y: 24, scale: 0.96 }}
            whileInView={isDesktop ? undefined : { opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <BentoTiltCard theme="obsidian" maxTilt={6}>
              <div className="about-mosaic__big-num">2.5+</div>
              <div className="about-mosaic__stat-label">Years Industry Experience</div>
              <div className="about-mosaic__stat-sub">
                2 yrs 6 mos · Cavin Infotech Private Limited (June 2024 – Present)
              </div>
            </BentoTiltCard>
          </motion.div>

          {/* Tile D: Academic CGPA (Emerald Card) */}
          <motion.div
            className="about-mosaic__stat-cgpa"
            style={isDesktop ? { y: bottomY, opacity: tileOpacity, scale: tileScale } : undefined}
            initial={isDesktop ? undefined : { opacity: 0, y: 24, scale: 0.96 }}
            whileInView={isDesktop ? undefined : { opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <BentoTiltCard theme="emerald" maxTilt={6}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="about-mosaic__big-num">8.89</div>
                <GraduationCap size={26} style={{ opacity: 0.8 }} />
              </div>
              <div className="about-mosaic__stat-label">B.E. Computer Science CGPA</div>
              <div className="about-mosaic__stat-sub">{education.institution}</div>
            </BentoTiltCard>
          </motion.div>

          {/* Tile E: Algorithmic Coding Snapshot (Glass Card) */}
          <motion.div
            className="about-mosaic__stat-solve"
            style={isDesktop ? { y: bottomY, opacity: tileOpacity, scale: tileScale } : undefined}
            initial={isDesktop ? undefined : { opacity: 0, y: 24, scale: 0.96 }}
            whileInView={isDesktop ? undefined : { opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <BentoTiltCard theme="glass" maxTilt={6}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="about-mosaic__big-num">1175+</div>
                <Trophy size={26} style={{ color: 'var(--bento-cobalt)' }} />
              </div>
              <div className="about-mosaic__stat-label">Coding Problems Solved</div>
              <div className="about-mosaic__stat-sub">1070+ SkillRack · 105+ LeetCode · Silver Java</div>
            </BentoTiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
