import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Layers, LayoutGrid, Server, X } from 'lucide-react'
import { projects, type ProjectItem } from '../data/portfolio'
import { useIsDesktop } from '../hooks/useMediaQuery'
import { BentoTiltCard } from './BentoMark'
import SectionHeading from './SectionHeading'

const projectFilters = ['All', 'AI & Cloud', 'Backend', 'Full-Stack'] as const
type ProjectFilter = (typeof projectFilters)[number]

interface StackCardProps {
  project: ProjectItem
  index: number
  total: number
  progress: MotionValue<number>
  isDesktop: boolean
  onInspect: (project: ProjectItem) => void
}

function ProjectCardBody({
  project,
  index,
  onInspect,
}: {
  project: ProjectItem
  index: number
  onInspect: (project: ProjectItem) => void
}) {
  return (
    <BentoTiltCard theme={project.theme} className="project-showcase-card" maxTilt={3.5}>
      <div>
        <div className="project-showcase-card__meta">
          <span className="project-showcase-card__index">PROJECT {String(index + 1).padStart(2, '0')}</span>
          <span
            className={`bento-chip ${
              project.theme === 'white' ? 'bento-chip--soft' : 'bento-chip--translucent'
            }`}
            style={{ fontSize: '11px' }}
          >
            {project.category}
          </span>
        </div>

        <h3 className="project-showcase-card__title">{project.name}</h3>
        <p className="project-showcase-card__subtitle">{project.subtitle}</p>
        <p className="project-showcase-card__desc">{project.description}</p>

        <div className="project-showcase-card__tech">
          {project.tech.slice(0, 7).map((t) => (
            <span key={t} className="skill-pill" style={{ fontSize: '11px', padding: '4px 10px' }}>
              {t}
            </span>
          ))}
          {project.tech.length > 7 && (
            <span className="skill-pill" style={{ fontSize: '11px', padding: '4px 10px' }}>
              +{project.tech.length - 7} more
            </span>
          )}
        </div>

        <button
          type="button"
          className={`bento-btn ${project.theme === 'white' ? 'bento-btn--obsidian' : 'bento-btn--white'}`}
          onClick={() => onInspect(project)}
        >
          Inspect Architecture &amp; Stack <ArrowUpRight size={15} />
        </button>
      </div>

      {/* Right Architecture Blueprint & Live Visual Preview Widget */}
      <div className="project-arch-panel">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 600, opacity: 0.82 }}>
            {project.architecture.label}
          </span>
          <span className="project-live-badge">
            <span className="project-live-dot" />
            {project.architecture.metricValue}
          </span>
        </div>

        <div className="project-arch-nodes">
          {project.architecture.nodes.map((node, ni) => (
            <div key={node} className="project-arch-node">
              <span style={{ opacity: 0.55 }}>0{ni + 1}</span>
              <span>{node}</span>
            </div>
          ))}
        </div>

        {project.id === 'mytheron' && (
          <div className="project-flow-strip" aria-hidden="true">
            <span>LLM Resume Parser · Blob Storage</span>
            <span className="project-flow-pill">WS LIVE</span>
          </div>
        )}

        {project.id === 'zoho-crm' && (
          <div className="project-flow-strip" aria-hidden="true">
            <span>OAuth2 Handshake → Zoho API</span>
            <span className="project-flow-pill">200 OK</span>
          </div>
        )}

        {project.id === 'traceability' && (
          <div className="project-visual-bars" aria-hidden="true">
            <div className="project-bar-row">
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>RACK-A · RAW STOCK</span>
                <span>78% REM</span>
              </div>
              <div className="project-bar-track">
                <div className="project-bar-fill" style={{ width: '78%' }} />
              </div>
            </div>
            <div className="project-bar-row">
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>RACK-B · MATERIAL KG</span>
                <span>54% REM</span>
              </div>
              <div className="project-bar-track">
                <div className="project-bar-fill" style={{ width: '54%' }} />
              </div>
            </div>
          </div>
        )}

        {project.id === 'safety-dashboard' && (
          <div className="project-fy-chart" aria-hidden="true">
            {[
              { fy: 'FY22', h: '48%' },
              { fy: 'FY23', h: '68%' },
              { fy: 'FY24', h: '84%' },
              { fy: 'FY25', h: '94%' },
            ].map((bar) => (
              <div key={bar.fy} className="project-fy-col">
                <div className="project-fy-bar" style={{ height: bar.h }} />
                <span className="project-fy-label">{bar.fy}</span>
              </div>
            ))}
          </div>
        )}

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '12px',
            borderTop:
              project.theme === 'white'
                ? '1px solid rgba(11, 25, 44, 0.08)'
                : '1px solid rgba(255, 255, 255, 0.16)',
          }}
        >
          <span style={{ fontSize: '12px', opacity: 0.78 }}>{project.architecture.metricLabel}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-display)', fontSize: '13px', fontWeight: 800 }}>
            <Server size={14} /> {project.tech.length} Technologies
          </span>
        </div>
      </div>
    </BentoTiltCard>
  )
}

