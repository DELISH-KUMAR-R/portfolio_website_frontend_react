import { certifications, personalInfo } from '../data/portfolio'
import FadeIn from './FadeIn'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="about__layout">
        <SectionHeading
          align="left"
          title="About me"
          subtitle="A little story about who I am and what drives my work."
        />

        <FadeIn className="about__content" delay={0.1}>
          <p className="about__text">{personalInfo.summary}</p>

          <div className="about__cards">
            <div className="about__card about__card--coral">
              <span className="about__card-num">2+</span>
              <span className="about__card-label">Years Experience</span>
            </div>
            <div className="about__card about__card--sage">
              <span className="about__card-num">4</span>
              <span className="about__card-label">Major Projects</span>
            </div>
            <div className="about__card about__card--lavender">
              <span className="about__card-num">8.9</span>
              <span className="about__card-label">CGPA</span>
            </div>
          </div>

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
    </section>
  )
}
