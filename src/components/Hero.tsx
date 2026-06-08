import { motion } from 'framer-motion'
import { personalInfo } from '../data/portfolio'
import Marquee from './Marquee'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__blob hero__blob--1" aria-hidden="true" />
      <div className="hero__blob hero__blob--2" aria-hidden="true" />

      <div className="hero__grid">
        <motion.div
          className="hero__text"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="hero__label">Portfolio — 2024</p>
          <h1 className="hero__name">
            Delish
            <br />
            Kumar R
          </h1>
          <p className="hero__role">{personalInfo.title}</p>
          <p className="hero__bio">
            Crafting scalable full-stack applications with React &amp; Spring Boot.
            Based in {personalInfo.location}.
          </p>
          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">View projects</a>
            <a href="#contact" className="btn btn--ghost">Get in touch</a>
          </div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__frame">
            <div className="hero__portrait">
              <span className="hero__initials">DK</span>
            </div>
            <div className="hero__badge">
              <span className="hero__badge-num">2+</span>
              <span className="hero__badge-text">Years of experience</span>
            </div>
          </div>
        </motion.div>
      </div>

      <Marquee />
    </section>
  )
}
