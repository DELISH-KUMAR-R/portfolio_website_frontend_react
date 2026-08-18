import { education } from '../data/portfolio'
import FadeIn from './FadeIn'

export default function Education() {
  return (
    <section id="education" className="section education">
      <FadeIn className="education__card" type="scale">
        <div className="education__icon">🎓</div>
        <p className="education__label">Education</p>
        <h3 className="education__degree">{education.degree}</h3>
        <p className="education__school">{education.institution}</p>
        <div className="education__meta">
          <span>{education.period}</span>
          <span className="education__grade">{education.grade}</span>
        </div>
      </FadeIn>
    </section>
  )
}
