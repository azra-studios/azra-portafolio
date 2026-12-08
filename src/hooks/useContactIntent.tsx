import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

type ContactIntent = {
  /** id del servicio seleccionado desde la sección de servicios. */
  service: string
  setService: (id: string) => void
}

const ContactIntentContext = createContext<ContactIntent | null>(null)

export function ContactIntentProvider({ children }: { children: ReactNode }) {
  const [service, setService] = useState('')
  const value = useMemo(() => ({ service, setService }), [service])
  return <ContactIntentContext.Provider value={value}>{children}</ContactIntentContext.Provider>
}

export function useContactIntent() {
  const ctx = useContext(ContactIntentContext)
  if (!ctx) throw new Error('useContactIntent debe usarse dentro de <ContactIntentProvider>')
  return ctx
}
