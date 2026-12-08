import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { es, type Dictionary } from '../data/i18n/es'
import { en } from '../data/i18n/en'
import type { L, LList, Lang } from '../data/types'

const dictionaries: Record<Lang, Dictionary> = { es, en }
const STORAGE_KEY = 'azra-lang'

type LanguageContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  toggle: () => void
  /** Diccionario de interfaz del idioma activo. */
  t: Dictionary
  /** Resuelve un texto traducido de los archivos de datos. */
  l: (value: L) => string
  ll: (value: LList) => string[]
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function initialLang(): Lang {
  if (typeof window === 'undefined') return 'es'
  const param = new URLSearchParams(window.location.search).get('lang')
  if (param === 'es' || param === 'en') return param
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'es' || stored === 'en') return stored
  } catch {
    /* almacenamiento no disponible */
  }
  return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* noop */
    }
  }, [])

  useEffect(() => {
    const t = dictionaries[lang]
    document.documentElement.lang = lang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [lang])

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      toggle: () => setLang(lang === 'es' ? 'en' : 'es'),
      t: dictionaries[lang],
      l: (v) => v[lang],
      ll: (v) => v[lang],
    }),
    [lang, setLang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage debe usarse dentro de <LanguageProvider>')
  return ctx
}
