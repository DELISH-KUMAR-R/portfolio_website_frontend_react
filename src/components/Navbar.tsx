import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { navLinks, personalInfo } from '../data/portfolio'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <button type="button" className="navbar__logo" onClick={() => scrollTo('home')}>
          DEL<span>ISH</span>
        </button>

        <nav className="navbar__nav">
          {navLinks.map((link) => (
            <button key={link.id} type="button" className="navbar__link" onClick={() => scrollTo(link.id)}>
              {link.label}
            </button>
          ))}
          <a href={`mailto:${personalInfo.email}`} className="navbar__link">
            Contact
          </a>
        </nav>

        <button
          type="button"
          className={`navbar__burger ${mobileOpen ? 'navbar__burger--open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="navbar__drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            {navLinks.map((link) => (
              <button key={link.id} type="button" onClick={() => scrollTo(link.id)}>
                {link.label}
              </button>
            ))}
            <a href={`mailto:${personalInfo.email}`}>Contact</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
