import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { achievements } from '../data/portfolio'
import { useIsDesktop } from '../hooks/useMediaQuery'
import { BentoTiltCard } from './BentoMark'
import { PlatformLogo } from './CredentialLogos'
import SectionHeading from './SectionHeading'

function OdometerValue({
  value,
  numericTarget,
  suffix = '',
}: {
  value: string
  numericTarget?: number
  suffix?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView || numericTarget === undefined) return
    const duration = 850
    const start = performance.now()
    let frameId = 0

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * numericTarget))
      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [inView, numericTarget])

  return (
    <div ref={ref} className="achievement-card__value">
      {numericTarget !== undefined ? `${inView ? count : 0}${suffix}` : value}
    </div>
  )
}

export default function Achievements() {
  const isDesktop = useIsDesktop()
  const sectionRef = useRef<HTMLElement>(null)

  // Unique Scroll Transition #7: Opposing Scroll-Tilt Alignment
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  })

  const leftRotate = useTransform(scrollYProgress, [0, 1], [-5, 0])
  const rightRotate = useTransform(scrollYProgress, [0, 1], [5, 0])
  const centerY = useTransform(scrollYProgress, [0, 1], [36, 0])

  return (
    <section id="achievements" className="section achievements-section" ref={sectionRef}>
      <div className="section__container">
        <SectionHeading
          kicker="05 · Problem Solving"
          title="Competitive coding & algorithmic milestones."
          subtitle="Consistent practice across data structures, algorithms, and Java engineering challenges."
          tone="dark"
        />

        <div className="achievements-grid">
          {achievements.map((item, idx) => {
            const motionStyle =
              idx === 0
                ? { rotateZ: leftRotate }
                : idx === 1
                  ? { y: centerY }
                  : { rotateZ: rightRotate }

            return (
              <motion.div
                key={item.label}
                style={isDesktop ? motionStyle : undefined}
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <BentoTiltCard theme={item.theme} className="achievement-card" maxTilt={6}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                    <span
                      className={`bento-chip ${
                        item.theme === 'white' ? 'bento-chip--soft' : 'bento-chip--translucent'
                      }`}
                    >
                      {item.platform}
                    </span>
                    <motion.span
                      className="achievement-logo-badge"
                      whileHover={{ scale: 1.12, rotate: -6 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                    >
                      <PlatformLogo platform={item.platform} size={26} />
                    </motion.span>
                  </div>

                  <div>
                    <OdometerValue
                      value={item.value}
                      numericTarget={item.numericTarget}
                      suffix={item.suffix}
                    />
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '17px',
                        fontWeight: 700,
                        marginBottom: '6px',
                      }}
                    >
                      {item.label}
                    </h3>
                    <p style={{ fontSize: '13px', opacity: 0.82, lineHeight: 1.55 }}>{item.detail}</p>
                    <div className="achievement-card__meter" aria-hidden="true">
                      <motion.div
                        className="achievement-card__meter-fill"
                        initial={{ width: '0%' }}
                        whileInView={{ width: idx === 0 ? '82%' : idx === 1 ? '88%' : '94%' }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.9, delay: 0.15 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                </BentoTiltCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
