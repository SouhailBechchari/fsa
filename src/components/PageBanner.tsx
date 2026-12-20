import { Marquee } from './Marquee'

type Props = {
  eyebrow: string
  title: string
  titleAccent?: string
  description: string
  breadcrumb: string
}

export function PageBanner({ eyebrow, title, titleAccent, description, breadcrumb }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-forestDark text-paper">
      <div className="pointer-events-none absolute -right-20 -top-24 h-[420px] w-[420px] rounded-full border border-goldLight/15" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-4 -top-8 h-[300px] w-[300px] rounded-full border border-goldLight/10" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 left-[8%] h-56 w-56 rounded-full bg-leaf/10 blur-3xl" aria-hidden="true" />

      <div className="container-wrap relative z-10 pb-14 pt-[calc(var(--header-h)+3.5rem)] md:pb-20 md:pt-[calc(var(--header-h)+5.5rem)]">
        <nav aria-label="Fil d'Ariane" className="flex items-center gap-3 text-[12px] text-paper/60">
          <a href="/" className="transition-colors hover:text-goldLight">Accueil</a>
          <span aria-hidden="true">/</span>
          <span className="text-paper/85">{breadcrumb}</span>
        </nav>

        <p className="label mt-10 flex items-center gap-4 text-goldLight/90">
          <span className="inline-block h-px w-8 bg-goldLight/60" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="mt-6 max-w-[900px] text-[clamp(2.2rem,5.5vw,4.2rem)] font-extrabold leading-[1.06] tracking-[-0.02em]">
          {title}{' '}
          {titleAccent ? <span className="font-serif font-normal italic text-goldLight">{titleAccent}</span> : null}
        </h1>
        <p className="mt-6 max-w-[640px] text-[17px] leading-[1.8] text-paper/82 md:text-[19px]">
          {description}
        </p>
      </div>

      <Marquee
        items={[eyebrow, 'Forma Santé Académie', 'Casablanca', 'Apprendre · Pratiquer · Progresser']}
        variant="dark"
        speed={38}
        separator={<span className="text-goldLight/70" aria-hidden="true">✦</span>}
      />
    </section>
  )
}
