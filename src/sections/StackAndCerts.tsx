import { type ComponentType, type CSSProperties, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Award,
  CheckCircle2,
  Cpu,
  Database,
  KeyRound,
  Layout,
  Server,
  Terminal,
  Theater,
  Webhook,
} from 'lucide-react'
import {
  SiCplusplus,
  SiDjango,
  SiDocker,
  SiExpo,
  SiFastapi,
  SiGit,
  SiGithub,
  SiGoogleanalytics,
  SiGoogleappsscript,
  SiInertia,
  SiJavascript,
  SiLaravel,
  SiLinux,
  SiMeilisearch,
  SiMysql,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si'
import {
  certificates,
  skillCategories,
  type SkillIconName,
  type SkillItem,
  type TechIconKey,
} from '../data/portfolio'

type ActiveTab = 'stack' | 'certificates'

type TechIconComponent = ComponentType<{
  className?: string
  style?: CSSProperties
}>

const tabs: { id: ActiveTab; label: string }[] = [
  { id: 'stack', label: 'Tech Stack' },
  { id: 'certificates', label: 'Certificaciones' },
]

const skillIconMap: Record<SkillIconName, typeof Server> = {
  server: Server,
  layout: Layout,
  database: Database,
  terminal: Terminal,
}

const techIconMap: Record<TechIconKey, TechIconComponent> = {
  python: SiPython,
  fastapi: SiFastapi,
  django: SiDjango,
  php: SiPhp,
  laravel: SiLaravel,
  rest: Webhook,
  jwt: KeyRound,
  typescript: SiTypescript,
  javascript: SiJavascript,
  react: SiReact,
  expo: SiExpo,
  inertia: SiInertia,
  tailwind: SiTailwindcss,
  postgresql: SiPostgresql,
  mysql: SiMysql,
  supabase: SiSupabase,
  meilisearch: SiMeilisearch,
  playwright: Theater,
  'apps-script': SiGoogleappsscript,
  ga4: SiGoogleanalytics,
  docker: SiDocker,
  git: SiGit,
  github: SiGithub,
  cpp: SiCplusplus,
  linux: SiLinux,
}

function TechMiniCard({ skill }: { skill: SkillItem }) {
  const [hovered, setHovered] = useState(false)
  const [pressed, setPressed] = useState(false)
  const TechIcon = techIconMap[skill.iconKey]
  const isLit = hovered || pressed

  const boxShadow = pressed
    ? `0 1px 0 0 #18181b, 0 2px 4px rgba(0, 0, 0, 0.8), 0 0 18px ${skill.color}55`
    : hovered
      ? `0 5px 0 0 #18181b, 0 8px 18px rgba(0, 0, 0, 0.85), 0 0 16px ${skill.color}40`
      : '0 5px 0 0 #18181b, 0 8px 16px rgba(0, 0, 0, 0.8)'

  return (
    <motion.button
      type="button"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false)
        setPressed(false)
      }}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onBlur={() => setPressed(false)}
      animate={{ y: pressed ? 5 : 0 }}
      transition={{ type: 'spring', stiffness: 600, damping: 28, mass: 0.4 }}
      style={{
        boxShadow,
        borderColor: isLit ? `${skill.color}80` : undefined,
      }}
      className="relative flex aspect-square w-full cursor-pointer select-none flex-col rounded-xl border border-zinc-700/80 bg-zinc-900 pt-[3px] px-[4px] pb-[7px] text-center transition-colors duration-200 will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70"
    >
      <div className="relative flex h-full w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-[9px] border-t border-white/20 border-b border-black/60 bg-gradient-to-b from-zinc-800 via-[#202024] to-zinc-900 px-1.5 py-2 shadow-inner">
        <span
          aria-hidden="true"
          style={{
            background: `radial-gradient(90px circle at 50% 0%, ${skill.color}32, transparent 74%)`,
            opacity: isLit ? 1 : 0,
          }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        />

        <TechIcon
          style={{
            color: skill.color,
            filter: isLit ? `drop-shadow(0 0 9px ${skill.color}cc)` : 'none',
          }}
          className="relative z-10 h-7 w-7 shrink-0 transition-all duration-200"
        />

        <span className="relative z-10 text-center text-[11px] font-medium leading-tight tracking-tight text-zinc-100">
          {skill.name}
        </span>
      </div>
    </motion.button>
  )
}

export function StackAndCerts() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('stack')

  return (
    <section
      id="stack"
      className="relative w-full scroll-mt-24 overflow-hidden px-6 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/3 -z-10 hidden h-[24rem] w-[24rem] rounded-full bg-blue-600/15 blur-3xl md:block"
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
            <Cpu className="h-3.5 w-3.5" />
            <span>Habilidades & Formación</span>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text pb-2 text-3xl font-bold leading-[1.15] tracking-tight text-transparent sm:text-4xl lg:text-5xl">
                Tech Stack & Certificaciones
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                Herramientas que utilizo a diario para construir software escalable, respaldadas
                por formación académica acreditada en Duoc UC.
              </p>
            </div>

            <span className="font-mono text-xs text-zinc-500">
              {activeTab === 'stack'
                ? `${String(skillCategories.length).padStart(2, '0')} categorías`
                : `${String(certificates.length).padStart(2, '0')} certificaciones`}
            </span>
          </div>

          <div className="mt-10 flex justify-center">
            <div
              role="tablist"
              aria-label="Selector de Tech Stack y Certificaciones"
              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-zinc-950/90 p-1.5 md:bg-zinc-900/80 md:backdrop-blur-md"
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id

                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-colors duration-200 ${
                      isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeStackTab"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-blue-500 shadow-[0_0_24px_rgba(0,102,255,0.45)]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {activeTab === 'stack' ? (
            <motion.div
              key="stack-panel"
              role="tabpanel"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              {skillCategories.map((category, index) => {
                const Icon = skillIconMap[category.icon]

                return (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/90 p-6 shadow-[0_18px_50px_rgba(0,0,0,0.4)] transition-colors duration-300 hover:border-blue-400/40 md:bg-zinc-950/80 md:backdrop-blur-md"
                  >
                    <div>
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/15 text-sky-400 transition-transform duration-300 group-hover:scale-105">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold tracking-tight text-zinc-50">
                            {category.title}
                          </h3>
                          <p className="text-xs text-zinc-400 sm:text-sm">
                            {category.description}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-5 sm:grid-cols-4">
                        {category.skills.map((skill) => (
                          <TechMiniCard key={skill.name} skill={skill} />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          ) : (
            <motion.div
              key="certificates-panel"
              role="tabpanel"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {certificates.map((certificate, index) => (
                <motion.article
                  key={certificate.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-950/90 p-5 shadow-[0_14px_40px_rgba(0,0,0,0.4)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 md:bg-zinc-950/80 md:backdrop-blur-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/15 text-sky-400 transition-transform duration-300 group-hover:scale-105">
                        <Award className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs text-zinc-500">
                        {certificate.year}
                      </span>
                    </div>

                    <h3 className="mt-4 text-sm font-semibold leading-snug text-zinc-100 transition-colors group-hover:text-sky-300">
                      {certificate.title}
                    </h3>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs">
                    <span className="font-medium text-zinc-400">{certificate.issuer}</span>
                    <span className="inline-flex items-center gap-1 font-medium text-sky-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {certificate.status}
                    </span>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
