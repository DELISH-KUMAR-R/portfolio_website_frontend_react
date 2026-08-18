import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { personalInfo } from '../data/portfolio'
import Marquee from './Marquee'

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1]

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section id="home" className="hero" ref={ref}>
      <motion.div className="hero__bg" style={{ y: bgY }}>
        <div className="hero__bg-gradient" />
      </motion.div>

      <motion.div
        className="hero__content"
        style={{ y: textY, opacity }}
      >
        <motion.h1
          className="hero__name"
          initial={{ opacity: 0, y: 60, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, ease }}
        >
          DELISH{' '}
          <span className="hero__name-highlight">Kumar R</span>
        </motion.h1>

        <motion.p
          className="hero__role"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease }}
        >
          {personalInfo.title}
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease }}
        >
          <a href="#projects" className="btn btn--white">View My Work</a>
          <a href="#contact" className="btn btn--ghost">Contact</a>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
      >
        <div className="hero__scroll-line" />
      </motion.div>

      <Marquee />
    </section>
  )
}
