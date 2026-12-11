import type { Metadata } from "next"
import { CaseStudyShell } from "../../../../components/case-study-shell"
import { EddiCaseStudy } from "../../../../components/eddi-case-study"

export const metadata: Metadata = {
  title: "40% fewer steps from AI match to submission — Adria Meira",
  description: "How I reframed Eddi’s AI grant-matching product into a guided application flow, reducing steps by 40% and building its first design system.",
  alternates: { canonical: "/case-studies/eddi" },
  openGraph: {
    title: "40% fewer steps from AI match to submission — Adria Meira",
    description: "How I reframed Eddi’s AI grant-matching product into a guided application flow, reducing steps by 40% and building its first design system.",
    url: "https://a-meira.com/case-studies/eddi",
    type: "article",
  },
}

export default function EddiCaseStudyPage() {
  return (
    <CaseStudyShell slug="eddi" logo={{ src: "/logos/eddi.svg", href: "https://www.eddifi.ai" }}>
      <EddiCaseStudy />
    </CaseStudyShell>
  )
}
