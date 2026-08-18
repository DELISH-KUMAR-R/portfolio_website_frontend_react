import { projects } from '../data/portfolio'
import FadeIn from './FadeIn'
import SectionHeading from './SectionHeading'

const bgs = [
  'linear-gradient(135deg, #333, #555)',
  'linear-gradient(135deg, #444, #666)',
  'linear-gradient(135deg, #222, #444)',
  'linear-gradient(135deg, #555, #777)',
]

const types: Array<'scale' | 'up' | 'blur' | 'rotate'> = ['scale', 'up', 'blur', 'rotate']

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <SectionHeading title="Latest Works" subtitle="Projects I've designed and built end-to-end." />

      <div className="projects__list">
        {projects.map((project, i) => (
          <FadeIn
            key={project.name}
            className="project-card"
            delay={i * 0.1}
            type={types[i % types.length]}
          >
            <div
              className="project-card__visual"
              style={{ background: project.gradient ?? bgs[i % bgs.length] }}
            >
              <span className="project-card__num">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <div className="project-card__overlay">
              <h3 className="project-card__title">{project.name}</h3>
              <p className="project-card__desc">{project.description}</p>
              <div className="project-card__tags">
                {project.tech.slice(0, 4).map((t) => (
                  <span key={t} className="project-card__tag">{t}</span>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
