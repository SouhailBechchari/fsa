export function Founder() {
  const career = [
    {
      when: 'Depuis 2019',
      title: 'Pharmacienne formatrice et marketeuse',
      place: 'Medipro Groupe, laboratoire, Casablanca. Plus de 300 délégués médicaux formés.',
    },
    {
      when: 'Depuis 2019',
      title: 'Conférencière et animatrice de tables rondes',
      place: 'Nutraceutiques, pathologies hivernales, troubles du sommeil.',
    },
    {
      when: '2016 – 2019',
      title: "Pharmacienne responsable d'officine",
      place: 'Deux officines à Casablanca.',
    },
    {
      when: '2018',
      title: 'Docteur en pharmacie',
      place: 'Faculté de médecine et de pharmacie de Casablanca.',
    },
  ]

  return (
    <section
      className="grain section-pad relative overflow-hidden bg-forestDark text-paper"
      id="fondatrice"
      aria-labelledby="t-fondatrice"
    >
      <div className="float-slow pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-gold/5 blur-3xl" aria-hidden="true" />
      <div className="float-slower pointer-events-none absolute bottom-0 left-[10%] h-56 w-56 rounded-full bg-leaf/20 blur-3xl" aria-hidden="true" />

      <div className="container-wrap relative z-10">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-20">
          <div className="reveal" data-reveal="left">
            <p className="label flex items-center gap-4 text-goldLight/90">
              <span className="inline-block h-px w-8 bg-goldLight/50" aria-hidden="true" />
              La fondatrice
            </p>
            <h2
              id="t-fondatrice"
              className="mt-6 text-[clamp(2.2rem,5vw,3.8rem)] font-extrabold leading-[1.05] tracking-[-0.02em]"
            >
              <span className="block">Dr Salma</span>
              <span className="block font-serif font-normal italic text-goldLight">Lyoubi Idrissi</span>
            </h2>
            <p className="mt-6 font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-paper/55">
              Pharmacienne formatrice, fondatrice de Forma Santé Académie
            </p>
            <div className="mt-10 h-px w-16 bg-gold/40" aria-hidden="true" />
            <p className="mt-8 max-w-[480px] text-[17px] leading-[1.9] text-paper/80">
              Elle connaît le produit de santé des deux côtés : en laboratoire, où il est présenté aux professionnels,
              et en officine, où il est conseillé au patient. Les formations sont construites à partir de ces deux réalités.
            </p>
          </div>

          <div className="lg:pt-10">
            <ol className="relative space-y-0" aria-label="Expériences majeures">
              <span className="absolute left-[5.5px] top-2 bottom-2 w-px bg-paper/15" aria-hidden="true" />
              {career.map((item, i) => (
                <li
                  key={i}
                  className="reveal relative grid grid-cols-[72px_1fr] gap-6 pb-10 last:pb-0 sm:grid-cols-[100px_1fr]"
                  data-reveal="blur"
                  data-reveal-delay={String(i * 90)}
                >
                  <div className="relative pt-0.5">
                    <span className="absolute -left-[1.5px] top-[0.45rem] block h-[13px] w-[13px] rounded-full border-2 border-goldLight/70 bg-forestDark" aria-hidden="true" />
                    <span className="block pl-6 font-label text-[10px] font-semibold uppercase tracking-[0.08em] leading-[1.8] text-goldLight/80">
                      {item.when}
                    </span>
                  </div>
                  <div>
                    <p className="text-[17px] font-semibold leading-snug text-paper">{item.title}</p>
                    <p className="mt-2 text-[15px] leading-[1.75] text-paper/65">{item.place}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
