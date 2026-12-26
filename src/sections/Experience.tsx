import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Briefcase, GraduationCap, History, Rocket } from 'lucide-react'
import { type ExperienceItem, experiences } from '../data/portfolio'

function getExperienceIcon(type: ExperienceItem['type']) {
  if (type === 'venture') {
    return Rocket
  }
  if (type === 'education') {
    return GraduationCap
  }
  return Briefcase
}

export function Experience() {
  const timelineRef = useRef<HTMLDivElement | null>(null)

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 68%'],
  })

  const laserScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })

  return (
    <section
      id="experience"
      className="relative w-full scroll-mt-24 overflow-hidden px-6 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-1/3 -z-10 hidden h-[24rem] w-[28rem] rounded-full bg-blue-600/15 blur-3xl md:block"
      />

      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-950/90 px-3.5 py-1 text-xs font-medium text-sky-400 md:bg-zinc-900/75 md:backdrop-blur-md">
            <History className="h-3.5 w-3.5" />
            <span>Trayectoria</span>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text pb-2 text-3xl font-bold leading-[1.15] tracking-tight text-transparent sm:text-4xl lg:text-5xl">
                Experiencia & Formación
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                Formación en Ingeniería en Informática y experiencia práctica en análisis de datos UX y desarrollo de software.
              </p>
            </div>

            <span className="font-mono text-xs text-zinc-500">
              {String(experiences.length).padStart(2, '0')} hitos
            </span>
          </div>
        </motion.div>

        <div ref={timelineRef} className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3.5 top-2 w-[2px] -translate-x-1/2 bg-white/10 md:left-[210px]"
          />

          <motion.div
            aria-hidden="true"
            style={{ scaleY: laserScaleY }}
            className="absolute bottom-2 left-3.5 top-2 w-[2px] -translate-x-1/2 origin-top bg-gradient-to-b from-sky-400 via-blue-500 to-rose-500 shadow-[0_0_16px_rgba(225,29,72,0.55)] md:left-[210px]"
          />

          <div className="space-y-8 md:space-y-10">
            {experiences.map((item, index) => {
              const Icon = getExperienceIcon(item.type)

              return (
                <div
                  key={item.id}
                  className="relative grid grid-cols-1 gap-4 pl-10 md:grid-cols-[210px_1fr] md:gap-10 md:pl-0"
                >
                  <motion.div
                    initial={{ scale: 0.4, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute left-3.5 top-6 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center md:left-[210px]"
                  >
                    {item.current && (
                      <span className="absolute inline-flex h-7 w-7 animate-ping rounded-full bg-sky-400/35" />
                    )}
                    <span className="relative h-3.5 w-3.5 rounded-full border-2 border-rose-400 bg-[#09090b] shadow-[0_0_14px_rgba(225,29,72,0.75)]" />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="hidden pt-5 pr-8 text-right md:block"
                  >
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-900/80 px-3 py-1 font-mono text-xs font-medium text-sky-300">
                      {item.period}
                    </span>
                  </motion.div>

                  <motion.article
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/90 p-6 shadow-[0_18px_50px_rgba(0,0,0,0.42)] transition-colors duration-300 hover:border-blue-400/40 md:ml-4 md:bg-zinc-950/80 md:backdrop-blur-md"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/15 text-sky-400 transition-transform duration-300 group-hover:scale-105">
                          <Icon className="h-5 w-5" />
                        </div>

                        <div>
                          <span className="mb-1.5 inline-block rounded-full border border-white/10 bg-zinc-900/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-300 md:hidden">
                            {item.period}
                          </span>
                          <h3 className="text-lg font-semibold tracking-tight text-zinc-50 transition-colors group-hover:text-sky-300 sm:text-xl">
                            {item.role}
                          </h3>
                          <p className="mt-0.5 text-sm font-medium text-zinc-400">
                            {item.organization}
                          </p>
                        </div>
                      </div>

                      {item.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/15 px-3 py-1 text-[11px] font-semibold text-sky-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                          Actual
                        </span>
                      )}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                      {item.description}
                    </p>

                    {item.details && (
                      <div className="mt-4 space-y-2.5">
                        <div className="rounded-2xl border border-white/5 bg-white/[0.02] px-4 py-3">
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-400">
                            Problemática
                          </span>
                          <p className="mt-1 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                            {item.details.problem}
                          </p>
                        </div>

                        <div className="rounded-2xl border border-white/5 bg-white/[0.02] px-4 py-3">
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-400">
                            Solución
                          </span>
                          <p className="mt-1 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                            {item.details.solution}
                          </p>
                        </div>

                        <div className="rounded-2xl border border-white/5 bg-white/[0.02] px-4 py-3">
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-400">
                            Resultado
                          </span>
                          <p className="mt-1 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                            {item.details.impact}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-white/10 bg-zinc-900/80 px-2.5 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-blue-400/40 hover:text-sky-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
