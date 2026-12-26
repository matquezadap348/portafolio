import { type MouseEvent, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Terminal, X } from 'lucide-react'
import { navItems, profile } from '../data/portfolio'

interface NavbarProps {
  onNavigate?: (href: string) => void
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [activeHref, setActiveHref] = useState('#hero')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.replace('#', ''))
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)

    if (elements.length === 0) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visibleEntries.length > 0) {
          setActiveHref(`#${visibleEntries[0].target.id}`)
        }
      },
      {
        rootMargin: '-30% 0px -50% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      },
    )

    elements.forEach((element) => observer.observe(element))

    return () => {
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileMenuOpen])

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault()
    setActiveHref(href)
    setMobileMenuOpen(false)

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
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 flex flex-col items-center px-4"
    >
      <nav
        aria-label="Navegación principal"
        className="flex w-full max-w-md items-center justify-between gap-2 rounded-full border border-white/10 bg-zinc-950/95 px-3 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.45)] md:w-auto md:max-w-none md:justify-center md:bg-zinc-900/75 md:backdrop-blur-md"
      >
        <a
          href="#hero"
          onClick={(event) => handleLinkClick(event, '#hero')}
          className="flex shrink-0 items-center gap-2 rounded-full px-2 py-1 text-sm font-semibold tracking-tight text-zinc-100 transition-colors hover:text-white md:px-3"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-blue-400/35 bg-blue-500/15 text-sky-400">
            <Terminal className="h-3.5 w-3.5" />
          </span>
          <span>{profile.shortName}</span>
        </a>

        <div className="hidden h-4 w-px shrink-0 bg-white/10 md:block" aria-hidden="true" />

        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = activeHref === item.href

            return (
              <li key={item.href} className="shrink-0">
                <a
                  href={item.href}
                  onClick={(event) => handleLinkClick(event, item.href)}
                  className={`relative block whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    isActive ? 'text-zinc-50' : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-blue-400/30 bg-blue-500/15"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              </li>
            )
          })}
        </ul>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((current) => !current)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-zinc-950/75 text-zinc-200 transition-colors hover:border-blue-400/45 hover:text-sky-300 md:hidden"
        >
          {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-nav-menu"
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2.5 w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/95 p-2 shadow-[0_20px_60px_rgba(0,0,0,0.7)] md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = activeHref === item.href

                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(event) => handleLinkClick(event, item.href)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border border-blue-400/30 bg-blue-500/15 text-sky-300'
                          : 'border border-transparent text-zinc-300 hover:bg-white/5 hover:text-zinc-50'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />}
                    </a>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
