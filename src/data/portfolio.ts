export type ProjectIconName = 'book' | 'layers' | 'calendar' | 'sparkles' | 'gamepad'

export type SkillIconName = 'server' | 'layout' | 'database' | 'terminal'

export type TechIconKey =
  | 'python'
  | 'fastapi'
  | 'django'
  | 'php'
  | 'laravel'
  | 'rest'
  | 'jwt'
  | 'typescript'
  | 'javascript'
  | 'react'
  | 'expo'
  | 'inertia'
  | 'tailwind'
  | 'postgresql'
  | 'mysql'
  | 'supabase'
  | 'meilisearch'
  | 'playwright'
  | 'apps-script'
  | 'ga4'
  | 'docker'
  | 'git'
  | 'github'
  | 'cpp'
  | 'linux'

export interface SkillItem {
  name: string
  iconKey: TechIconKey
  color: string
}

export interface Project {
  id: string
  title: string
  category: string
  scope: string
  year: string
  summary: string
  description: string
  highlights: string[]
  stack: string[]
  accent: string
  icon: ProjectIconName
  githubUrl?: string
  liveUrl?: string
  featured: boolean
}

export interface SkillCategory {
  id: string
  title: string
  description: string
  icon: SkillIconName
  skills: SkillItem[]
}

export interface Certificate {
  id: string
  title: string
  issuer: string
  year: string
  status: string
  credentialUrl: string
}

export interface NavItem {
  label: string
  href: string
}

export interface ExperienceDetails {
  problem: string
  solution: string
  impact: string
}

export interface ExperienceItem {
  id: string
  period: string
  role: string
  organization: string
  description: string
  details?: ExperienceDetails
  tags: string[]
  type: 'venture' | 'work' | 'education'
  current?: boolean
}

export interface ContactInfo {
  location: string
  githubUrl: string
  linkedinUrl: string
}

export const contactInfo: ContactInfo = {
  location: 'Santiago, Chile',
  githubUrl: 'https://github.com/matquezadap348',
  linkedinUrl: 'https://www.linkedin.com/in/matías-quezada-poblete-905349252/',
}

export const profile = {
  name: 'Matías Quezada',
  shortName: 'MQ',
  title: 'Ingeniero en Informática',
  roles: [
    'Ingeniero en Informática',
    'Full-Stack Developer',
    'Backend & Automatización',
  ],
  status: 'Disponible para nuevos desafíos',
  location: 'Chile',
  headlineDescription:
    'Diseño y construyo aplicaciones web robustas, APIs escalables y sistemas de automatización con enfoque en arquitectura limpia, rendimiento y experiencia de usuario.',
  coreStack: ['TypeScript', 'React', 'FastAPI', 'Laravel', 'Django', 'Docker', 'PostgreSQL', 'Supabase'],
  githubUrl: 'https://github.com/matquezadap348',
  linkedinUrl: 'https://www.linkedin.com/in/matías-quezada-poblete-905349252/',
} as const

export const navItems: NavItem[] = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Sobre mí', href: '#about' },
  { label: 'Proyectos', href: '#projects' },
  { label: 'Trayectoria', href: '#experience' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contacto', href: '#contact' },
]

export const experiences: ExperienceItem[] = [
  {
    id: 'empresas-sb',
    period: 'Ago 2025 — Oct 2025 · Providencia',
    role: 'Analista de Datos UX (Práctica Profesional)',
    organization: 'Empresas SB',
    description:
      'Automatización de reportes de embudos de conversión en Google Sheets con Apps Script y GA4, además de análisis de comportamiento con Crazy Egg.',
    details: {
      problem:
        'El equipo UX dependía de la extracción y consolidación manual de métricas desde Google Analytics 4 para construir reportes de embudos de conversión, lo que consumía tiempo operativo y retrasaba la detección de fugas de usuarios.',
      solution:
        'Desarrollé automatizaciones en Google Apps Script integradas con Google Sheets y datos de GA4 para generar y actualizar los embudos de forma estructurada, complementando el diagnóstico cuantitativo con análisis de grabaciones de sesión en Crazy Egg para localizar puntos exactos de fricción.',
      impact:
        'Reducción del trabajo manual repetitivo en reportería y entrega de diagnósticos accionables sobre abandono de usuarios para priorizar mejoras en la experiencia digital.',
    },
    tags: ['Apps Script', 'GA4', 'Google Sheets', 'Crazy Egg', 'UX Analytics'],
    type: 'work',
  },
  {
    id: 'duoc-uc',
    period: '2022 — 2025',
    role: 'Ingeniería en Informática (Titulado)',
    organization: 'Duoc UC',
    description:
      'Formación integral en arquitectura de software, bases de datos, calidad, inteligencia de negocios y desarrollo full-stack.',
    tags: ['Arquitectura de Software', 'Bases de Datos', 'Calidad', 'Inteligencia de Negocios', 'Full-Stack'],
    type: 'education',
  },
]

