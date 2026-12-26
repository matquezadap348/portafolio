import { type MouseEvent, useEffect, useRef, useState } from 'react'
import {
  animate,
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Globe,
  Mail,
  MapPin,
  RotateCw,
  Sparkles,
} from 'lucide-react'
import { MagneticButton } from '../components/MagneticButton'
import { profile } from '../data/portfolio'

interface HeroProps {
  onNavigate?: (href: string) => void
}

const focusBlocks = [
  'APIs & Microservicios',
  'Automatización & Datos',
  'Arquitectura Full-Stack',
]

const backHighlights = [
  { value: '8', label: 'Certs Duoc UC' },
  { value: 'B2', label: 'Inglés' },
  { value: 'FS', label: 'Full-Stack' },
]

function MiniBarcode() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 112 22"
      className="h-5 w-24 text-sky-400/75"
      fill="currentColor"
    >
      <rect x="0" y="2" width="2" height="18" rx="0.5" />
      <rect x="5" y="2" width="4" height="18" rx="0.5" />
      <rect x="12" y="2" width="1.5" height="18" rx="0.5" />
      <rect x="17" y="2" width="3" height="18" rx="0.5" />
      <rect x="23" y="2" width="1.5" height="18" rx="0.5" />
      <rect x="28" y="2" width="5" height="18" rx="0.5" />
      <rect x="36" y="2" width="2" height="18" rx="0.5" />
      <rect x="41" y="2" width="3" height="18" rx="0.5" />
      <rect x="47" y="2" width="1.5" height="18" rx="0.5" />
      <rect x="52" y="2" width="4" height="18" rx="0.5" />
      <rect x="59" y="2" width="2" height="18" rx="0.5" />
      <rect x="64" y="2" width="1.5" height="18" rx="0.5" />
      <rect x="69" y="2" width="4.5" height="18" rx="0.5" />
      <rect x="77" y="2" width="2" height="18" rx="0.5" />
      <rect x="82" y="2" width="3" height="18" rx="0.5" />
      <rect x="88" y="2" width="1.5" height="18" rx="0.5" />
      <rect x="93" y="2" width="4" height="18" rx="0.5" />
      <rect x="100" y="2" width="2" height="18" rx="0.5" />
      <rect x="105" y="2" width="3.5" height="18" rx="0.5" />
    </svg>
  )
}

