import { useEffect, useId, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check, Copy, FileText, Send } from 'lucide-react'
import { siGithub, siInstagram, siTiktok, siYoutube } from 'simple-icons'
import { contact, formEndpoint, site } from '../config/site'
import { useCvViewer } from '../hooks/useCvViewer'
import { services } from '../data/services'
import { useLanguage } from '../hooks/useLanguage'
import { useContactIntent } from '../hooks/useContactIntent'
import { AvailabilityBadge } from '../components/AvailabilityBadge'
import { MagneticButton } from '../components/MagneticButton'
import { Pending } from '../components/Pending'
import { RevealText } from '../components/RevealText'

type Status = { kind: 'idle' | 'sending' | 'success' | 'error' | 'mailto' | 'invalid'; message?: string }

function BrandGlyph({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path d={path} fill="currentColor" />
    </svg>
  )
}

/** Monograma simple para LinkedIn (la marca ya no está en Simple Icons). */
function InGlyph() {
  return (
    <span className="flex h-4 w-4 items-center justify-center bg-current" aria-hidden="true">
      <span className="font-sans text-[9px] font-bold leading-none text-ink">in</span>
    </span>
  )
}

const inputCls =
  'w-full border-0 border-b border-paper/20 bg-transparent px-0 py-3 text-[15px] text-paper placeholder:text-paper/35 transition-colors focus:border-paper focus:outline-none focus:ring-0'

