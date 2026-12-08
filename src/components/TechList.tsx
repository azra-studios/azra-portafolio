import { getTechs, type Tech } from '../data/technologies'
import { TechIcon } from './TechIcon'

type Tone = 'dark' | 'light'

/** Color de marca solo si es legible sobre el fondo indicado. */
export function brandColor(tech: Tech, tone: Tone): string | undefined {
  if (tech.icon.kind !== 'brand') return undefined
  const hex = tech.icon.hex.replace('#', '')
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
  if (tone === 'dark') return lum > 0.3 ? tech.icon.hex : undefined
  return lum < 0.62 && lum > 0.02 ? tech.icon.hex : undefined
}

type Props = {
  /** ids de src/data/technologies.ts */
  ids: string[]
  tone?: Tone
  size?: 'sm' | 'md'
  /** Mostrar el color de marca del icono. */
  colored?: boolean
  className?: string
}

/**
 * Lista de tecnologías desglosada: cada una con su logotipo y su nombre.
 * Se usa en todos los lugares donde se mencionan tecnologías.
 */
export function TechList({ ids, tone = 'light', size = 'md', colored = true, className = '' }: Props) {
  const techs = getTechs(ids)
  if (!techs.length) return null
  const border = tone === 'dark' ? 'border-paper/15 text-paper' : 'border-ink/15 text-ink'
  const pad = size === 'sm' ? 'gap-1.5 px-2 py-1 text-[11px]' : 'gap-2 px-2.5 py-1.5 text-[12px]'
  const icon = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {techs.map((tech) => (
        <li key={tech.id} className={`inline-flex items-center border font-mono tracking-wide ${border} ${pad}`}>
          <span style={{ color: colored ? brandColor(tech, tone) : undefined }} className="inline-flex">
            <TechIcon tech={tech} className={icon} />
          </span>
          {tech.name}
        </li>
      ))}
    </ul>
  )
}
