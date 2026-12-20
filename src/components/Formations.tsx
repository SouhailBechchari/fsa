import type { ParcoursKey } from '../lib/constants'
import { useTilt } from '../hooks/useTilt'

function programmeLink(key: ParcoursKey) {
  return `/programme/?formation=${key}`
}

const STEPS = ['Se former', 'Pratiquer', 'Obtenir sa certification', 'Réaliser un stage pré-embauche']

function Path({ id, title }: { id: string; title: string }) {
  return (
    <div className="mt-8 border-t border-ink/10 pt-6" aria-labelledby={id}>
      <h4 id={id} className="font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/55">
        {title}
      </h4>
      <ol className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4">
        {STEPS.map((step, i) => (
          <li key={step} className="relative">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-forest/25 font-label text-[11px] font-semibold text-forest">
              {i + 1}
            </span>
            {i < STEPS.length - 1 && (
              <span className="absolute left-10 top-4 hidden h-px w-[calc(100%-1.5rem)] bg-forest/15 sm:block" aria-hidden="true" />
            )}
            <span className="mt-3 block text-[13px] leading-snug text-ink/75">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function Formations() {
  const tiltDelegue = useTilt<HTMLElement>(5)
  const tiltDermo = useTilt<HTMLElement>(5)

  return (
    <section className="section-pad bg-paper" id="formations" aria-labelledby="t-formations">
      <div className="container-wrap">
        <div className="grid gap-8 border-b border-ink/10 pb-14 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-end md:gap-16">
          <div className="reveal" data-reveal="left">
            <p className="label flex items-center gap-4 text-forest">
              <span className="inline-block h-px w-8 bg-forest/40" aria-hidden="true" />
              Les formations
            </p>
            <h2
              id="t-formations"
              className="mt-5 text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-ink"
            >
              Deux métiers, une même{' '}
              <span className="font-serif font-normal italic text-forest">façon d'apprendre.</span>
            </h2>
          </div>
          <p className="reveal reveal-delay-1 max-w-[480px] text-[16px] leading-[1.85] text-inkSoft md:justify-self-end" data-reveal="right">
            Pour qui, pour apprendre quoi, en combien de temps : comparez les deux parcours.
            Le programme détaillé vous est envoyé sur demande.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:gap-10">
          <article
            ref={tiltDelegue}
            className="tilt-card reveal group flex flex-col bg-[#FBF9F5]"
            id="delegue"
            aria-labelledby="t-delegue"
          >
            <div className="img-reveal relative aspect-[4/3] overflow-hidden bg-sage/40">
              <picture>
                <source
                  type="image/webp"
                  srcSet="/assets/images/delegue-560.webp 560w, /assets/images/delegue-1000.webp 1000w"
                  sizes="(max-width: 1024px) 100vw, 46vw"
                />
                <img
                  src="/assets/images/delegue-560.jpg"
                  alt="Un homme en costume échange en souriant avec une femme en blouse blanche qui tient une tablette"
                  className="h-full w-full object-cover"
                  width={560}
                  height={373}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <span className="absolute left-5 top-5 bg-paper/90 px-3 py-1.5 font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-forest backdrop-blur-sm">
                4 à 6 mois
              </span>
            </div>

            <div className="flex flex-1 flex-col p-7 md:p-9">
              <p className="font-label text-[10px] font-semibold uppercase tracking-[0.18em] text-forest/70">Parcours 01</p>
              <h3 id="t-delegue" className="mt-3 text-[2rem] font-extrabold leading-tight tracking-[-0.01em] text-ink md:text-[2.2rem]">
                Délégué médical
              </h3>
              <p className="mt-3 max-w-[440px] text-[16px] leading-[1.75] text-inkSoft">
                Présenter les produits d'un laboratoire aux médecins et aux pharmaciens.
              </p>

              <ul className="mt-8 space-y-4">
                {[
                  { b: 'Comprendre', t: "l'anatomie, la physiologie et l'action des médicaments." },
                  { b: 'Structurer', t: "une visite, de l'accroche à la conclusion." },
                  { b: 'Répondre', t: 'avec précision à un professionnel de santé.' },
                ].map((s) => (
                  <li key={s.b} className="flex gap-4 text-[15px] leading-[1.7] text-inkSoft">
                    <span className="mt-[0.6em] h-px w-5 flex-shrink-0 bg-gold" aria-hidden="true" />
                    <span>
                      <b className="font-semibold text-ink">{s.b}</b> {s.t}
                    </span>
                  </li>
                ))}
              </ul>

              <Path id="p-delegue" title="Votre parcours pour devenir délégué médical" />

              <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-ink/10 pt-6">
                <p className="text-[14px] text-inkSoft">
                  <span className="font-label text-[10px] uppercase tracking-[0.14em] text-ink/45">Durée</span>
                  <span className="ml-3 text-[17px] font-semibold text-ink">4 à 6 mois</span>
                </p>
                <a href={programmeLink('delegue')} className="btn-primary">
                  Recevoir le programme
                </a>
              </div>

              <details className="accordion mt-6 border-t border-ink/10 pt-5">
                <summary className="flex items-center justify-between gap-4 py-1 text-[15px] font-semibold text-ink transition-colors hover:text-forest">
                  <span>Voir le contenu de la formation</span>
                  <span className="accordion-icon flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink/60" aria-hidden="true">
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <div className="accordion-body">
                  <div>
                    <ul className="flex flex-wrap gap-2 pt-5 pb-1">
                      {['Anatomie', 'Physiologie', 'Sémiologie', 'Pharmacologie', 'Marketing', 'Techniques de vente', 'Préparation du portfolio'].map((chip) => (
                        <li key={chip} className="rounded-full border border-ink/10 bg-paper px-4 py-2 text-[13px] text-inkSoft">
                          {chip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </details>
            </div>
          </article>

          <article
            ref={tiltDermo}
            className="tilt-card reveal reveal-delay-1 group flex flex-col bg-[#FBF9F5]"
            id="dermo"
            aria-labelledby="t-dermo"
          >
            <div className="img-reveal relative aspect-[4/3] overflow-hidden bg-sage/40">
              <picture>
                <source
                  type="image/webp"
                  srcSet="/assets/images/dermo-560.webp 560w, /assets/images/dermo-900.webp 900w"
                  sizes="(max-width: 1024px) 100vw, 46vw"
                />
                <img
                  src="/assets/images/dermo-560.jpg"
                  alt="Une jeune femme en blouse blanche tient un flacon devant un rayon de soins et regarde l'objectif"
                  className="h-full w-full object-cover"
                  width={560}
                  height={448}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <span className="absolute left-5 top-5 bg-paper/90 px-3 py-1.5 font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-forest backdrop-blur-sm">
                3 mois
              </span>
            </div>

            <div className="flex flex-1 flex-col p-7 md:p-9">
              <p className="font-label text-[10px] font-semibold uppercase tracking-[0.18em] text-forest/70">Parcours 02</p>
              <h3 id="t-dermo" className="mt-3 text-[2rem] font-extrabold leading-tight tracking-[-0.01em] text-ink md:text-[2.2rem]">
                Dermoconseillère
              </h3>
              <p className="mt-3 max-w-[440px] text-[16px] leading-[1.75] text-inkSoft">
                Conseiller en soin de la peau, en pharmacie ou en parapharmacie. Pour débuter ou déjà en poste.
              </p>

              <ul className="mt-8 space-y-4">
                {[
                  { b: 'Comprendre', t: 'la peau et la composition des produits.' },
                  { b: 'Construire', t: 'un conseil et une routine adaptés à chaque cliente.' },
                  { b: 'Orienter', t: 'vers un médecin quand la situation le demande.' },
                ].map((s) => (
                  <li key={s.b} className="flex gap-4 text-[15px] leading-[1.7] text-inkSoft">
                    <span className="mt-[0.6em] h-px w-5 flex-shrink-0 bg-gold" aria-hidden="true" />
                    <span>
                      <b className="font-semibold text-ink">{s.b}</b> {s.t}
                    </span>
                  </li>
                ))}
              </ul>

              <Path id="p-dermo" title="Votre parcours pour devenir dermoconseillère" />

              <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-ink/10 pt-6">
                <p className="text-[14px] text-inkSoft">
                  <span className="font-label text-[10px] uppercase tracking-[0.14em] text-ink/45">Durée</span>
                  <span className="ml-3 text-[17px] font-semibold text-ink">3 mois</span>
                </p>
                <a href={programmeLink('dermo')} className="btn-primary">
                  Recevoir le programme
                </a>
              </div>

              <details className="accordion mt-6 border-t border-ink/10 pt-5">
                <summary className="flex items-center justify-between gap-4 py-1 text-[15px] font-semibold text-ink transition-colors hover:text-forest">
                  <span>Voir le contenu de la formation</span>
                  <span className="accordion-icon flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink/60" aria-hidden="true">
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <div className="accordion-body">
                  <div>
                    <ol className="space-y-3 pt-5 pb-1">
                      {[
                        'La peau et les produits',
                        'Acné, taches, peaux sensibles, vieillissement',
                        'Protection solaire et routine',
                        'Capillaire et cheveux',
                        'Vente et mise en pratique',
                      ].map((item, i) => (
                        <li key={item} className="flex gap-4 text-[14px] leading-[1.7] text-inkSoft">
                          <span className="font-label text-[11px] font-semibold text-forest/60">{String(i + 1).padStart(2, '0')}</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </details>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
