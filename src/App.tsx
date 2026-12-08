import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Archive } from './sections/Archive'
import { Stack } from './sections/Stack'
import { Areas } from './sections/Areas'
import { Services } from './sections/Services'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { useMotionPrefs } from './hooks/useMotionPrefs'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { useScrollbarReveal } from './hooks/useScrollbarReveal'
import { pendingConfig } from './config/site'
import { projects } from './data/projects'
import { experience } from './data/experience'

function useDevChecklist() {
  useEffect(() => {
    if (!import.meta.env.DEV) return
    const pending = [
      ...pendingConfig(),
      ...projects.flatMap((p) =>
        [!p.role && 'role', !p.goal && 'goal', !p.stack.length && 'stack', !p.features && 'features']
          .filter(Boolean)
          .map((f) => `projects.${p.id}.${f} (src/data/projects.ts)`),
      ),
      ...experience.filter((e) => !e.role || !e.period).map((e) => `experience.${e.id} (src/data/experience.ts)`),
    ]
    if (pending.length) {
      console.groupCollapsed(`%cAZRA · ${pending.length} datos pendientes por completar`, 'color:#E52B35;font-weight:bold')
      pending.forEach((p) => console.log('•', p))
      console.groupEnd()
    }
  }, [])
}

export default function App() {
  const { reduced } = useMotionPrefs()
  useSmoothScroll(!reduced)
  useScrollbarReveal()
  useDevChecklist()

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main id="main">
        <Hero />
        <Projects />
        <Archive />
        <Stack />
        <Areas />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
