import { navLinks, personalInfo } from '../data/portfolio'

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-circle">DK</span>
              DELISH
            </div>
            <p>{personalInfo.title}</p>
          </div>

          <nav className="footer__nav">
            {navLinks.map((link) => (
              <button key={link.id} type="button" onClick={() => scrollTo(link.id)}>
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <p className="footer__copy">© {year} {personalInfo.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
