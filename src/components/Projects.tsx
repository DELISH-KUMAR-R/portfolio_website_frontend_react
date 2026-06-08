import { projects } from '../data/portfolio'
import FadeIn from './FadeIn'
import SectionHeading from './SectionHeading'

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <SectionHeading title="Selected work" subtitle="Projects I've designed and built end-to-end." />

      <div className="projects__list">
        {projects.map((project, i) => (
          <FadeIn key={project.name} className="project-card" delay={i * 0.1}>
            <div
              className="project-card__visual"
              style={{ background: project.gradient ?? project.color }}
            >
              <span className="project-card__num">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <div className="project-card__body">
              <h3 className="project-card__title">{project.name}</h3>
              <p className="project-card__desc">{project.description}</p>
              <div className="project-card__tags">
                {project.tech.map((t) => (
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
