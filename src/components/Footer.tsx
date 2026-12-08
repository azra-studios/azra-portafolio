import { ArrowUp, ArrowUpRight, FileText, Mail } from 'lucide-react'
import { siGithub, siInstagram, siTiktok, siYoutube } from 'simple-icons'
import { contact, site } from '../config/site'
import { useLanguage } from '../hooks/useLanguage'
import { useCvViewer } from '../hooks/useCvViewer'
import { scrollToId } from '../hooks/useSmoothScroll'
import { AvailabilityBadge } from './AvailabilityBadge'
import { LiveClock } from './LiveClock'
import { Logo, NAV_ITEMS } from './Navbar'

function Glyph({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
      <path d={path} fill="currentColor" />
    </svg>
  )
}

/** Cierre del documento: índice, redes, recursos y estado, en el lenguaje de ficha técnica. */
export function Footer() {
  const { t, lang } = useLanguage()
  const { openCv } = useCvViewer()

  const socials = [
    { label: 'LinkedIn', href: contact.linkedin, icon: <span className="flex h-3.5 w-3.5 items-center justify-center bg-current"><span className="text-[8px] font-bold leading-none text-ink">in</span></span> },
    { label: 'GitHub', href: contact.github, icon: <Glyph path={siGithub.path} /> },
    { label: 'Instagram', href: contact.instagram, icon: <Glyph path={siInstagram.path} /> },
    { label: 'TikTok', href: contact.tiktok, icon: <Glyph path={siTiktok.path} /> },
    { label: 'YouTube', href: contact.youtube, icon: <Glyph path={siYoutube.path} /> },
  ].filter((s) => s.href)

  const heading = 'mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/40'
  const link = 'group inline-flex items-center gap-2.5 py-1 text-[14px] text-paper/75 transition-colors hover:text-paper'

  return (
    <footer className="relative border-t border-paper/10 bg-ink text-paper">
      {/* Barra de cierre */}
      <div className="container-azra flex flex-col gap-4 border-b border-paper/10 py-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Logo />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/45">{t.hero.concept}</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/45">
          {lang === 'es' ? 'Fin del documento' : 'End of document'} — {lang === 'es' ? 'Hoja' : 'Sheet'} 06/06
        </span>
      </div>

      {/* Columnas */}
      <div className="container-azra grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-4">
        <nav aria-label={lang === 'es' ? 'Índice' : 'Index'}>
          <p className={heading}>{lang === 'es' ? 'Índice' : 'Index'}</p>
          <ul>
            {NAV_ITEMS.map((id, i) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToId(id)
                  }}
                  className={link}
                >
                  <span className="font-mono text-[10px] text-signal">§{String(i + 1).padStart(2, '0')}</span>
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={heading}>{lang === 'es' ? 'Redes' : 'Social'}</p>
          <ul>
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href!} target="_blank" rel="noopener noreferrer" className={link}>
                  <span className="text-paper/50 transition-colors group-hover:text-signal">{s.icon}</span>
                  {s.label}
                  <ArrowUpRight size={12} className="opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                  <span className="sr-only"> ({t.a11y.external})</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 md:col-span-1">
          <p className={heading}>{t.contact.eyebrow}</p>
          <ul>
            {contact.email && (
              <li>
                <a href={`mailto:${contact.email}`} className={link}>
                  <Mail size={14} className="text-paper/50 transition-colors group-hover:text-signal" aria-hidden />
                  <span className="break-all">{contact.email}</span>
                </a>
              </li>
            )}
            <li>
              <button type="button" onClick={openCv} className={link}>
                <FileText size={14} className="text-paper/50 transition-colors group-hover:text-signal" aria-hidden />
                {t.contact.cv}
              </button>
            </li>
          </ul>
        </div>

        <div className="col-span-2 md:col-span-1">
          <p className={heading}>{t.hero.status}</p>
          <AvailabilityBadge className="text-paper" />
          <dl className="mt-5 space-y-2 font-mono text-[11px] uppercase tracking-[0.14em]">
            <div className="flex gap-3">
              <dt className="w-14 text-paper/40">{t.hero.base}</dt>
              <dd className="text-paper/75">CDMX</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-14 text-paper/40">{lang === 'es' ? 'Hora' : 'Time'}</dt>
              <dd className="text-paper/75">
                <LiveClock />
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Créditos */}
      <div className="container-azra flex flex-col gap-4 border-t border-paper/10 py-5 md:flex-row md:items-center md:justify-between">
        <span className="text-xs text-mute">
          © {new Date().getFullYear()} Azra Studios · {site.name}
        </span>
        <p className="text-xs text-mute">{t.footer.built}</p>
        <button
          type="button"
          onClick={() => scrollToId('top')}
          className="group inline-flex items-center gap-2 self-start font-mono text-[11px] uppercase tracking-widest text-paper/70 hover:text-paper md:self-auto"
        >
          {t.footer.top}
          <ArrowUp size={14} className="transition-transform group-hover:-translate-y-0.5" aria-hidden />
        </button>
      </div>
    </footer>
  )
}
