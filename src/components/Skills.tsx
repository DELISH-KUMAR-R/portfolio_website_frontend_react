import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { Code2, Cpu, Database, Layout, Server, Sparkles, Wrench, Workflow } from 'lucide-react'
import { skills, type SkillGroup } from '../data/portfolio'
import { useIsDesktop } from '../hooks/useMediaQuery'
import { BentoTiltCard } from './BentoMark'
import SectionHeading from './SectionHeading'
import { TechLogo } from './TechIcons'

const filterTabs = ['All', 'Backend & Data', 'Frontend & UI', 'DevOps & AI', 'Core & Tools'] as const
type FilterTab = (typeof filterTabs)[number]

const spinningLogos = new Set(['React.js', 'Kubernetes', 'Redux Toolkit'])

const architectureFlowNodes: Array<{
  title: string
  subtitle: string
  filter: FilterTab
  logos: string[]
}> = [
  {
    title: 'Client Interface',
    subtitle: 'UI · State · HTTP',
    filter: 'Frontend & UI',
    logos: ['React.js', 'TypeScript', 'Redux Toolkit'],
  },
  {
    title: 'API & Messaging',
    subtitle: 'REST · JWT · Kafka',
    filter: 'Backend & Data',
    logos: ['Spring Boot', 'Spring Security', 'Apache Kafka'],
  },
  {
    title: 'Data & Containers',
    subtitle: 'SQL · NoSQL · K8s',
    filter: 'DevOps & AI',
    logos: ['MySQL', 'MongoDB', 'Docker'],
  },
  {
    title: 'AI & Delivery',
    subtitle: 'LLM · CI/CD · Tools',
    filter: 'Core & Tools',
    logos: ['Generative AI (Gen AI)', 'OpenAI API (LLM)', 'Postman'],
  },
]

function getCategoryIcon(category: string) {
  switch (category) {
    case 'Programming Languages':
      return <Code2 size={20} />
    case 'Backend':
      return <Server size={20} />
    case 'Frontend':
      return <Layout size={20} />
    case 'Databases':
      return <Database size={20} />
    case 'DevOps & Build Tools':
      return <Cpu size={20} />
    case 'Tools':
      return <Wrench size={20} />
    case 'Software Engineering':
      return <Workflow size={20} />
    default:
      return <Sparkles size={20} />
  }
}

function getGridSpanClass(category: string, activeTab: FilterTab, totalFiltered: number): string {
  if (activeTab !== 'All') {
    if (totalFiltered === 1) return 'skill-slot--span-12'
    if (totalFiltered === 2) return 'skill-slot--span-6'
    return 'skill-slot--span-4'
  }

  switch (category) {
    case 'Programming Languages':
      return 'skill-slot--span-4'
    case 'Backend':
      return 'skill-slot--span-8'
    case 'Frontend':
      return 'skill-slot--span-7'
    case 'Databases':
      return 'skill-slot--span-5'
    default:
      return 'skill-slot--span-6'
  }
}

