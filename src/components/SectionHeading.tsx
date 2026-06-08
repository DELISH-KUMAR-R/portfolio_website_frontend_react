import FadeIn from './FadeIn'

interface SectionHeadingProps {
  title: string
  subtitle?: string
  light?: boolean
  align?: 'left' | 'center'
}

export default function SectionHeading({ title, subtitle, light = false, align = 'center' }: SectionHeadingProps) {
  return (
    <FadeIn className={`section-heading section-heading--${align} ${light ? 'section-heading--light' : ''}`}>
      <h2 className="section-heading__title">{title}</h2>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </FadeIn>
  )
}
