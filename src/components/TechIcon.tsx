import type { Tech } from '../data/technologies'

type Props = { tech: Tech; className?: string; colored?: boolean }

/** Logotipo de tecnología (Simple Icons) o monograma tipográfico. */
export function TechIcon({ tech, className = 'h-8 w-8', colored = false }: Props) {
  if (tech.icon.kind === 'brand') {
    const dark = tech.icon.hex.toLowerCase() === '#000000' || ['#0a0a0a', '#181717', '#191919'].includes(tech.icon.hex.toLowerCase())
    return (
      <svg viewBox="0 0 24 24" className={className} role="img" aria-label={tech.name}>
        <path d={tech.icon.path} fill={colored && !dark ? tech.icon.hex : 'currentColor'} />
      </svg>
    )
  }
  // Monograma en SVG para que escale igual que los logotipos
  const label = tech.icon.label
  const fontSize = label.length <= 2 ? 11 : label.length <= 3 ? 8.6 : 6.4
  return (
    <svg viewBox="0 0 24 24" className={className} role="img" aria-label={tech.name}>
      <rect x="1" y="1" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="12" y="12.2" textAnchor="middle" dominantBaseline="middle" fontSize={fontSize} fontWeight={700} fontFamily="JetBrains Mono Variable, ui-monospace, monospace" fill="currentColor">
        {label}
      </text>
    </svg>
  )
}
