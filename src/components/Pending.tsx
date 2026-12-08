import { useLanguage } from '../hooks/useLanguage'

/**
 * Marca visible SOLO en desarrollo para datos sin completar.
 * En producción no se renderiza nada.
 */
export function Pending({ field }: { field: string }) {
  const { t } = useLanguage()
  if (!import.meta.env.DEV) return null
  return (
    <span
      className="inline-flex items-center gap-1.5 border border-dashed border-signal px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-signal"
      title={`Completar: ${field}`}
    >
      {t.caseStudy.pending} · {field}
    </span>
  )
}
