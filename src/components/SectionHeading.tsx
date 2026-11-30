import { motion } from 'framer-motion'

interface SectionHeadingProps {
  kicker: string
  title: string
  subtitle?: string
  align?: 'center' | 'left'
  tone?: 'light' | 'dark'
}

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1]

export default function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'center',
  tone = 'light',
}: SectionHeadingProps) {
  return (
    <motion.div
      className={`section-header ${align === 'left' ? 'section-header--left' : ''} ${
        tone === 'dark' ? 'section-header--dark' : ''
      }`}
      initial={{ opacity: 0, y: 28, clipPath: 'inset(0 0 28% 0)' }}
      whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.75, ease }}
    >
      <span className="section-header__kicker">{kicker}</span>
      <h2 className="section-header__title">{title}</h2>
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
    </motion.div>
  )
}
