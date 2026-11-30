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
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 800, color: '#ffffff' }}>
              {personalInfo.name}
            </div>
            <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.62)' }}>
              {personalInfo.title} · {personalInfo.experienceDuration}
            </div>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <button key={link.id} type="button" onClick={() => scrollTo(link.id)}>
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="footer__bottom">
          <span>
            © {year} {personalInfo.name}. All rights reserved.
          </span>
          <span style={{ fontFamily: 'var(--font-script)', fontSize: '20px', color: '#7cc3ff' }}>
            {personalInfo.handle}
          </span>
        </div>
      </div>
    </footer>
  )
}
