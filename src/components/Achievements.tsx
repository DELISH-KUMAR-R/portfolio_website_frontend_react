import { achievements } from '../data/portfolio'
import FadeIn from './FadeIn'
import SectionHeading from './SectionHeading'

export default function Achievements() {
  return (
    <section id="achievements" className="section achievements">
      <SectionHeading title="Achievements" subtitle="Numbers that reflect continuous growth." />

      <div className="achievements__grid">
        {achievements.map((item, i) => (
          <FadeIn key={item.label} className="achievements__card" delay={i * 0.1}>
            <span className="achievements__value">{item.value}</span>
            <h3 className="achievements__label">{item.label}</h3>
            <p className="achievements__detail">{item.detail}</p>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
