import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { Code2, Cpu, Database, Layout, Server, Sparkles, Wrench, Workflow } from 'lucide-react'
import { skills, type SkillGroup } from '../data/portfolio'
import { useIsDesktop } from '../hooks/useMediaQuery'
import { BentoTiltCard } from './BentoMark'
import SectionHeading from './SectionHeading'

const filterTabs = ['All', 'Backend & Data', 'Frontend & UI', 'DevOps & AI', 'Core & Tools'] as const
type FilterTab = (typeof filterTabs)[number]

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

export default function Skills() {
  const isDesktop = useIsDesktop()
  const [activeTab, setActiveTab] = useState<FilterTab>('All')
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Counter-parallax columns on scroll
  const evenColY = useTransform(scrollYProgress, [0, 1], [18, -18])
  const oddColY = useTransform(scrollYProgress, [0, 1], [-14, 14])

  const filtered: SkillGroup[] =
    activeTab === 'All' ? skills : skills.filter((group) => group.filterGroup === activeTab)

  return (
    <section id="skills" className="section skills-section" ref={sectionRef}>
      <div className="section__container">
        <SectionHeading
          kicker="02 · Technical Arsenal"
          title="Core technical stack & engineering tools."
          subtitle="Complete stack across Java, Spring Boot, React, TypeScript, Cloud DevOps, and Generative AI."
        />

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

        {/* Unique Scroll Transition #4: 3D Hinge Unfold + Counter-Parallax Bento Matrix */}
        <motion.div layout className="skills-bento-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((group, idx) => (
              <motion.div
                key={group.category}
                layout
                style={{ y: isDesktop && activeTab === 'All' ? (idx % 2 === 0 ? evenColY : oddColY) : 0 }}
                initial={{ opacity: 0, rotateX: 28, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.65,
                  delay: (idx % 4) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <BentoTiltCard theme={group.theme} className="skill-bento-card" maxTilt={6}>
                  <div>
                    <div className="skill-bento-card__top" style={{ marginBottom: '16px' }}>
                      <div className="skill-bento-card__icon">{getCategoryIcon(group.category)}</div>
                      <span className="skill-bento-card__count">
                        {String(group.items.length).padStart(2, '0')} ITEMS
                      </span>
                    </div>

                    <h3 className="skill-bento-card__title">{group.category}</h3>
                  </div>

                  <div className="skill-bento-card__pills">
                    {group.items.map((item) => (
                      <span key={item} className="skill-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </BentoTiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
