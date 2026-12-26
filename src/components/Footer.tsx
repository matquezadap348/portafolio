import { type MouseEvent } from 'react'
import { ArrowUp, MapPin } from 'lucide-react'
import { contactInfo } from '../data/portfolio'

interface FooterProps {
  onNavigate?: (href: string) => void
}

export function Footer({ onNavigate }: FooterProps) {
  const handleBackToTop = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()

    if (onNavigate) {
      onNavigate('#hero')
      return
    }

    const target = document.querySelector('#hero')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="w-full border-t border-white/10 bg-[#09090b]/95 px-6 py-8 sm:px-8 md:bg-[#09090b]/80 md:backdrop-blur-md lg:px-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex flex-col items-center gap-1.5 text-xs text-zinc-400 sm:flex-row sm:gap-4">
          <span className="font-medium text-zinc-300">© 2026 Matías Quezada</span>
          <span className="hidden h-3.5 w-px bg-white/10 sm:inline-block" aria-hidden="true" />
          <span className="inline-flex items-center gap-1.5 text-zinc-500">
            <MapPin className="h-3.5 w-3.5 text-sky-400/85" />
            {contactInfo.location}
          </span>
        </div>

        <a
          href="#hero"
          onClick={handleBackToTop}
          className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/75 px-4 py-2 text-xs font-medium text-zinc-300 transition-all hover:border-blue-400/45 hover:text-sky-300"
        >
          <span>Volver arriba</span>
          <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  )
}
