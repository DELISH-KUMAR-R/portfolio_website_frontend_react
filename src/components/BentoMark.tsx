import { useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'
import type { BentoTheme } from '../data/portfolio'

interface BentoTiltCardProps {
  children: ReactNode
  theme?: BentoTheme
  className?: string
  maxTilt?: number
  onClick?: () => void
}

export function BentoTiltCard({
  children,
  theme = 'white',
  className = '',
  maxTilt = 6,
  onClick,
}: BentoTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)

  const rotateXRaw = useMotionValue(0)
  const rotateYRaw = useMotionValue(0)
  const glareX = useMotionValue(50)
  const glareY = useMotionValue(50)

  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 22 })
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 22 })

  const glareBg = useMotionTemplate`radial-gradient(280px circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.22), transparent 65%)`

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    rotateXRaw.set((0.5 - py) * maxTilt * 2)
    rotateYRaw.set((px - 0.5) * maxTilt * 2)
    glareX.set(px * 100)
    glareY.set(py * 100)
  }

  const handleMouseLeave = () => {
    setHovered(false)
    rotateXRaw.set(0)
    rotateYRaw.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      className={`bento-card bento-card--${theme} ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: glareBg,
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.25s ease',
        }}
      />
      {children}
    </motion.div>
  )
}
