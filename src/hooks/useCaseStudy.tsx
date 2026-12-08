import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Project } from '../data/types'
import { CaseStudy } from '../components/CaseStudy'

type CaseStudyContextValue = { open: (project: Project) => void }

const CaseStudyContext = createContext<CaseStudyContextValue | null>(null)

/** Permite abrir el caso de estudio de un proyecto desde cualquier sección. */
export function CaseStudyProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<Project | null>(null)
  const close = useCallback(() => setSelected(null), [])
  const value = useMemo(() => ({ open: setSelected }), [])
  return (
    <CaseStudyContext.Provider value={value}>
      {children}
      <CaseStudy project={selected} onClose={close} />
    </CaseStudyContext.Provider>
  )
}

export function useCaseStudy() {
  const ctx = useContext(CaseStudyContext)
  if (!ctx) throw new Error('useCaseStudy debe usarse dentro de <CaseStudyProvider>')
  return ctx
}
