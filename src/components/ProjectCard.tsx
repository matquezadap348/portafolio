import { type MouseEvent, useEffect, useState } from 'react'
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  BookOpen,
  CalendarCheck2,
  CheckCircle2,
  ExternalLink,
  Gamepad2,
  Layers,
  RotateCw,
  Sparkles,
} from 'lucide-react'
import { type Project, type ProjectIconName } from '../data/portfolio'

interface ProjectCardProps {
  project: Project
  index: number
}

const iconMap: Record<ProjectIconName, typeof Layers> = {
  book: BookOpen,
  layers: Layers,
  calendar: CalendarCheck2,
  sparkles: Sparkles,
  gamepad: Gamepad2,
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  const flipY = useMotionValue(0)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const normX = useMotionValue(0.5)
  const normY = useMotionValue(0.5)
  const spotlightOpacity = useMotionValue(0)

  const smoothNormX = useSpring(normX, { stiffness: 220, damping: 24, mass: 0.4 })
  const smoothNormY = useSpring(normY, { stiffness: 220, damping: 24, mass: 0.4 })

  const tiltX = useTransform(smoothNormY, [0, 1], [6, -6])
  const tiltY = useTransform(smoothNormX, [0, 1], [-6, 6])
  const combinedRotateY = useTransform([flipY, tiltY], ([base, tilt]) => {
    return Number(base) + Number(tilt)
  })

  const spotlightBackground = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(225, 29, 72, 0.14), rgba(0, 102, 255, 0.09) 40%, transparent 72%)`

  useEffect(() => {
    const controls = animate(flipY, isFlipped ? 180 : 0, {
      type: 'spring',
      stiffness: 240,
      damping: 24,
      mass: 0.75,
    })

    return () => {
      controls.stop()
    }
  }, [flipY, isFlipped])

  const handleToggleFlip = () => {
    setIsFlipped((current) => !current)
  }

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(hover: hover)').matches) {
      return
    }
    const rect = event.currentTarget.getBoundingClientRect()
    const localX = event.clientX - rect.left
    const localY = event.clientY - rect.top
    mouseX.set(localX)
    mouseY.set(localY)
    normX.set(localX / rect.width)
    normY.set(localY / rect.height)
    spotlightOpacity.set(1)
  }

  const handleMouseLeave = () => {
    normX.set(0.5)
    normY.set(0.5)
    spotlightOpacity.set(0)
  }

  const Icon = iconMap[project.icon]
  const visibleStack = project.stack.slice(0, 4)
  const remainingCount = Math.max(0, project.stack.length - 4)

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.55,
        delay: (index % 2) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full"
    >
      <div
        role="button"
        tabIndex={0}
        aria-label={
          isFlipped
            ? `Volver al frente de ${project.title}`
            : `Ver detalles técnicos de ${project.title}`
        }
        onClick={handleToggleFlip}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            handleToggleFlip()
          }
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          perspective: 1200,
          WebkitPerspective: 1200,
          WebkitTapHighlightColor: 'transparent',
        }}
        className="group h-full min-h-[520px] w-full cursor-pointer select-none touch-manipulation focus-visible:outline-none"
      >
        <motion.div
          animate={{ y: [0, -7, 0] }}
          transition={{
            duration: 4.5 + index * 0.6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ perspective: 1200, WebkitPerspective: 1200 }}
          className="relative h-full min-h-[520px] w-full will-change-transform"
        >
          <motion.div
            style={{
              rotateX: tiltX,
              rotateY: combinedRotateY,
              transformStyle: 'preserve-3d',
              WebkitTransformStyle: 'preserve-3d',
            }}
            className="relative h-full min-h-[520px] w-full will-change-transform"
          >
            <div
              style={{
                transform: 'rotateY(0deg) translateZ(1px)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
              className="relative flex h-full min-h-[520px] w-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/90 text-left shadow-[0_18px_50px_rgba(0,0,0,0.45)] transition-colors duration-300 group-hover:border-rose-500/45"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-rose-500 via-blue-500 to-sky-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <motion.div
                aria-hidden="true"
                style={{
                  background: spotlightBackground,
                  opacity: spotlightOpacity,
                }}
                className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
              />

              <div
                className={`relative flex h-44 w-full shrink-0 items-center justify-between overflow-hidden border-b border-white/10 bg-gradient-to-br ${project.accent} p-6`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(250,250,250,0.22)_1px,transparent_1px)] [background-size:18px_18px]"
                />

                <div className="relative z-10 flex flex-col gap-2">
                  <span className="inline-flex w-fit items-center rounded-full border border-white/15 bg-zinc-950/75 px-3 py-1 text-[11px] font-medium tracking-wide text-zinc-200">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-zinc-300/80">{project.year}</span>
                </div>

                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-zinc-950/80 text-sky-400 shadow-lg transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-105">
                  <Icon className="h-8 w-8 stroke-[1.75]" />
                </div>
              </div>

              <div className="relative z-20 flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-zinc-50 transition-colors group-hover:text-sky-300">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{project.summary}</p>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {visibleStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-zinc-900/80 px-2.5 py-1 text-xs font-medium text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {remainingCount > 0 && (
                      <span className="rounded-lg border border-blue-400/30 bg-blue-500/15 px-2.5 py-1 text-xs font-semibold text-sky-300">
                        +{remainingCount}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-3.5 text-xs">
                    <span
                      className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-medium ${
                        project.scope === 'Proyecto de Título'
                          ? 'text-rose-400'
                          : project.scope === 'En Producción'
                            ? 'text-sky-400'
                            : 'text-zinc-400'
                      }`}
                    >
                      {project.scope === 'En Producción' && (
                        <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                      )}
                      {project.scope}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400 transition-colors duration-300 group-hover:text-sky-300">
                      <RotateCw className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-180" />
                      <span>Click para ver detalles</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                transform: 'rotateY(180deg) translateZ(1px)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
              className="absolute inset-0 flex h-full min-h-[520px] w-full flex-col justify-between overflow-hidden rounded-3xl border border-rose-500/35 bg-zinc-950/95 p-5 text-left shadow-[0_18px_50px_rgba(0,0,0,0.55)] sm:p-6"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-rose-500 via-blue-500 to-sky-400"
              />

              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/15 text-sky-400">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold tracking-tight text-zinc-50">
                      {project.title}
                    </h3>
                    <p className="font-mono text-[11px] text-zinc-400">
                      {project.category} · {project.year} · {project.scope}
                    </p>
                  </div>
                </div>
              </div>

              <div className="my-3 flex flex-1 flex-col justify-center gap-3.5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-400">
                    Arquitectura y Contexto
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                    {project.description}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-400">
                    Logros Clave
                  </p>
                  <ul className="mt-1.5 space-y-2">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-xs leading-snug text-zinc-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    className={`inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-blue-500/15 px-3.5 py-1.5 text-xs font-semibold text-sky-300 transition-colors hover:border-sky-400/60 hover:bg-blue-500/25 hover:text-white ${
                      isFlipped ? 'pointer-events-auto' : 'pointer-events-none'
                    }`}
                  >
                    <span>Ver en Vivo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-zinc-500">
                    {project.stack.slice(0, 3).join(' · ')}
                  </span>
                )}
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
