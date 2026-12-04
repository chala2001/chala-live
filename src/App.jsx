import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import Aurora from './components/Aurora.jsx'
import Intro from './components/Intro.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Statement from './components/Statement.jsx'
import Work from './components/Work.jsx'
import OpenSource from './components/OpenSource.jsx'
import Writing from './components/Writing.jsx'
import Projects from './components/Projects.jsx'
import Toolkit from './components/Toolkit.jsx'
import Contact from './components/Contact.jsx'
import CommandPalette from './components/CommandPalette.jsx'
import { ScrollProgress, Toast } from './components/Effects.jsx'
import './App.css'

export default function App() {
  const [ready, setReady] = useState(false)
  const done = useCallback(() => setReady(true), [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 })
    window.__lenis = lenis
    let raf
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); lenis.destroy(); window.__lenis = null }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <Aurora />
      <Intro onDone={done} />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero ready={ready} />
        <Statement />
        <Work />
        <OpenSource />
        <Writing />
        <Projects />
        <Toolkit />
        <Contact />
      </main>
      <CommandPalette />
      <Toast />
    </MotionConfig>
  )
}
