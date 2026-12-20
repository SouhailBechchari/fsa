import { PageShell } from '../components/PageShell'
import { PageBanner } from '../components/PageBanner'
import { Access } from '../components/Access'

export default function AccesPage() {
  return (
    <PageShell>
      <PageBanner
        eyebrow="Accès"
        title="Nous trouver,"
        titleAccent="facilement."
        description="Toutes les informations pour nous contacter ou venir à l'académie au Capital Office Center, Casablanca."
        breadcrumb="Accès"
      />
      <Access />
    </PageShell>
  )
}
