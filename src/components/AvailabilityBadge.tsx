import { site } from '../config/site'
import { useLanguage } from '../hooks/useLanguage'

/** Indicador de disponibilidad laboral y freelance (se configura en site.ts). */
export function AvailabilityBadge({ className = '' }: { className?: string }) {
  const { t } = useLanguage()
  const { hiring, freelance } = site.availability
  if (!hiring && !freelance) return null
  return (
    <div className={`inline-flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] ${className}`}>
      <span className="relative flex h-2 w-2">
        <span className="ping relative h-2 w-2 rounded-full bg-signal" />
      </span>
      <span>{t.hero.available}</span>
      <span className="opacity-40">/</span>
      {hiring && <span>{t.hero.hiring}</span>}
      {hiring && freelance && <span className="opacity-40">+</span>}
      {freelance && <span>{t.hero.freelance}</span>}
    </div>
  )
}
