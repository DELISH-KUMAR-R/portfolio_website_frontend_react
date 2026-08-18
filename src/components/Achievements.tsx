import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { achievements } from '../data/portfolio'

function AnimatedValue({ value, delay }: { value: string; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const numericMatch = value.match(/^(\d+)(\D*)$/)
  const [displayed, setDisplayed] = useState(0)
  const target = numericMatch ? parseInt(numericMatch[1]) : 0
  const suffix = numericMatch ? numericMatch[2] : ''
  const isNumeric = !!numericMatch

  useEffect(() => {
    if (!isInView || !isNumeric) return
    const duration = 1800
    const steps = 40
    const stepTime = duration / steps
    let current = 0
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        current++
        setDisplayed(Math.round((current / steps) * target))
        if (current >= steps) {
          setDisplayed(target)
          clearInterval(interval)
        }
      }, stepTime)
    }, delay * 1000)
    return () => clearTimeout(timer)
  }, [isInView, isNumeric, target, delay])

  if (!isNumeric) {
    return (
      <motion.span
        ref={ref}
        className="achievements__value"
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {value}
      </motion.span>
    )
  }

  return (
    <span ref={ref} className="achievements__value">
      {isInView ? `${displayed}${suffix}` : `0${suffix}`}
    </span>
  )
}

export default function Achievements() {
  return (
    <section className="achievements">
      <div className="achievements__grid">
        {achievements.map((item, i) => (
          <motion.div
            key={item.label}
            className="achievements__card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <AnimatedValue value={item.value} delay={i * 0.15} />
            <h3 className="achievements__label">{item.label}</h3>
            <p className="achievements__detail">{item.detail}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
