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

const marqueeItems = [
  'TypeScript',
  'React',
  'FastAPI',
  'Python',
  'Laravel 11',
  'Django',
  'PostgreSQL',
  'MySQL',
  'Docker',
  'Tailwind CSS',
  'Inertia.js',
  'Playwright',
  'Meilisearch',
  'Supabase',
  'C++',
]

function wrap(min: number, max: number, value: number) {
  const range = max - min
  return ((((value - min) % range) + range) % range) + min
}

function MarqueeTrack() {
  return (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {marqueeItems.map((tech) => (
        <div key={tech} className="flex items-center gap-8">
          <span className="whitespace-nowrap font-mono text-xs font-medium uppercase tracking-[0.22em] text-zinc-400 transition-colors duration-200 hover:text-zinc-100 sm:text-sm">
            {tech}
          </span>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.85)]"
          />
        </div>
      ))}
    </div>
  )
}

export function TechMarquee() {
  const baseX = useMotionValue(0)
  const hoverTarget = useMotionValue(1)
  const directionFactor = useRef(-1)

  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 3.5], {
    clamp: false,
  })
  const smoothHover = useSpring(hoverTarget, {
    stiffness: 140,
    damping: 26,
  })

  const x = useTransform(baseX, (value) => `${wrap(-50, 0, value)}%`)

  useAnimationFrame((_, delta) => {
    const hoverScale = smoothHover.get()
    if (hoverScale <= 0.001) {
      return
    }

    const baseSpeed = 1.6
    const vel = velocityFactor.get()

    if (vel < -0.05) {
      directionFactor.current = 1
    } else if (vel > 0.05) {
      directionFactor.current = -1
    }

    const cappedBoost = Math.min(Math.abs(vel), 5)
    const moveBy =
      directionFactor.current * baseSpeed * (1 + cappedBoost) * (delta / 1000) * hoverScale

    baseX.set(baseX.get() + moveBy)
  })

  return (
    <section
      aria-label="Tecnologías principales"
      onMouseEnter={() => hoverTarget.set(0)}
      onMouseLeave={() => hoverTarget.set(1)}
      className="relative w-full overflow-hidden border-y border-white/10 bg-zinc-950/90 py-5 md:bg-zinc-950/55 md:backdrop-blur-sm"
    >
      <div className="flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <motion.div style={{ x }} className="flex w-max will-change-transform">
          <MarqueeTrack />
          <MarqueeTrack />
        </motion.div>
      </div>
    </section>
  )
}
