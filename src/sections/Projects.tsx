import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FolderGit2 } from 'lucide-react'
import { ProjectCard } from '../components/ProjectCard'
import { projects } from '../data/portfolio'

export function Projects() {
  const sectionRef = useRef<HTMLElement | null>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const progressScaleX = useTransform(scrollYProgress, [0.1, 0.85], [0, 1])
  const ambientY = useTransform(scrollYProgress, [0, 1], [-40, 40])

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full scroll-mt-24 overflow-hidden px-6 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: ambientY }}
        className="pointer-events-none absolute right-0 top-1/4 -z-10 hidden h-[26rem] w-[26rem] rounded-full bg-gradient-to-tr from-rose-600/12 via-blue-600/14 to-transparent blur-3xl md:block"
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
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>Proyectos Destacados</span>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text pb-2 text-3xl font-bold leading-[1.15] tracking-tight text-transparent sm:text-4xl lg:text-5xl">
                Proyectos personales y de título
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                Selección de desarrollos propios y proyecto de título en arquitectura full-stack,
                automatización e IA. Haz clic en cualquier tarjeta para girarla y explorar su
                arquitectura.
              </p>
            </div>

            <span className="font-mono text-xs text-zinc-500">
              {String(projects.length).padStart(2, '0')} proyectos
            </span>
          </div>

          <div className="mt-8 h-px w-full overflow-hidden bg-white/10">
            <motion.div
              style={{ scaleX: progressScaleX }}
              className="h-full w-full origin-left bg-gradient-to-r from-rose-500 via-blue-500 to-sky-400"
            />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
