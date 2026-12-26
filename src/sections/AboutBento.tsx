import { type MouseEvent, type ReactNode, useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionTemplate, useMotionValue } from 'framer-motion'
import {
  ArrowUpRight,
  Clock,
  Code2,
  Cpu,
  Gauge,
  Globe,
  Layers,
  Moon,
  Sparkles,
  Sun,
  Terminal,
  User,
  Zap,
} from 'lucide-react'
import { MagneticButton } from '../components/MagneticButton'

interface BentoCardProps {
  children: ReactNode
  className?: string
  delay?: number
}

function BentoCard({ children, className = '', delay = 0 }: BentoCardProps) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const spotlightOpacity = useMotionValue(0)

  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(0, 102, 255, 0.16), transparent 72%)`

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set(event.clientX - rect.left)
    mouseY.set(event.clientY - rect.top)
    spotlightOpacity.set(1)
  }

  const handleMouseLeave = () => {
    spotlightOpacity.set(0)
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/90 p-6 shadow-[0_18px_50px_rgba(0,0,0,0.42)] transition-colors duration-300 hover:border-blue-400/40 md:bg-zinc-950/80 md:backdrop-blur-md ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight, opacity: spotlightOpacity }}
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
      />
      <div className="relative z-20 flex h-full flex-col justify-between">{children}</div>
    </motion.div>
  )
}

function ChileClockCard() {
  const getSantiagoTime = () => {
    const now = new Date()
    const timeString = new Intl.DateTimeFormat('es-CL', {
      timeZone: 'America/Santiago',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(now)

    const hourValue = Number(
      new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Santiago',
        hour: 'numeric',
        hour12: false,
      }).format(now),
    )

    return {
      timeString,
      isDay: hourValue >= 7 && hourValue < 20,
    }
  }

  const [clock, setClock] = useState(getSantiagoTime)

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setClock(getSantiagoTime())
    }, 1000)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [])

  return (
    <BentoCard className="md:col-span-2" delay={0.06}>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-zinc-400">
          <Clock className="h-3.5 w-3.5 text-sky-400" />
          Hora Local
        </span>
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/15 text-sky-400">
          {clock.isDay ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </span>
      </div>

      <div className="my-6">
        <p className="font-mono text-3xl font-semibold tracking-tight text-zinc-50 tabular-nums sm:text-4xl">
          {clock.timeString}
        </p>
        <p className="mt-1.5 font-mono text-xs text-zinc-400">Santiago, Chile (CLT)</p>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-4">
        <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
          <Globe className="h-3.5 w-3.5 text-sky-400" />
          Remoto & Híbrido
        </span>
        <span className="font-mono text-[11px] text-sky-400">
          {clock.isDay ? 'DAY' : 'NIGHT'}
        </span>
      </div>
    </BentoCard>
  )
}

function MetricsCard() {
  const ref = useRef<HTMLDivElement | null>(null)
  const isInView = useInView(ref, { once: true, amount: 'some' })
  const [certCount, setCertCount] = useState(0)

  useEffect(() => {
    if (!isInView) {
      return
    }

    const duration = 900
    const startTime = performance.now()
    let frameId = 0

    const tick = (now: number) => {
      const ratio = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - ratio, 3)
      setCertCount(Math.round(eased * 8))

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick)
      }
    }

    frameId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frameId)
    }
  }, [isInView])

  return (
    <BentoCard className="md:col-span-2" delay={0.1}>
      <div ref={ref} className="flex h-full flex-col justify-between gap-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-zinc-400">
          <Gauge className="h-3.5 w-3.5 text-sky-400" />
          Indicadores
        </span>

        <div className="space-y-3">
          <div className="flex items-baseline justify-between rounded-2xl border border-white/10 bg-zinc-900/60 px-4 py-3">
            <span className="font-mono text-2xl font-bold text-sky-400 tabular-nums">
              {certCount}
            </span>
            <span className="text-right text-xs font-medium text-zinc-300">
              Certificaciones Duoc UC
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="flex items-baseline justify-between rounded-2xl border border-white/10 bg-zinc-900/60 px-4 py-3"
          >
            <span className="font-mono text-2xl font-bold text-zinc-50">B2</span>
            <span className="text-right text-xs font-medium text-zinc-300">
              Inglés Certificado
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="flex items-baseline justify-between rounded-2xl border border-white/10 bg-zinc-900/60 px-4 py-3"
          >
            <span className="font-mono text-lg font-bold text-sky-300">Full-Stack</span>
            <span className="text-right text-xs font-medium text-zinc-300">
              Web, APIs & Datos
            </span>
          </motion.div>
        </div>
      </div>
    </BentoCard>
  )
}

const pillars = [
  { label: 'Automatización', icon: Zap },
  { label: 'Arquitectura Limpia', icon: Layers },
  { label: 'Rendimiento', icon: Gauge },
  { label: 'Resolución de Problemas', icon: Sparkles },
]

const currentFocus = [
  { label: 'Backend escalable', detail: 'FastAPI / Laravel' },
  { label: 'Interfaces tipadas', detail: 'React + TypeScript' },
  { label: 'Automatización & Datos', detail: 'Python, Apps Script & SQL' },
]

interface AboutBentoProps {
  onNavigate?: (href: string) => void
}

export function AboutBento({ onNavigate }: AboutBentoProps) {
  const handleContactClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()

    if (onNavigate) {
      onNavigate('#contact')
      return
    }

    const target = document.querySelector('#contact')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="about"
      className="relative w-full scroll-mt-24 overflow-hidden px-6 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/3 top-1/4 -z-10 hidden h-[24rem] w-[30rem] rounded-full bg-blue-600/15 blur-3xl md:block"
      />

      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-950/90 px-3.5 py-1 text-xs font-medium text-sky-400 md:bg-zinc-900/75 md:backdrop-blur-md">
            <User className="h-3.5 w-3.5" />
            <span>Perfil</span>
          </div>

          <h2 className="mt-4 bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text pb-2 text-3xl font-bold leading-[1.15] tracking-tight text-transparent sm:text-4xl lg:text-5xl">
            Sobre mí
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Enfoque técnico, disponibilidad horaria, métricas clave y colaboración directa.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          <BentoCard className="md:col-span-4" delay={0}>
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-sky-400">
                  <Code2 className="h-3.5 w-3.5" />
                  Bio & Filosofía
                </span>
                <span className="font-mono text-xs text-zinc-500">Duoc UC · Titulado</span>
              </div>

              <h3 className="mt-4 text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
                Ingeniero en Informática enfocado en resolver problemas reales con software sólido.
              </h3>

              <div className="mt-3 space-y-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                <p>
                  Soy Matías Quezada, titulado de Ingeniería en Informática en Duoc UC. Me motiva
                  detectar cuellos de botella, automatizar procesos repetitivos y transformar
                  problemas complejos en herramientas claras, rápidas y fáciles de usar.
                </p>
                <p>
                  Disfruto trabajar de extremo a extremo: desde diseñar bases de datos y APIs
                  escalables en el backend, hasta pulir interfaces limpias que se sientan fluidas y
                  resuelvan una necesidad concreta sin fricción.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
              {pillars.map((pillar) => {
                const Icon = pillar.icon
                return (
                  <span
                    key={pillar.label}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/80 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-blue-400/45 hover:text-sky-200"
                  >
                    <Icon className="h-3.5 w-3.5 text-sky-400" />
                    {pillar.label}
                  </span>
                )
              })}
            </div>
          </BentoCard>

          <ChileClockCard />

          <MetricsCard />

          <BentoCard className="md:col-span-2" delay={0.14}>
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-zinc-400">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-500" />
                  </span>
                  Enfoque Actual
                </span>
                <Cpu className="h-4 w-4 text-sky-400/85" />
              </div>

              <p className="mt-3 text-sm font-medium text-zinc-200">
                Construyendo y perfeccionando en:
              </p>

              <ul className="mt-4 space-y-2.5">
                {currentFocus.map((item) => (
                  <li
                    key={item.detail}
                    className="rounded-2xl border border-white/10 bg-zinc-900/60 px-3.5 py-2.5"
                  >
                    <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-zinc-500">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-sky-300 sm:text-sm">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </BentoCard>

          <BentoCard className="md:col-span-2" delay={0.18}>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-zinc-400">
                <Terminal className="h-3.5 w-3.5 text-sky-400" />
                Colaboración
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/15 text-sky-400">
                <Sparkles className="h-4 w-4" />
              </span>
            </div>

            <div className="my-6">
              <h3 className="text-lg font-semibold leading-snug tracking-tight text-zinc-50">
                ¿Tienes un proyecto o vacante en mente?
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                Abierto a equipos de ingeniería, desarrollo full-stack y desafíos técnicos.
              </p>
            </div>

            <div className="flex justify-center">
              <MagneticButton className="w-full">
                <a
                  href="#contact"
                  onClick={handleContactClick}
                  className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-500 px-5 py-2.5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(0,102,255,0.38)] transition-all hover:bg-blue-400 sm:text-sm"
                >
                  <span>Conversemos</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </a>
              </MagneticButton>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  )
}