export function Contact() {
  const { t, l, lang } = useLanguage()
  const { service: intent } = useContactIntent()
  const uid = useId()
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' })
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [copied, setCopied] = useState(false)
  const { openCv } = useCvViewer()

  useEffect(() => {
    if (intent) setForm((f) => ({ ...f, service: intent }))
  }, [intent])

  const canSubmit = Boolean(formEndpoint || contact.email)
  const serviceLabel = (id: string) => {
    const s = services.find((x) => x.id === id)
    return s ? l(s.title) : t.contact.serviceAny
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ kind: 'invalid', message: t.contact.required })
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setStatus({ kind: 'invalid', message: t.contact.invalidEmail })
      return
    }

    if (formEndpoint) {
      setStatus({ kind: 'sending' })
      try {
        const res = await fetch(formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...form, service: serviceLabel(form.service), _subject: `${t.contact.subject} — ${serviceLabel(form.service)}` }),
        })
        // Solo se confirma el envío si el servicio responde correctamente
        if (!res.ok) throw new Error(String(res.status))
        setStatus({ kind: 'success', message: t.contact.success })
        setForm({ name: '', email: '', service: '', message: '' })
      } catch {
        setStatus({ kind: 'error', message: t.contact.error })
      }
      return
    }

    if (contact.email) {
      const subject = `${t.contact.subject} — ${serviceLabel(form.service)}`
      const body = `${form.message}\n\n— ${form.name}\n${form.email}`
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus({ kind: 'mailto', message: t.contact.mailtoOpened })
    }
  }

  const copyEmail = async () => {
    if (!contact.email) return
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      /* el portapapeles no está disponible */
    }
  }

  const channels = [
    { key: 'linkedin', label: 'LinkedIn', href: contact.linkedin, icon: <InGlyph /> },
    { key: 'github', label: 'GitHub', href: contact.github, icon: <BrandGlyph path={siGithub.path} /> },
    { key: 'instagram', label: 'Instagram', href: contact.instagram, icon: <BrandGlyph path={siInstagram.path} /> },
    { key: 'tiktok', label: 'TikTok', href: contact.tiktok, icon: <BrandGlyph path={siTiktok.path} /> },
    { key: 'youtube', label: 'YouTube', href: contact.youtube, icon: <BrandGlyph path={siYoutube.path} /> },
  ]

  return (
    <section id="contact" className="grain relative overflow-hidden bg-ink py-24 text-paper md:py-32" aria-labelledby="contact-title">
      {/* Barra de identidad */}
      <div className="absolute left-0 top-0 h-1 w-full bg-signal" aria-hidden="true" />
      <div className="container-azra relative">
        <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.18em]">
          <span className="bg-signal px-1.5 py-0.5 text-paper">§06</span>
          <span>{t.contact.eyebrow}</span>
          <span className="h-px flex-1 bg-paper/15" />
          <span className="hidden text-mute sm:inline">{lang === 'es' ? 'Hoja' : 'Sheet'} 06/06</span>
        </div>

        <div className="mt-10 grid grid-cols-12 items-end gap-x-6 gap-y-8">
          <RevealText
            key={lang}
            id="contact-title"
            className="display-xl col-span-12 lg:col-span-8"
            lines={[{ text: t.contact.titleA }, { text: t.contact.titleB, className: 'text-mute' }]}
          />
          <div className="col-span-12 lg:col-span-4">
            <p className="max-w-md text-[15px] leading-relaxed text-paper/65">{t.contact.intro}</p>
            <AvailabilityBadge className="mt-6 text-paper" />
          </div>
        </div>

        <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-16">
          {/* Formulario */}
          <form className="col-span-12 lg:col-span-7" onSubmit={onSubmit} noValidate aria-describedby={`${uid}-status`}>
            <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2">
              <label className="block">
                <span className="eyebrow text-mute">{t.contact.name}</span>
                <input className={inputCls} name="name" autoComplete="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </label>
              <label className="block">
                <span className="eyebrow text-mute">{t.contact.email}</span>
                <input className={inputCls} type="email" name="email" autoComplete="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </label>
              <label className="block md:col-span-2">
                <span className="eyebrow text-mute">{t.contact.service}</span>
                <select
                  className={`${inputCls} cursor-pointer appearance-none bg-[length:12px] bg-[right_center] bg-no-repeat [&>option]:bg-ink`}
                  style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23F2F2F0' fill='none' stroke-width='1.5'/%3E%3C/svg%3E\")" }}
                  name="service"
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                >
                  <option value="">{t.contact.serviceAny}</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.number} — {l(s.title)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block md:col-span-2">
                <span className="eyebrow text-mute">{t.contact.message}</span>
                <textarea
                  className={`${inputCls} min-h-[140px] resize-y`}
                  name="message"
                  required
                  placeholder={t.contact.messagePh}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </label>
            </div>

            <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center">
              <MagneticButton type="submit" variant="signal" disabled={!canSubmit || status.kind === 'sending'} icon={<Send size={15} aria-hidden />}>
                {status.kind === 'sending' ? t.contact.sending : formEndpoint ? t.contact.send : t.contact.sendMail}
              </MagneticButton>
              <p className="max-w-sm text-xs leading-relaxed text-paper/50">
                {canSubmit ? (formEndpoint ? null : t.contact.mailtoNote) : t.contact.notConfigured}
              </p>
            </div>

            <div id={`${uid}-status`} aria-live="polite" className="min-h-[2rem]">
              <AnimatePresence mode="wait">
                {status.message && (
                  <motion.p
                    key={status.kind + status.message}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`mt-5 inline-flex items-center gap-2 text-sm ${
                      status.kind === 'success' ? 'text-paper' : status.kind === 'mailto' ? 'text-paper/70' : 'text-[#ff6b73]'
                    }`}
                    role={status.kind === 'error' || status.kind === 'invalid' ? 'alert' : undefined}
                  >
                    {status.kind === 'success' && <Check size={15} aria-hidden />}
                    {status.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>

          {/* Canales directos */}
          <aside className="col-span-12 lg:col-span-4 lg:col-start-9">
            <h3 className="eyebrow mb-4 text-mute">{t.contact.channels}</h3>
            <ul className="border-t border-paper/15">
              {(contact.email || import.meta.env.DEV) && (
              <li className="border-b border-paper/15 py-4">
                {contact.email ? (
                  <div className="flex items-center justify-between gap-3">
                    <a href={`mailto:${contact.email}`} className="break-all font-mono text-base hover:text-signal md:text-lg">
                      {contact.email}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="inline-flex shrink-0 items-center gap-1.5 border border-paper/20 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-widest hover:border-paper"
                    >
                      {copied ? <Check size={12} aria-hidden /> : <Copy size={12} aria-hidden />}
                      {copied ? t.contact.copied : t.contact.copy}
                    </button>
                  </div>
                ) : (
                  <Pending field="contact.email" />
                )}
              </li>
              )}
              {channels.map((c) =>
                c.href ? (
                  <li key={c.key} className="border-b border-paper/15">
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between py-4 transition-colors hover:text-signal">
                      <span className="flex items-center gap-3 text-[15px] font-medium">
                        {c.icon}
                        {c.label}
                      </span>
                      <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                      <span className="sr-only"> ({t.a11y.external})</span>
                    </a>
                  </li>
                ) : import.meta.env.DEV ? (
                  <li key={c.key} className="flex items-center justify-between border-b border-paper/15 py-4">
                    <span className="flex items-center gap-3 text-[15px] text-paper/40">
                      {c.icon}
                      {c.label}
                    </span>
                    <Pending field={`contact.${c.key}`} />
                  </li>
                ) : null,
              )}
              <li className="border-b border-paper/15">
                <button type="button" onClick={openCv} className="group flex w-full items-center justify-between py-4 text-left transition-colors hover:text-signal">
                  <span className="flex items-center gap-3 text-[15px] font-medium">
                    <FileText size={16} aria-hidden />
                    {t.contact.cv}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-paper/40">PDF</span>
                </button>
              </li>
            </ul>

            <h3 className="eyebrow mb-4 mt-12 text-mute">{t.contact.availability}</h3>
            <ul className="space-y-3 text-sm">
              {site.availability.hiring && (
                <li className="flex items-center gap-3">
                  <span className="h-2 w-2 bg-signal" aria-hidden="true" />
                  {t.contact.hiringOpen}
                </li>
              )}
              {site.availability.freelance && (
                <li className="flex items-center gap-3">
                  <span className="h-2 w-2 bg-signal" aria-hidden="true" />
                  {t.contact.freelanceOpen}
                </li>
              )}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
