import { useCallback, useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { CursorGlow } from './components/CursorGlow'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { ScrollProgress } from './components/ScrollProgress'
import { TechMarquee } from './components/TechMarquee'
import { TopographicBackground } from './components/TopographicBackground'
import { AboutBento } from './sections/AboutBento'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { StackAndCerts } from './sections/StackAndCerts'

function App() {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.14,
      smoothWheel: true,
    })
    lenisRef.current = lenis
    let animationFrameId = 0

    const raf = (time: number) => {
      lenis.raf(time)
      animationFrameId = requestAnimationFrame(raf)
    }

    animationFrameId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(animationFrameId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const handleNavigate = useCallback((href: string) => {
    const target = document.querySelector<HTMLElement>(href)
    if (!target) {
      return
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: href === '#hero' ? 0 : -96,
        force: true,
      })
      return
    }

    target.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <div className="relative min-h-screen w-full">
      <TopographicBackground />
      <ScrollProgress />
      <CursorGlow />
      <Navbar onNavigate={handleNavigate} />
      <main className="relative z-10">
        <Hero onNavigate={handleNavigate} />
        <TechMarquee />
        <AboutBento onNavigate={handleNavigate} />
        <Projects />
        <Experience />
        <StackAndCerts />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer onNavigate={handleNavigate} />
      </div>
    </div>
  )
}

export default App
