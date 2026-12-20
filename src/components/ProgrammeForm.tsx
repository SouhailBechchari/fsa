import { useEffect, useMemo, useRef, useState } from 'react'
import { EMAIL, PARCOURS_LABELS, WA_NUMBER, type ParcoursKey } from '../lib/constants'

type Errors = { parcours?: string; nom?: string; telephone?: string; email?: string }

function track(event: string, data: Record<string, string> = {}) {
  const w = window as unknown as { dataLayer?: Array<Record<string, string>> }
  w.dataLayer = w.dataLayer || []
  w.dataLayer.push({ event, ...data })
}

function buildMessage(values: { parcours: string; nom: string; telephone: string; email: string; message: string }) {
  const lines = [
    'Bonjour, je souhaite recevoir le programme.',
    '',
    `Formation : ${values.parcours}`,
    `Nom : ${values.nom}`,
    `Téléphone : ${values.telephone}`,
  ]
  if (values.email.trim()) lines.push(`E-mail : ${values.email.trim()}`)
  if (values.message.trim()) lines.push('', `Message : ${values.message.trim()}`)
  return lines.join('\n')
}

export function ProgrammeForm({ initialParcours = '' }: { initialParcours?: ParcoursKey | '' }) {
  const [parcours, setParcours] = useState<ParcoursKey | ''>(initialParcours)
  const [nom, setNom] = useState('')
  const [telephone, setTelephone] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)
  const [prepared, setPrepared] = useState('')
  const [copied, setCopied] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const afterRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!initialParcours) return
    setParcours(initialParcours)
  }, [initialParcours])

  const waHref = useMemo(() => {
    if (!prepared) return `https://wa.me/${WA_NUMBER}`
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(prepared)}`
  }, [prepared])

  const mailHref = useMemo(() => {
    const subject = encodeURIComponent('Demande de programme – Forma Santé Académie')
    const body = encodeURIComponent(prepared || '')
    return `mailto:${EMAIL}?subject=${subject}&body=${body}`
  }, [prepared])

  const validate = () => {
    const next: Errors = {}
    if (!parcours) next.parcours = 'Veuillez choisir une formation.'
    if (!nom.trim()) next.nom = 'Veuillez indiquer votre nom.'
    if (!telephone.trim()) next.telephone = 'Veuillez indiquer votre numéro de téléphone.'
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "L'adresse e-mail ne semble pas valide."
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    const msg = buildMessage({
      parcours: PARCOURS_LABELS[parcours as ParcoursKey],
      nom: nom.trim(),
      telephone: telephone.trim(),
      email,
      message,
    })
    setPrepared(msg)
    setSent(true)
    track('programme_whatsapp_open', { parcours: parcours || '' })
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
    setTimeout(() => afterRef.current?.focus(), 100)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prepared)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      const ta = document.getElementById('prepared-msg') as HTMLTextAreaElement | null
      if (ta) {
        ta.select()
        document.execCommand('copy')
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }
    }
  }

  return (
    <form className="bg-paper p-7 shadow-soft md:p-10" onSubmit={onSubmit} noValidate>
      <fieldset className="border-0 p-0">
        <legend className="font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/60">
          Formation souhaitée
        </legend>
        <div className="mt-5 space-y-3">
          {(Object.keys(PARCOURS_LABELS) as ParcoursKey[]).map((key) => (
            <label
              key={key}
              className={`flex cursor-pointer items-center gap-4 border px-4 py-3.5 transition-colors ${
                parcours === key ? 'border-forest/40 bg-forest/[0.04]' : 'border-ink/10 hover:border-ink/25'
              }`}
            >
              <input
                type="radio"
                name="parcours"
                value={key}
                checked={parcours === key}
                onChange={() => {
                  setParcours(key)
                  setErrors((p) => ({ ...p, parcours: undefined }))
                }}
                className="h-4 w-4 accent-[#2F5A3C]"
              />
              <span className="text-[15px] text-ink">{PARCOURS_LABELS[key]}</span>
            </label>
          ))}
        </div>
        {errors.parcours && <p className="mt-2 text-[13px] text-[#B85C5C]">{errors.parcours}</p>}
      </fieldset>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="f-nom" className="block text-[14px] font-medium text-ink">Nom et prénom</label>
          <input
            id="f-nom"
            name="nom"
            type="text"
            autoComplete="name"
            value={nom}
            onChange={(e) => { setNom(e.target.value); setErrors((p) => ({ ...p, nom: undefined })) }}
            className={`input-field mt-2 ${errors.nom ? 'error' : ''}`}
            placeholder="Votre nom"
            aria-invalid={!!errors.nom}
          />
          {errors.nom && <p className="mt-2 text-[13px] text-[#B85C5C]">{errors.nom}</p>}
        </div>
        <div>
          <label htmlFor="f-tel" className="block text-[14px] font-medium text-ink">Téléphone</label>
          <input
            id="f-tel"
            name="telephone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={telephone}
            onChange={(e) => { setTelephone(e.target.value); setErrors((p) => ({ ...p, telephone: undefined })) }}
            className={`input-field mt-2 ${errors.telephone ? 'error' : ''}`}
            placeholder="06 00 00 00 00"
            aria-invalid={!!errors.telephone}
          />
          {errors.telephone && <p className="mt-2 text-[13px] text-[#B85C5C]">{errors.telephone}</p>}
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="f-mail" className="block text-[14px] font-medium text-ink">
          E-mail <span className="font-normal text-ink/45">(facultatif)</span>
        </label>
        <input
          id="f-mail"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: undefined })) }}
          className={`input-field mt-2 ${errors.email ? 'error' : ''}`}
          placeholder="vous@exemple.com"
          aria-invalid={!!errors.email}
        />
        {errors.email && <p className="mt-2 text-[13px] text-[#B85C5C]">{errors.email}</p>}
      </div>

      <div className="mt-6">
        <button
          type="button"
          className="text-[14px] font-medium text-forest underline decoration-forest/25 underline-offset-4 transition-colors hover:decoration-forest/60"
          onClick={() => setMoreOpen((v) => !v)}
          aria-expanded={moreOpen}
        >
          {moreOpen ? 'Masquer le message' : 'Ajouter un message'}
        </button>
        {moreOpen && (
          <div className="mt-4">
            <label htmlFor="f-msg" className="block text-[14px] font-medium text-ink">
              Votre message <span className="font-normal text-ink/45">(facultatif)</span>
            </label>
            <textarea
              id="f-msg"
              name="message"
              maxLength={800}
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="input-field mt-2 resize-y border border-ink/15 px-3 py-3 focus:border-forest"
              placeholder="Votre situation, vos disponibilités..."
            />
          </div>
        )}
      </div>

      <p className="mt-8 text-[13px] leading-[1.7] text-ink/55">
        WhatsApp s'ouvre avec votre demande déjà rédigée. Elle nous parvient quand vous l'envoyez.
      </p>

      <div className="mt-6">
        <button type="submit" className="btn-primary">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.42 1.3-1.95 1.34-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.93-4.65-4.11-.14-.18-1.11-1.48-1.11-2.82 0-1.34.7-2 .95-2.27.25-.27.54-.34.72-.34l.52.01c.17.01.39-.06.61.47.23.55.77 1.89.84 2.03.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.28-.12.55.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.34Z" />
          </svg>
          Envoyer sur WhatsApp
        </button>
      </div>

      <p className="mt-5 text-[12px] leading-[1.7] text-ink/45">
        Vos coordonnées servent uniquement à répondre à votre demande.
      </p>

      {sent && (
        <div ref={afterRef} tabIndex={-1} className="mt-8 border border-forest/15 bg-forest/[0.03] p-6 outline-none" aria-live="polite">
          <h3 className="text-[17px] font-bold text-ink">Votre demande est prête dans WhatsApp</h3>
          <p className="mt-2 text-[14px] leading-[1.75] text-inkSoft">
            Elle nous parvient une fois envoyée depuis WhatsApp. Si WhatsApp ne s'est pas ouvert :
          </p>
          <label htmlFor="prepared-msg" className="sr-only">Demande préparée</label>
          <textarea
            id="prepared-msg"
            readOnly
            value={prepared}
            rows={6}
            className="mt-4 w-full resize-y border border-ink/10 bg-paper px-3 py-3 text-[13px] leading-[1.7] text-ink/80"
          />
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-[14px] font-semibold text-paper transition-colors hover:bg-forestDark">
              Ouvrir WhatsApp
            </a>
            <button type="button" onClick={copy} className="inline-flex items-center rounded-full border border-ink/20 px-5 py-2.5 text-[14px] font-semibold text-ink transition-colors hover:border-forest hover:text-forest">
              {copied ? 'Copié !' : 'Copier le texte'}
            </button>
            <a href={mailHref} className="text-[14px] font-medium text-forest underline decoration-forest/25 underline-offset-4 hover:decoration-forest/60">
              Envoyer par e-mail
            </a>
          </div>
        </div>
      )}
    </form>
  )
}
