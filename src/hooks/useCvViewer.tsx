import { createContext, lazy, Suspense, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

// El visor (y pdf.js) se cargan solo cuando alguien abre el CV
const CvViewer = lazy(() => import('../components/CvViewer'))

type CvViewerContextValue = { openCv: () => void }

const CvViewerContext = createContext<CvViewerContextValue | null>(null)

export function CvViewerProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const openCv = useCallback(() => {
    setMounted(true)
    setOpen(true)
  }, [])
  const close = useCallback(() => setOpen(false), [])
  const value = useMemo(() => ({ openCv }), [openCv])
  return (
    <CvViewerContext.Provider value={value}>
      {children}
      {mounted && (
        <Suspense fallback={null}>
          <CvViewer open={open} onClose={close} />
        </Suspense>
      )}
    </CvViewerContext.Provider>
  )
}

export function useCvViewer() {
  const ctx = useContext(CvViewerContext)
  if (!ctx) throw new Error('useCvViewer debe usarse dentro de <CvViewerProvider>')
  return ctx
}
