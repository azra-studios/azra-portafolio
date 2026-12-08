import { motion } from 'motion/react'
import { useLanguage } from '../hooks/useLanguage'
import type { Lang } from '../data/types'

const LANGS: Lang[] = ['es', 'en']

/** Selector ES/EN con indicador deslizante. */
export function LanguageToggle() {
  const { lang, setLang, t } = useLanguage()
  return (
    <div className="relative flex h-9 border border-paper/15 p-[3px]" role="group" aria-label={t.a11y.langSwitch}>
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          lang={code}
          className={`relative z-10 w-9 font-mono text-[11px] font-semibold uppercase tracking-widest transition-colors duration-300 ${
            lang === code ? 'text-ink' : 'text-paper/60 hover:text-paper'
          }`}
        >
          {lang === code && (
            <motion.span
              layoutId="lang-indicator"
              className="absolute inset-0 -z-10 bg-paper"
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            />
          )}
          {code}
        </button>
      ))}
    </div>
  )
}
