import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, Code2, Cpu, Layers, Sparkles } from 'lucide-react'
import { personalInfo } from '../data/portfolio'
import { useIsDesktop } from '../hooks/useMediaQuery'

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1]

export default function Hero() {
  const isDesktop = useIsDesktop()
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  // Left typographic glide on scroll
  const leftY = useTransform(scrollYProgress, [0, 1], [0, -70])
  const leftOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])

  // Unique Scroll Transition #1: 3D Exploded Spatial Dispersion of the 4 Bento Cards
  const card1X = useTransform(scrollYProgress, [0, 1], [0, 110])
  const card1Y = useTransform(scrollYProgress, [0, 1], [0, -140])
  const card1Rotate = useTransform(scrollYProgress, [0, 1], [0, 14])

  const card2X = useTransform(scrollYProgress, [0, 1], [0, 160])
  const card2Y = useTransform(scrollYProgress, [0, 1], [0, -50])
  const card2Rotate = useTransform(scrollYProgress, [0, 1], [0, 18])

  const card3X = useTransform(scrollYProgress, [0, 1], [0, -90])
  const card3Y = useTransform(scrollYProgress, [0, 1], [0, 110])
  const card3Rotate = useTransform(scrollYProgress, [0, 1], [0, -14])

  const card4X = useTransform(scrollYProgress, [0, 1], [0, 95])
  const card4Y = useTransform(scrollYProgress, [0, 1], [0, 130])
  const card4Rotate = useTransform(scrollYProgress, [0, 1], [0, 10])

  const deckOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.12])
  const deckScale = useTransform(scrollYProgress, [0, 1], [1, 0.88])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="hero__grid-bg" aria-hidden="true" />

      <div className="hero__inner">
        <motion.div style={isDesktop ? { y: leftY, opacity: leftOpacity } : undefined}>
          <motion.div
            className="hero__brand-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <span className="hero__brand-pill">{personalInfo.experienceDuration} Exp</span>
          </motion.div>

          <motion.h1
            className="hero__title"
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease }}
          >
            {personalInfo.firstName}
            <br />
            {personalInfo.lastName}
          </motion.h1>

          <motion.p
            className="hero__subtitle"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease }}
          >
            {personalInfo.title} · Spring Boot &amp; React
          </motion.p>

          <motion.p
            className="hero__summary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease }}
          >
            {personalInfo.summary}
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease }}
          >
            <button type="button" className="bento-btn bento-btn--obsidian" onClick={() => scrollTo('projects')}>
              Explore Projects <ArrowDownRight size={16} />
            </button>
            <button type="button" className="bento-btn bento-btn--white" onClick={() => scrollTo('skills')}>
              Tech Stack
            </button>
            <button type="button" className="bento-btn bento-btn--glass" onClick={() => scrollTo('contact')}>
              Contact Me
            </button>
          </motion.div>

          <motion.div
            className="hero__signature-row"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.44 }}
          >
            <span className="hero__signature">{personalInfo.handle}</span>
            <span className="hero__location-chip">
              <span className="hero__status-dot" />
              {personalInfo.location} · Cavin Infotech
            </span>
          </motion.div>
        </motion.div>

        {/* Right 3D Angled Bento Deck matching Reference Image */}
        <motion.div
          className="hero__deck-stage"
          style={isDesktop ? { opacity: deckOpacity, scale: deckScale } : undefined}
        >
          <div className="hero__deck-grid">
            {/* Tile 1: Cobalt Blue (LinkedIn-inspired) */}
            <motion.button
              type="button"
              className="hero-tile bento-card--cobalt"
              style={isDesktop ? { x: card1X, y: card1Y, rotateZ: card1Rotate } : undefined}
              initial={{ opacity: 0, y: 30, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.15, ease }}
              whileHover={{ scale: 1.04, y: -6 }}
              onClick={() => scrollTo('skills')}
            >
              <div className="hero-tile__icon-wrap hero-tile__icon-wrap--white-glyph">
                <Layers size={24} />
              </div>
              <div>
                <div className="hero-tile__title">Full Stack</div>
                <div className="hero-tile__handle">Spring Boot · React</div>
              </div>
            </motion.button>

            {/* Tile 2: Obsidian Black (Figma-inspired) */}
            <motion.button
              type="button"
              className="hero-tile bento-card--obsidian"
              style={isDesktop ? { x: card2X, y: card2Y, rotateZ: card2Rotate } : undefined}
              initial={{ opacity: 0, y: 30, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.25, ease }}
              whileHover={{ scale: 1.04, y: -6 }}
              onClick={() => scrollTo('projects')}
            >
              <div className="hero-tile__icon-wrap hero-tile__icon-wrap--colorful">
                <Sparkles size={24} />
              </div>
              <div>
                <div className="hero-tile__title">Gen AI &amp; Cloud</div>
                <div className="hero-tile__handle">OpenAI · Azure · K8s</div>
              </div>
            </motion.button>

            {/* Tile 3: Crisp White (Medium-inspired) */}
            <motion.button
              type="button"
              className="hero-tile bento-card--white"
              style={isDesktop ? { x: card3X, y: card3Y, rotateZ: card3Rotate } : undefined}
              initial={{ opacity: 0, y: 30, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.35, ease }}
              whileHover={{ scale: 1.04, y: -6 }}
              onClick={() => scrollTo('achievements')}
            >
              <div className="hero-tile__icon-wrap hero-tile__icon-wrap--dark-sculpt">
                <Code2 size={24} />
              </div>
              <div>
                <div className="hero-tile__title">Problem Solver</div>
                <div className="hero-tile__handle">1070+ SkillRack · 105+ LC</div>
              </div>
            </motion.button>

            {/* Tile 4: Emerald Green (Peerlist-inspired) */}
            <motion.button
              type="button"
              className="hero-tile bento-card--emerald"
              style={isDesktop ? { x: card4X, y: card4Y, rotateZ: card4Rotate } : undefined}
              initial={{ opacity: 0, y: 30, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.45, ease }}
              whileHover={{ scale: 1.04, y: -6 }}
              onClick={() => scrollTo('experience')}
            >
              <div className="hero-tile__icon-wrap hero-tile__icon-wrap--emerald">
                <Cpu size={24} />
              </div>
              <div>
                <div className="hero-tile__title">APIs &amp; Data</div>
                <div className="hero-tile__handle">Kafka · MySQL · MongoDB</div>
              </div>
            </motion.button>
          </div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        className="hero__scroll-cue"
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        Scroll to explore portfolio ↓
      </motion.button>
    </section>
  )
}