export default function Skills() {
  const isDesktop = useIsDesktop()
  const [activeTab, setActiveTab] = useState<FilterTab>('All')
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Counter-parallax depth on desktop when viewing the full mosaic
  const evenRowY = useTransform(scrollYProgress, [0, 1], [14, -14])
  const oddRowY = useTransform(scrollYProgress, [0, 1], [-10, 10])

  const filtered: SkillGroup[] =
    activeTab === 'All' ? skills : skills.filter((group) => group.filterGroup === activeTab)

  const totalTechCount = skills.reduce((sum, group) => sum + group.items.length, 0)

  return (
    <section id="skills" className="section skills-section" ref={sectionRef}>
      <div className="section__container">
        <SectionHeading
          kicker="02 · Technical Arsenal"
          title="Core technical stack & engineering tools."
          subtitle="Interactive stack architecture across Java, Spring Boot, React, TypeScript, Cloud DevOps, and Generative AI."
        />

        {/* Animated Full-Stack Architecture Graphic */}
        <motion.div
          className="skills-flow-panel"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '8px',
              marginBottom: '16px',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                fontWeight: 700,
                color: 'var(--bento-cobalt)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              End-to-End Stack Flow · Click a layer to filter
            </span>
            <span className="bento-chip bento-chip--soft" style={{ fontSize: '11px' }}>
              {totalTechCount} Technologies
            </span>
          </div>

          <div style={{ position: 'relative' }}>
            {isDesktop && (
              <svg
                aria-hidden="true"
                viewBox="0 0 1000 20"
                preserveAspectRatio="none"
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '8%',
                  width: '84%',
                  height: '20px',
                  transform: 'translateY(-50%)',
                  zIndex: 1,
                  pointerEvents: 'none',
                }}
              >
                <line
                  x1="0"
                  y1="10"
                  x2="1000"
                  y2="10"
                  stroke="rgba(29, 99, 220, 0.2)"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
                <motion.line
                  x1="0"
                  y1="10"
                  x2="1000"
                  y2="10"
                  stroke="#1D63DC"
                  strokeWidth="2.5"
                  strokeDasharray="18 28"
                  animate={{ strokeDashoffset: [0, -92] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
                />
              </svg>
            )}

            <div className="skills-flow-grid">
            {architectureFlowNodes.map((node, ni) => {
              const isHighlighted = activeTab === node.filter
              return (
                <motion.button
                  key={node.title}
                  type="button"
                  className={`skills-flow-node ${isHighlighted ? 'skills-flow-node--active' : ''}`}
                  onClick={() => setActiveTab(isHighlighted ? 'All' : node.filter)}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: ni * 0.07 }}
                >
                  <div className="skills-flow-node__logos">
                    {node.logos.map((logoName) => (
                      <span key={logoName} className="skills-flow-node__badge" title={logoName}>
                        <TechLogo name={logoName} size={18} />
                      </span>
                    ))}
                  </div>
                  <div>
                    <div className="skills-flow-node__label">{node.title}</div>
                    <div className="skills-flow-node__sub">{node.subtitle}</div>
                  </div>
                </motion.button>
              )
            })}
            </div>
          </div>
        </motion.div>

        {/* Shared-Layout Interactive Filter Bar */}
        <div className="skills-tabs" role="tablist" aria-label="Skill category filters">
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`skills-tab ${isActive ? 'skills-tab--active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-tab-pill"
                    className="skills-tab__indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {tab}
              </button>
            )
          })}
        </div>

        {/* Unique Scroll Transition #4: 3D Hinge Unfold + Staggered Logo Tile Cascade */}
        <motion.div layout className="skills-mosaic-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((group, idx) => {
              const spanClass = getGridSpanClass(group.category, activeTab, filtered.length)
              return (
                <motion.div
                  key={group.category}
                  layout
                  className={`skill-slot ${spanClass}`}
                  style={{ y: isDesktop && activeTab === 'All' ? (idx % 2 === 0 ? evenRowY : oddRowY) : 0 }}
                  initial={{ opacity: 0, rotateX: 24, y: 30, scale: 0.96 }}
                  whileInView={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.6,
                    delay: (idx % 4) * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <BentoTiltCard theme={group.theme} className="skill-bento-card" maxTilt={4.5}>
                    <div>
                      <div className="skill-bento-card__top" style={{ marginBottom: '12px' }}>
                        <div className="skill-bento-card__icon">{getCategoryIcon(group.category)}</div>
                        <span className="skill-bento-card__count">
                          {String(group.items.length).padStart(2, '0')} TECHS
                        </span>
                      </div>
                      <h3 className="skill-bento-card__title">{group.category}</h3>
                    </div>

                    <div className="tech-badge-grid">
                      {group.items.map((item, ti) => {
                        const shouldSpin = spinningLogos.has(item)
                        return (
                          <motion.div
                            key={item}
                            className="tech-badge"
                            initial={{ opacity: 0, y: 12, scale: 0.92 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, amount: 0.1 }}
                            whileHover={{ y: -3, scale: 1.03 }}
                            transition={{
                              duration: 0.4,
                              delay: Math.min(ti * 0.04, 0.28),
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          >
                            <span className="tech-badge__logo">
                              {shouldSpin ? (
                                <motion.span
                                  style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                                  animate={{ rotate: 360 }}
                                  transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                                >
                                  <TechLogo name={item} size={20} />
                                </motion.span>
                              ) : (
                                <TechLogo name={item} size={20} />
                              )}
                            </span>
                            <span className="tech-badge__name">{item}</span>
                          </motion.div>
                        )
                      })}
                    </div>
                  </BentoTiltCard>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