export const projects: Project[] = [
  {
    id: 'sketchweb',
    title: 'SketchWeb',
    category: 'Web App',
    scope: 'En Producción',
    year: '2026',
    summary:
      'Plataforma web minimalista en producción para archivar, personalizar y compartir sketchbooks físicos escaneados.',
    description:
      'Plataforma web minimalista en producción para archivar, personalizar y compartir sketchbooks físicos escaneados. Incluye lectura a doble página, zoom fluido, gestos táctiles móviles, stickers personalizables en portadas y autenticación con Google OAuth.',
    highlights: [
      'Lectura a doble página con zoom fluido y gestos táctiles optimizados para móvil.',
      'Stickers personalizables en portadas y persistencia segura con Supabase.',
      'Autenticación con Google OAuth y despliegue continuo en producción con Vercel.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'Vercel'],
    accent: 'from-rose-500/25 via-blue-600/20 to-zinc-900/90',
    icon: 'book',
    liveUrl: 'https://sketchbook-web.vercel.app',
    featured: true,
  },
  {
    id: 'vortex',
    title: 'VORTEX',
    category: 'Full-Stack',
    scope: 'Proyecto Personal',
    year: '2026',
    summary: 'Plataforma web desacoplada con API REST de alto rendimiento y autenticación JWT.',
    description:
      'Arquitectura full-stack orientada a escalabilidad y mantenibilidad. El backend en FastAPI expone endpoints validados con esquemas estrictos y seguridad basada en tokens JWT con rotación, mientras el frontend en React y TypeScript ofrece una interfaz ágil y modular desplegada junto a PostgreSQL en contenedores Docker.',
    highlights: [
      'API asíncrona en FastAPI con validación tipada y autenticación JWT con control de sesiones.',
      'Frontend modular en React, TypeScript y Tailwind CSS con gestión de estado predecible.',
      'Orquestación completa mediante Docker Compose para entornos de desarrollo y producción reproducibles.',
    ],
    stack: ['FastAPI', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'JWT', 'Docker'],
    accent: 'from-blue-600/30 via-sky-500/15 to-zinc-900/90',
    icon: 'layers',
    githubUrl: 'https://github.com/matquezadap348',
    featured: true,
  },
  {
    id: 'agenda-kine',
    title: 'Agenda-Kine',
    category: 'SaaS / Clínica',
    scope: 'Proyecto Personal',
    year: '2025',
    summary: 'Sistema clínico de agendamiento kinesiológico con control de acceso por roles.',
    description:
      'Plataforma SaaS diseñada para clínicas y profesionales de kinesiología que centraliza agendas, fichas de pacientes y gestión operativa. Combina Laravel 11 con React 18 a través de Inertia.js para ofrecer una experiencia SPA fluida sin la sobrecarga de mantener una API separada, respaldada por políticas RBAC granulares.',
    highlights: [
      'Control de acceso basado en roles (RBAC) para administradores, kinesiólogos y pacientes.',
      'Integración monolítica moderna con Laravel 11, React 18 e Inertia.js con navegación instantánea.',
      'Entorno contenerizado con Docker que simplifica migraciones, pruebas y despliegues.',
    ],
    stack: ['Laravel 11', 'React 18', 'Inertia.js', 'RBAC', 'Docker'],
    accent: 'from-cyan-500/25 via-blue-500/20 to-zinc-900/90',
    icon: 'calendar',
    githubUrl: 'https://github.com/matquezadap348',
    featured: true,
  },
  {
    id: 'gifters',
    title: "Gifter's",
    category: 'IA & Scraping',
    scope: 'Proyecto de Título',
    year: '2025',
    summary: 'Motor inteligente de descubrimiento de regalos con búsqueda instantánea e IA local.',
    description:
      'Aplicación orientada a recomendación y búsqueda ultrarrápida de productos. Integra pipelines automatizados con Playwright para extraer y normalizar catálogos en MySQL, sincronizados con Meilisearch para consultas tolerantes a errores tipográficos e inferencia local con Ollama para enriquecer sugerencias contextuales.',
    highlights: [
      'Búsqueda instantánea tolerante a errores tipográficos en milisegundos mediante Meilisearch.',
      'Scraping automatizado y resiliente con Playwright programado para actualizar catálogos.',
      'Procesamiento semántico y generación de recomendaciones con modelos locales en Ollama.',
    ],
    stack: ['Django', 'MySQL', 'Meilisearch', 'Playwright', 'Ollama'],
    accent: 'from-sky-500/25 via-blue-600/20 to-zinc-900/90',
    icon: 'sparkles',
    githubUrl: 'https://github.com/matquezadap348',
    featured: true,
  },
]

export const skillCategories: SkillCategory[] = [
  {
    id: 'backend',
    title: 'Backend & APIs',
    description: 'Servicios REST escalables, autenticación segura y arquitectura de servidor.',
    icon: 'server',
    skills: [
      { name: 'Python', iconKey: 'python', color: '#3776AB' },
      { name: 'FastAPI', iconKey: 'fastapi', color: '#009688' },
      { name: 'Django', iconKey: 'django', color: '#44B78B' },
      { name: 'PHP', iconKey: 'php', color: '#777BB4' },
      { name: 'Laravel 11', iconKey: 'laravel', color: '#FF2D20' },
      { name: 'REST APIs', iconKey: 'rest', color: '#38BDF8' },
      { name: 'JWT', iconKey: 'jwt', color: '#FB015B' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend & UI',
    description: 'Interfaces web y móviles reactivas, tipadas y enfocadas en rendimiento.',
    icon: 'layout',
    skills: [
      { name: 'TypeScript', iconKey: 'typescript', color: '#3178C6' },
      { name: 'JavaScript', iconKey: 'javascript', color: '#F7DF1E' },
      { name: 'React', iconKey: 'react', color: '#61DAFB' },
      { name: 'React Native', iconKey: 'expo', color: '#E2E8F0' },
      { name: 'Inertia.js', iconKey: 'inertia', color: '#9553E9' },
      { name: 'Tailwind CSS', iconKey: 'tailwind', color: '#06B6D4' },
    ],
  },
  {
    id: 'data-automation',
    title: 'Datos & Automatización',
    description: 'Modelado relacional, búsqueda instantánea, scraping y analítica automatizada.',
    icon: 'database',
    skills: [
      { name: 'PostgreSQL', iconKey: 'postgresql', color: '#4169E1' },
      { name: 'MySQL', iconKey: 'mysql', color: '#4479A1' },
      { name: 'Supabase', iconKey: 'supabase', color: '#3ECF8E' },
      { name: 'Meilisearch', iconKey: 'meilisearch', color: '#FF5CAA' },
      { name: 'Playwright', iconKey: 'playwright', color: '#2EAD33' },
      { name: 'Apps Script', iconKey: 'apps-script', color: '#4285F4' },
      { name: 'GA4', iconKey: 'ga4', color: '#E37400' },
    ],
  },
  {
    id: 'infra-systems',
    title: 'Infraestructura & Sistemas',
    description: 'Contenedores, control de versiones, entornos Linux y desarrollo de bajo nivel.',
    icon: 'terminal',
    skills: [
      { name: 'Docker', iconKey: 'docker', color: '#2496ED' },
      { name: 'Git', iconKey: 'git', color: '#F05032' },
      { name: 'GitHub', iconKey: 'github', color: '#E4E4E7' },
      { name: 'C++', iconKey: 'cpp', color: '#00599C' },
      { name: 'Linux / ADB', iconKey: 'linux', color: '#FCC624' },
    ],
  },
]

export const certificates: Certificate[] = [
  {
    id: 'programacion-software',
    title: 'Programación de Software',
    issuer: 'Duoc UC',
    year: '2025',
    status: 'Verificado',
    credentialUrl: '#',
  },
  {
    id: 'arquitectura-software',
    title: 'Arquitectura de Software',
    issuer: 'Duoc UC',
    year: '2025',
    status: 'Verificado',
    credentialUrl: '#',
  },
  {
    id: 'calidad-software',
    title: 'Calidad de Software',
    issuer: 'Duoc UC',
    year: '2025',
    status: 'Verificado',
    credentialUrl: '#',
  },
  {
    id: 'modelos-datos',
    title: 'Análisis y Desarrollo de Modelos de Datos',
    issuer: 'Duoc UC',
    year: '2024',
    status: 'Verificado',
    credentialUrl: '#',
  },
  {
    id: 'inteligencia-negocios',
    title: 'Inteligencia de Negocios',
    issuer: 'Duoc UC',
    year: '2025',
    status: 'Verificado',
    credentialUrl: '#',
  },
  {
    id: 'gestion-proyectos',
    title: 'Gestión de Proyectos Informáticos',
    issuer: 'Duoc UC',
    year: '2025',
    status: 'Verificado',
    credentialUrl: '#',
  },
  {
    id: 'requerimientos-informaticos',
    title: 'Análisis y Planificación de Requerimientos Informáticos',
    issuer: 'Duoc UC',
    year: '2024',
    status: 'Verificado',
    credentialUrl: '#',
  },
  {
    id: 'ingles-b2',
    title: 'Inglés Upper Intermediate B2',
    issuer: 'Duoc UC',
    year: '2025',
    status: 'Verificado',
    credentialUrl: '#',
  },
]
