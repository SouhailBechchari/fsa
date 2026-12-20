import { PageShell } from '../components/PageShell'
import { PageBanner } from '../components/PageBanner'
import { Founder } from '../components/Founder'

export default function FondatricePage() {
  return (
    <PageShell>
      <PageBanner
        eyebrow="La fondatrice"
        title="Une vision,"
        titleAccent="une expérience."
        description="Découvrez le parcours et l'engagement derrière Forma Santé Académie."
        breadcrumb="La fondatrice"
      />
      <Founder />
    </PageShell>
  )
}
