import { skills } from '../data/portfolio'
import FadeIn from './FadeIn'
import SectionHeading from './SectionHeading'

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <SectionHeading title="Skills" subtitle="Technologies I work with every day." />

      <div className="skills__grid">
        {skills.map((group, gi) => (
          <FadeIn key={group.category} className="skills__card" delay={gi * 0.08}>
            <h3 className="skills__category">{group.category}</h3>
            <div className="skills__pills">
              {group.items.map((skill) => (
                <span key={skill} className="skills__pill">{skill}</span>
              ))}
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
