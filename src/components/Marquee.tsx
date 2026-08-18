import { motion } from 'framer-motion'
import { marqueeItems } from '../data/portfolio'

export default function Marquee() {
  const items = [...marqueeItems, ...marqueeItems]

  return (
    <motion.div
      className="marquee"
      aria-hidden="true"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="marquee__track">
        {items.map((item, i) => (
          <span key={`${item}-${i}`} className="marquee__item">
            {item}
            <span className="marquee__dot">●</span>
          </span>
        ))}
      </div>
    </motion.div>
  )
}
