import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function CursorGlow() {
  const rawX = useMotionValue(-600)
  const rawY = useMotionValue(-600)
  const opacity = useMotionValue(0)

  const smoothX = useSpring(rawX, { stiffness: 180, damping: 28, mass: 0.35 })
  const smoothY = useSpring(rawY, { stiffness: 180, damping: 28, mass: 0.35 })
  const smoothOpacity = useSpring(opacity, { stiffness: 150, damping: 24 })

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      rawX.set(event.clientX - 260)
      rawY.set(event.clientY - 260)
      opacity.set(1)
    }

    const handleMouseLeave = () => {
      opacity.set(0)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [rawX, rawY, opacity])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden overflow-hidden md:block"
    >
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          opacity: smoothOpacity,
          background:
            'radial-gradient(circle, rgba(0, 102, 255, 0.14) 0%, rgba(56, 189, 248, 0.06) 38%, transparent 70%)',
        }}
        className="h-[520px] w-[520px] rounded-full will-change-transform"
      />
    </div>
  )
}
