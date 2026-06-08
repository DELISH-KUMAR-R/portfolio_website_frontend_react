import { experience } from '../data/portfolio'
import FadeIn from './FadeIn'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <SectionHeading light title="Experience" subtitle="Building products that matter." />

      <FadeIn className="experience__card" delay={0.1}>
        <div className="experience__top">
          <div>
            <h3 className="experience__role">{experience.role}</h3>
            <p className="experience__company">{experience.company}</p>
          </div>
          <span className="experience__period">{experience.period}</span>
        </div>
        <ul className="experience__list">
          {experience.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </FadeIn>
    </section>
  )
}
