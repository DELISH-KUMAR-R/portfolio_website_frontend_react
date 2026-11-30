import { useRef } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'
import { marqueeItemsBottom, marqueeItemsTop } from '../data/portfolio'

interface RibbonProps {
  items: string[]
  baseVelocity: number
  variant: 'light' | 'dark'
}

function VelocityRibbon({ items, baseVelocity, variant }: RibbonProps) {
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 45, stiffness: 360 })
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4.5], { clamp: false })
  const skewX = useTransform(smoothVelocity, [-1400, 0, 1400], [-4, 0, 4])

  const directionRef = useRef(1)

  useAnimationFrame((_t, delta) => {
    let moveBy = directionRef.current * baseVelocity * (delta / 1000)

    const vf = velocityFactor.get()
    if (vf < 0) directionRef.current = -1
    else if (vf > 0) directionRef.current = 1

    moveBy += directionRef.current * moveBy * Math.min(Math.abs(vf), 4)

    const next = baseX.get() + moveBy
    // Seamless wrap around -50%
    if (next <= -50) {
      baseX.set(next + 50)
    } else if (next > 0) {
      baseX.set(next - 50)
    } else {
      baseX.set(next)
    }
  })

  const xPercent = useTransform(baseX, (v) => `${v}%`)
  const repeated = [...items, ...items, ...items, ...items]

  return (
    <motion.div className="marquee-row" style={{ x: xPercent, skewX }}>
      <div className="marquee-row__track">
        {repeated.map((item, idx) => (
          <span key={`${item}-${idx}`} className={`marquee-pill marquee-pill--${variant}`}>
            <span className="marquee-pill__dot" />
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Marquee() {
  return (
    <div className="marquee-band" aria-hidden="true">
      <div className="marquee-band__rows">
        <VelocityRibbon items={marqueeItemsTop} baseVelocity={-2.8} variant="light" />
        <VelocityRibbon items={marqueeItemsBottom} baseVelocity={2.4} variant="dark" />
      </div>
    </div>
  )
}
