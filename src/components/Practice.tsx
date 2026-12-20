export function Practice() {
  const steps = [
    { t: 'Comprendre', d: 'Le cours pose les bases scientifiques.' },
    { t: 'Pratiquer', d: 'Atelier ou mise en situation.' },
    { t: 'Recevoir un retour', d: 'Un débrief avec une grille commune.' },
    { t: 'Progresser', d: "On rejoue jusqu'à ce que le geste soit sûr." },
  ]

  const cases = [
    {
      t: "S'entraîner sans risque",
      d: 'Les erreurs se font en salle, pas devant un médecin ou une cliente.',
    },
    {
      t: 'Gagner en aisance',
      d: "Les gestes et les phrases se répètent jusqu'à devenir naturels.",
    },
    {
      t: 'Progresser avec un retour précis',
      d: 'Chaque passage est observé et commenté avec une grille commune.',
    },
  ]

  return (
    <section className="section-pad bg-cream/60" id="pratique" aria-labelledby="t-pratique">
      <div className="container-wrap">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end lg:gap-16">
          <div className="reveal" data-reveal="left">
            <p className="label flex items-center gap-4 text-forest">
              <span className="inline-block h-px w-8 bg-forest/40" aria-hidden="true" />
              La pratique
            </p>
            <h2
              id="t-pratique"
              className="mt-5 text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-ink"
            >
              Chaque notion se travaille{' '}
              <span className="font-serif font-normal italic text-forest">en situation.</span>
            </h2>
            <p className="mt-6 max-w-[480px] text-[17px] leading-[1.85] text-inkSoft">
              En petit groupe, chacun joue tour à tour le professionnel, son interlocuteur et l'observateur.
            </p>
          </div>

          <ol className="grid gap-6 sm:grid-cols-2">
            {steps.map((s, i) => (
              <li
                key={s.t}
                className="reveal border-t border-forest/15 pt-4"
                data-reveal="right"
                data-reveal-delay={String(i * 90)}
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-label text-[11px] font-semibold text-forest/50">0{i + 1}</span>
                  <h3 className="text-[17px] font-bold text-ink">{s.t}</h3>
                </div>
                <p className="mt-2 pl-7 text-[15px] leading-[1.7] text-inkSoft">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 grid items-stretch gap-0 overflow-hidden bg-paper lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="reveal img-reveal relative min-h-[320px] overflow-hidden bg-sage/30">
            <picture>
              <source
                type="image/webp"
                srcSet="/assets/images/simulation-640.webp 640w, /assets/images/simulation-1000.webp 1000w, /assets/images/simulation-1440.webp 1440w"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              <img
                src="/assets/images/simulation-1000.jpg"
                alt="La salle de simulation : rayonnages de produits de soin autour d'une arche verte au logo de l'académie, gondole au centre"
                className="absolute inset-0 h-full w-full object-cover"
                width={1000}
                height={667}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>

          <div className="reveal reveal-delay-1 flex flex-col justify-center p-8 md:p-12 lg:p-14" data-reveal="right">
            <p className="font-label text-[10px] font-semibold uppercase tracking-[0.18em] text-forest/70">
              Le lieu
            </p>
            <h3 className="mt-4 text-[1.8rem] font-extrabold leading-tight tracking-[-0.01em] text-ink md:text-[2.1rem]">
              La salle de simulation
            </h3>
            <p className="mt-4 text-[16px] leading-[1.8] text-inkSoft">
              Aménagée comme un point de vente, elle accueille les mises en situation. Ce qu'elles apportent :
            </p>

            <dl className="mt-8 space-y-6">
              {cases.map((c) => (
                <div key={c.t} className="border-l border-gold/60 pl-5">
                  <dt className="text-[15px] font-semibold text-ink">{c.t}</dt>
                  <dd className="mt-1.5 text-[14px] leading-[1.75] text-inkSoft">{c.d}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-10 border-t border-ink/10 pt-6 text-[14px] leading-[1.8] text-inkSoft">
              <b className="font-semibold text-ink">En fin de formation :</b> un QCM et une mise en situation notée
              avec la même grille. Le certificat de l'académie est délivré à la réussite.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
