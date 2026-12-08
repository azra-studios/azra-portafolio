import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { useLanguage } from '../hooks/useLanguage'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: ReactNode }

/** Enlace externo seguro con aviso accesible de nueva pestaña. */
export function ExternalLink({ href, children, ...rest }: Props) {
  const { t } = useLanguage()
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
      <span className="sr-only"> ({t.a11y.external})</span>
    </a>
  )
}