function DeveloperCard() {
  const [rotationY, setRotationY] = useState(0)
  const hasClickedRef = useRef(false)

  const flipY = useMotionValue(0)
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 22, mass: 0.45 })
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 22, mass: 0.45 })

  const tiltX = useTransform(smoothY, [0, 1], [10, -10])
  const tiltY = useTransform(smoothX, [0, 1], [-10, 10])
  const combinedRotateY = useTransform([flipY, tiltY], ([base, tilt]) => {
    return Number(base) + Number(tilt)
  })

  const glareX = useTransform(smoothX, [0, 1], [0, 100])
  const glareY = useTransform(smoothY, [0, 1], [0, 100])
  const glareBackground = useMotionTemplate`radial-gradient(320px circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.13), rgba(0, 102, 255, 0.1) 40%, transparent 72%)`

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      if (!hasClickedRef.current) {
        setRotationY(360)
      }
    }, 500)

    return () => {
      window.clearTimeout(timerId)
    }
  }, [])

  useEffect(() => {
    if (rotationY === 0) {
      return
    }

    const controls = hasClickedRef.current
      ? animate(flipY, rotationY, {
          type: 'spring',
          stiffness: 260,
          damping: 24,
          mass: 0.8,
        })
      : animate(flipY, rotationY, {
          duration: 1.4,
          ease: [0.22, 1, 0.36, 1],
        })

    return () => {
      controls.stop()
    }
  }, [flipY, rotationY])

  const handleToggleFlip = () => {
    hasClickedRef.current = true
    setRotationY((prev) => prev + 180)
  }

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(hover: hover)').matches) {
      return
    }
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    mouseX.set(x)
    mouseY.set(y)
  }

  const handleMouseLeave = () => {
    mouseX.set(0.5)
    mouseY.set(0.5)
  }

  const isFlipped = Math.round(rotationY / 180) % 2 !== 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-md"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 z-0 rounded-[2rem] bg-gradient-to-tr from-rose-600/20 via-blue-600/18 to-sky-500/15 opacity-80 blur-2xl"
      />

      <div
        role="button"
        tabIndex={0}
        aria-label={isFlipped ? 'Volver al frente de la credencial' : 'Girar credencial'}
        onClick={handleToggleFlip}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            handleToggleFlip()
          }
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: 1200, WebkitPerspective: 1200 }}
        className="group relative z-10 w-full cursor-pointer select-none focus-visible:outline-none"
      >
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ perspective: 1200, WebkitPerspective: 1200 }}
          className="relative w-full will-change-transform"
        >
          <motion.div
            style={{
              rotateX: tiltX,
              rotateY: combinedRotateY,
              transformStyle: 'preserve-3d',
              WebkitTransformStyle: 'preserve-3d',
            }}
            className="relative w-full will-change-transform"
          >
            <div
              style={{
                transform: 'rotateY(0deg) translateZ(1px)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/95 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.65)] transition-colors duration-300 group-hover:border-rose-500/40 sm:p-7"
            >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-rose-500 via-blue-500 to-sky-400"
                />
              <motion.div
                aria-hidden="true"
                style={{ background: glareBackground }}
                className="pointer-events-none absolute inset-0 z-10"
              />

              <div className="relative z-20 flex flex-col gap-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-400/35 bg-gradient-to-br from-blue-600/25 via-zinc-900 to-sky-500/20 text-sm font-bold tracking-wider text-sky-300 shadow-inner">
                      {profile.shortName}
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-400">
                        Dev Credential
                      </p>
                      <p className="text-sm font-semibold text-zinc-100">{profile.name}</p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/15 px-2.5 py-1 text-[11px] font-medium text-sky-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    Active
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-sky-400">
                    <Code2 className="h-3.5 w-3.5" />
                    <span>{profile.title}</span>
                  </div>
                  <p className="text-lg font-semibold tracking-tight text-zinc-50">
                    Full-Stack & Sistemas Escalables
                  </p>
                  <div className="flex items-center gap-4 pt-1 text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                      {profile.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Cpu className="h-3.5 w-3.5 text-zinc-500" />
                      Web · Backend · Datos
                    </span>
                  </div>
                </div>

                <div className="space-y-3 rounded-2xl border border-white/10 bg-zinc-900/70 p-4">
                  <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-400">
                    <span>Stack Principal</span>
                    <Sparkles className="h-3.5 w-3.5 text-sky-400/85" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {profile.coreStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-zinc-950/90 px-2.5 py-1 text-xs font-medium text-zinc-200 transition-colors hover:border-blue-400/45 hover:text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                  <span className="font-mono text-[11px] text-zinc-500">ID // MQ-2026-FS</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400 transition-colors duration-300 group-hover:text-sky-300">
                    <RotateCw className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-180" />
                    <span>Click para girar</span>
                  </span>
                </div>
              </div>
            </div>

            <div
              style={{
                transform: 'rotateY(180deg) translateZ(1px)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
              className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border border-rose-500/35 bg-zinc-950/95 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:p-7"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-rose-500 via-blue-500 to-sky-400"
              />

              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-10 items-center justify-center rounded-md border border-blue-400/40 bg-gradient-to-br from-blue-600/30 to-sky-400/20">
                    <span className="h-3 w-5 rounded-[2px] border border-sky-300/60" />
                  </span>
                  <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-sky-400">
                    ACCESS PASS // BACK
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                  <Globe className="h-3.5 w-3.5 text-sky-400" />
                  CLT
                </span>
              </div>

              <div className="space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
                  Enfoque Técnico
                </p>

                <div className="space-y-2">
                  {focusBlocks.map((item) => (
                    <div
                      key={item}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-zinc-900/75 px-3.5 py-2 text-xs font-medium text-zinc-200"
                    >
                      <span>{item}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between rounded-xl border border-blue-400/20 bg-blue-500/10 px-3.5 py-2 text-xs">
                  <span className="text-zinc-400">Disponibilidad</span>
                  <span className="font-mono font-medium text-sky-300">Remoto / Híbrido — CLT</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {backHighlights.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/10 bg-zinc-900/75 px-2.5 py-2 text-center"
                  >
                    <p className="font-mono text-sm font-bold text-sky-400">{metric.value}</p>
                    <p className="mt-0.5 text-[10px] font-medium text-zinc-400">{metric.label}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-3.5">
                <MiniBarcode />
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-sky-300">
                  <RotateCw className="h-3.5 w-3.5" />
                  <span>Click para volver</span>
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export function Hero({ onNavigate }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % profile.roles.length)
    }, 3000)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [])

  const handleActionClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault()

    if (onNavigate) {
      onNavigate(href)
      return
    }

    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center overflow-hidden px-6 pb-20 pt-32 sm:px-8 lg:px-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[28rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial from-blue-600/18 via-sky-500/10 to-transparent blur-3xl"
      />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col items-start lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-zinc-900/80 px-4 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-sm sm:text-sm"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-500" />
            </span>
            <span>{profile.status}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text pb-2 text-5xl font-bold leading-[1.15] tracking-tight text-transparent sm:text-6xl lg:text-7xl"
          >
            {profile.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 flex h-10 items-center overflow-hidden sm:h-12"
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={profile.roles[roleIndex]}
                initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="text-xl font-medium tracking-tight text-sky-400 sm:text-2xl lg:text-3xl"
              >
                {profile.roles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {profile.headlineDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <a
                href="#projects"
                onClick={(event) => handleActionClick(event, '#projects')}
                className="group inline-flex items-center gap-2 rounded-full bg-zinc-50 px-6 py-3 text-sm font-semibold text-zinc-950 shadow-[0_0_24px_rgba(250,250,250,0.16)] transition-all hover:bg-white"
              >
                <span>Ver Proyectos</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="#contact"
                onClick={(event) => handleActionClick(event, '#contact')}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-zinc-900/75 px-6 py-3 text-sm font-semibold text-zinc-100 transition-all hover:border-white/25 hover:bg-zinc-800/80"
              >
                <Mail className="h-4 w-4 text-zinc-400" />
                <span>Contactar</span>
              </a>
            </MagneticButton>
          </motion.div>
        </div>

        <div className="lg:col-span-5">
          <DeveloperCard />
        </div>
      </div>
    </section>
  )
}
