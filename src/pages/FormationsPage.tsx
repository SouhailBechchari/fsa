import { PageShell } from '../components/PageShell'
import { PageBanner } from '../components/PageBanner'
import { Formations } from '../components/Formations'

export default function FormationsPage() {
  return (
    <PageShell>
      <PageBanner
        eyebrow="Nos formations"
        title="Deux parcours,"
        titleAccent="un vrai métier."
        description="Choisissez la formation qui correspond à votre projet : délégué médical ou dermoconseillère. Un apprentissage concret, proche du terrain."
        breadcrumb="Formations"
      />
      <Formations />
    </PageShell>
  )
}
