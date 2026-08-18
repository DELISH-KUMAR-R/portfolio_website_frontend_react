import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1]

const variantMap: Record<string, Variants> = {
  up: {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 },
  },
  down: {
    hidden: { opacity: 0, y: -40 },
    visible: { opacity: 1, y: 0 },
  },
  left: {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0 },
  },
  right: {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.85 },
    visible: { opacity: 1, scale: 1 },
  },
  blur: {
    hidden: { opacity: 0, filter: 'blur(12px)', y: 30 },
    visible: { opacity: 1, filter: 'blur(0px)', y: 0 },
  },
  rotate: {
    hidden: { opacity: 0, rotate: -4, y: 40 },
    visible: { opacity: 1, rotate: 0, y: 0 },
  },
}

type AnimationType = keyof typeof variantMap

interface FadeInProps {
  children: ReactNode
  className?: string
  delay?: number
  type?: AnimationType
  duration?: number
}

export default function FadeIn({ children, className, delay = 0, type = 'up', duration = 0.9 }: FadeInProps) {
  return (
    <motion.div
      className={className}
      variants={variantMap[type]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration, delay, ease }}
    >
      {children}
    </motion.div>
  )
}
