import { PageShell } from '../components/PageShell'
import { PageBanner } from '../components/PageBanner'
import { FAQ } from '../components/FAQ'

export default function QuestionsPage() {
  return (
    <PageShell>
      <PageBanner
        eyebrow="Questions"
        title="Vos questions,"
        titleAccent="en clair."
        description="Les réponses aux questions les plus fréquentes sur les formations, les horaires, les tarifs et l'inscription."
        breadcrumb="Questions"
      />
      <FAQ />
    </PageShell>
  )
}
