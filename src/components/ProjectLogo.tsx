import type { Project } from '../data/types'

type Props = { project: Project; size?: number; className?: string; tone?: 'dark' | 'light' }

/** Logotipo del proyecto en una placa cuadrada. */
export function ProjectLogo({ project, size = 40, className = '', tone = 'dark' }: Props) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden ${tone === 'dark' ? 'bg-ink' : 'bg-paper'} ${className}`}
      style={{ width: size, height: size }}
    >
      <img src={project.logo} alt={`${project.name} — logotipo`} width={size} height={size} loading="lazy" decoding="async" className="h-[78%] w-[78%] object-contain" />
    </span>
  )
}