function StickyStackCard({ project, index, total, progress, isDesktop, onInspect }: StackCardProps) {
  const start = index / Math.max(total, 1)
  const targetScale = 1 - (total - 1 - index) * 0.045
  const scale = useTransform(progress, [start, 1], [1, targetScale])
  const rotateX = useTransform(progress, [start, 1], [0, -3])

  return (
    <div
      className="project-stack-slot"
      style={isDesktop ? { top: `calc(88px + ${index * 28}px)`, zIndex: index + 1 } : undefined}
    >
      <motion.div
        style={isDesktop ? { scale, rotateX, transformPerspective: 1200 } : undefined}
        initial={isDesktop ? undefined : { opacity: 0, y: 28, scale: 0.96 }}
        whileInView={isDesktop ? undefined : { opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <ProjectCardBody project={project} index={index} onInspect={onInspect} />
      </motion.div>
    </div>
  )
}

export default function Projects() {
  const isDesktop = useIsDesktop()
  const [filter, setFilter] = useState<ProjectFilter>('All')
  const [viewMode, setViewMode] = useState<'stack' | 'grid'>('stack')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const stackRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  })

  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedProject])

  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="section projects-section">
      <div className="section__container">
        <SectionHeading
          kicker="04 · Featured Work"
          title="Production projects engineered end-to-end."
          subtitle="Scroll down through the interactive 3D project stack, or inspect any system's architecture."
        />

        <div className="projects-controls">
          <div className="skills-tabs" style={{ margin: 0 }} role="tablist" aria-label="Filter projects">
            {projectFilters.map((tab) => {
              const isActive = filter === tab
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`skills-tab ${isActive ? 'skills-tab--active' : ''}`}
                  onClick={() => setFilter(tab)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="skills-tab__indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {tab}
                </button>
              )
            })}
          </div>

          <div className="projects-mode-switch" role="group" aria-label="Project layout mode">
            <button
              type="button"
              className={`projects-mode-btn ${viewMode === 'stack' ? 'projects-mode-btn--active' : ''}`}
              onClick={() => setViewMode('stack')}
            >
              <Layers size={14} /> 3D Scroll Stack
            </button>
            <button
              type="button"
              className={`projects-mode-btn ${viewMode === 'grid' ? 'projects-mode-btn--active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              <LayoutGrid size={14} /> Grid View
            </button>
          </div>
        </div>

        {/* Unique Scroll Transition #6: Sticky 3D Stacked Bento Deck */}
        <div ref={stackRef}>
          {viewMode === 'stack' ? (
            <div className="projects-stack">
              {filtered.map((project, idx) => (
                <StickyStackCard
                  key={project.id}
                  project={project}
                  index={idx}
                  total={filtered.length}
                  progress={scrollYProgress}
                  isDesktop={isDesktop}
                  onInspect={setSelectedProject}
                />
              ))}
            </div>
          ) : (
            <div className="projects-grid">
              {filtered.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                >
                  <ProjectCardBody project={project} index={idx} onInspect={setSelectedProject} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={{ opacity: 0, y: 30, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', marginBottom: '18px' }}>
                <div>
                  <span className="bento-chip bento-chip--soft" style={{ marginBottom: '10px' }}>
                    {selectedProject.category}
                  </span>
                  <h3
                    id="modal-project-title"
                    style={{ fontFamily: 'var(--font-display)', fontSize: '26px', fontWeight: 800, letterSpacing: '-0.025em' }}
                  >
                    {selectedProject.name}
                  </h3>
                  <p style={{ color: 'var(--ink-muted)', fontSize: '14px', fontWeight: 600 }}>
                    {selectedProject.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    background: 'var(--canvas-soft)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              <p style={{ color: 'var(--ink-secondary)', fontSize: '15px', lineHeight: 1.75, marginBottom: '22px' }}>
                {selectedProject.description}
              </p>

              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '14px', fontWeight: 800, marginBottom: '12px' }}>
                Key Engineering Highlights
              </h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
                {selectedProject.highlights.map((h) => (
                  <li key={h} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '14px', color: 'var(--ink-secondary)' }}>
                    <CheckCircle2 size={17} style={{ color: 'var(--bento-emerald)', flexShrink: 0, marginTop: '3px' }} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '14px', fontWeight: 800, marginBottom: '12px' }}>
                Complete Tech Stack ({selectedProject.tech.length})
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {selectedProject.tech.map((t) => (
                  <span key={t} className="bento-chip bento-chip--soft">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
