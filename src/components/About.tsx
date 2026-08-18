import { certifications, personalInfo } from '../data/portfolio'
import FadeIn from './FadeIn'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="about__layout">
        <FadeIn className="about__image" type="left" duration={1.1}>
          <span className="about__image-initials">DK</span>
        </FadeIn>

        <div className="about__content">
          <FadeIn type="right" delay={0.1}>
            <h2 className="about__hello">About Me</h2>
          </FadeIn>

          <FadeIn type="blur" delay={0.2}>
            <p className="about__text">
              {personalInfo.summary}
            </p>
          </FadeIn>

          <FadeIn type="blur" delay={0.3}>
            <p className="about__text">
              I specialize in building end-to-end web applications — from designing RESTful APIs and managing databases
              to crafting responsive, intuitive user interfaces. I thrive in Agile environments and love turning
              complex requirements into clean, maintainable code.
            </p>
          </FadeIn>

          <div className="about__cards">
            {[
              { num: '2.2+', label: 'Years Exp' },
              { num: '4', label: 'Projects' },
              { num: '8.9', label: 'CGPA' },
            ].map((card, i) => (
              <FadeIn key={card.label} className="about__card" type="scale" delay={0.3 + i * 0.1}>
                <span className="about__card-num">{card.num}</span>
                <span className="about__card-label">{card.label}</span>
              </FadeIn>
            ))}
          </div>

          <FadeIn type="up" delay={0.5}>
            <div className="about__certs">
              <h3>Certifications</h3>
              <ul>
                {certifications.map((cert) => (
                  <li key={cert}>{cert}</li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
