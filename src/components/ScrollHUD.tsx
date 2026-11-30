import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

const waypoints = [
  { id: 'home', label: 'Hero' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
]

export default function ScrollHUD() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 26, restDelta: 0.001 })
  const [activeId, setActiveId] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.02 }
    )

    for (const wp of waypoints) {
      const el = document.getElementById(wp.id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />

      <nav className="section-rail" aria-label="Section progress navigation">
        {waypoints.map((wp) => {
          const isActive = activeId === wp.id
          return (
            <button
              key={wp.id}
              type="button"
              className={`section-rail__item ${isActive ? 'section-rail__item--active' : ''}`}
              onClick={() => scrollTo(wp.id)}
              aria-label={`Jump to ${wp.label}`}
            >
              <span className="section-rail__tooltip">{wp.label}</span>
              <span className="section-rail__dot" />
            </button>
          )
        })}
      </nav>
    </>
  )
}
