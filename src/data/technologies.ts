import {
  siClaude,
  siDigitalocean,
  siFastapi,
  siGithubactions,
  siMysql,
  siOpenjdk,
  siVercel,
  siCloudflare,
  siCss,
  siDavinciresolve,
  siDocker,
  siExpress,
  siFigma,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siRender,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVite,
} from 'simple-icons'
import type { L } from './types'

/**
 * Logotipos: SVG oficiales de Simple Icons (CC0).
 * Algunas marcas (VS Code, CapCut, OpenAI/ChatGPT/Codex) ya no forman parte de
 * Simple Icons por sus lineamientos de marca (igual que AWS); se muestran con un monograma
 * tipográfico. Puedes reemplazarlo por el SVG oficial añadiendo `svgPath`.
 */
export type TechIcon =
  | { kind: 'brand'; path: string; hex: string }
  | { kind: 'mono'; label: string }

export type Tech = {
  id: string
  name: string
  group: TechGroup
  icon: TechIcon
}

export type TechGroup = 'frontend' | 'backend' | 'infra' | 'design' | 'ai'

const brand = (icon: { path: string; hex: string }): TechIcon => ({ kind: 'brand', path: icon.path, hex: `#${icon.hex}` })
const mono = (label: string): TechIcon => ({ kind: 'mono', label })

export const techGroups: { id: TechGroup; label: L }[] = [
  { id: 'frontend', label: { es: 'Frontend', en: 'Frontend' } },
  { id: 'backend', label: { es: 'Backend y datos', en: 'Backend & data' } },
  { id: 'infra', label: { es: 'Infraestructura y herramientas', en: 'Infrastructure & tools' } },
  { id: 'design', label: { es: 'Diseño y creatividad', en: 'Design & creativity' } },
  { id: 'ai', label: { es: 'Inteligencia artificial', en: 'Artificial intelligence' } },
]

export const technologies: Tech[] = [
  // Frontend
  { id: 'react', name: 'React', group: 'frontend', icon: brand(siReact) },
  { id: 'javascript', name: 'JavaScript', group: 'frontend', icon: brand(siJavascript) },
  { id: 'typescript', name: 'TypeScript', group: 'frontend', icon: brand(siTypescript) },
  { id: 'html5', name: 'HTML5', group: 'frontend', icon: brand(siHtml5) },
  { id: 'css3', name: 'CSS3', group: 'frontend', icon: brand(siCss) },
  { id: 'tailwind', name: 'Tailwind CSS', group: 'frontend', icon: brand(siTailwindcss) },
  { id: 'vite', name: 'Vite', group: 'frontend', icon: brand(siVite) },
  // Backend y datos
  { id: 'java', name: 'Java', group: 'backend', icon: brand(siOpenjdk) },
  { id: 'node', name: 'Node.js', group: 'backend', icon: brand(siNodedotjs) },
  { id: 'express', name: 'Express', group: 'backend', icon: brand(siExpress) },
  { id: 'python', name: 'Python', group: 'backend', icon: brand(siPython) },
  { id: 'fastapi', name: 'FastAPI', group: 'backend', icon: brand(siFastapi) },
  { id: 'php', name: 'PHP', group: 'backend', icon: brand(siPhp) },
  { id: 'postgresql', name: 'PostgreSQL', group: 'backend', icon: brand(siPostgresql) },
  { id: 'mysql', name: 'MySQL', group: 'backend', icon: brand(siMysql) },
  { id: 'sql', name: 'SQL', group: 'backend', icon: mono('SQL') },
  { id: 'supabase', name: 'Supabase', group: 'backend', icon: brand(siSupabase) },
  { id: 'rest', name: 'REST APIs', group: 'backend', icon: mono('{API}') },
  // Infraestructura y herramientas
  { id: 'git', name: 'Git', group: 'infra', icon: brand(siGit) },
  { id: 'github', name: 'GitHub', group: 'infra', icon: brand(siGithub) },
  { id: 'githubactions', name: 'GitHub Actions', group: 'infra', icon: brand(siGithubactions) },
  { id: 'docker', name: 'Docker', group: 'infra', icon: brand(siDocker) },
  { id: 'render', name: 'Render', group: 'infra', icon: brand(siRender) },
  { id: 'vercel', name: 'Vercel', group: 'infra', icon: brand(siVercel) },
  { id: 'digitalocean', name: 'DigitalOcean', group: 'infra', icon: brand(siDigitalocean) },
  { id: 'cloudflare', name: 'Cloudflare', group: 'infra', icon: brand(siCloudflare) },
  { id: 'aws', name: 'AWS', group: 'infra', icon: mono('AWS') },
  { id: 'vscode', name: 'Visual Studio Code', group: 'infra', icon: mono('VSC') },
  // Diseño y creatividad
  { id: 'figma', name: 'Figma', group: 'design', icon: brand(siFigma) },
  { id: 'capcut', name: 'CapCut', group: 'design', icon: mono('CC') },
  { id: 'davinci', name: 'DaVinci Resolve', group: 'design', icon: brand(siDavinciresolve) },
  // IA
  { id: 'claude', name: 'Claude', group: 'ai', icon: brand(siClaude) },
  { id: 'chatgpt', name: 'ChatGPT', group: 'ai', icon: mono('GPT') },
  { id: 'codex', name: 'Codex', group: 'ai', icon: mono('CDX') },
]

export const techByGroup = (group: TechGroup) => technologies.filter((t) => t.group === group)

const byId = new Map(technologies.map((t) => [t.id, t]))

/** Resuelve una lista de ids a tecnologías (ignora ids desconocidos). */
export const getTechs = (ids: string[]) => ids.map((id) => byId.get(id)).filter((t): t is Tech => Boolean(t))
