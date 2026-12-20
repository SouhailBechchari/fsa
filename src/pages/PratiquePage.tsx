import { PageShell } from '../components/PageShell'
import { PageBanner } from '../components/PageBanner'
import { Practice } from '../components/Practice'

export default function PratiquePage() {
  return (
    <PageShell>
      <PageBanner
        eyebrow="La pratique"
        title="Apprendre,"
        titleAccent="puis pratiquer."
        description="Des mises en situation, des exercices concrets et un accompagnement pour prendre confiance avant d'arriver sur le terrain."
        breadcrumb="La pratique"
      />
      <Practice />
    </PageShell>
  )
}
