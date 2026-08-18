import { skills } from '../data/portfolio'
import FadeIn from './FadeIn'
import SectionHeading from './SectionHeading'

const types: Array<'up' | 'scale' | 'blur' | 'left' | 'right'> = ['up', 'scale', 'blur', 'left', 'right']

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <SectionHeading title="What I Work With" subtitle="Technologies & tools in my daily workflow" />

      <div className="skills__grid">
        {skills.map((group, gi) => (
          <FadeIn
            key={group.category}
            className="skills__card"
            delay={gi * 0.07}
            type={types[gi % types.length]}
          >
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
