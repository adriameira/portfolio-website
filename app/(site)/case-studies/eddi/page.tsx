import type { Metadata } from "next"
import { CaseStudyShell } from "../../../../components/case-study-shell"
import { EddiCaseStudy } from "../../../../components/eddi-case-study"

export const metadata: Metadata = {
  title: "Adria Meira – Senior Product Designer",
  description: "How I reframed Eddi’s AI grant-matching product into a guided application flow, reducing steps by 40% and building its first design system.",
  alternates: { canonical: "/case-studies/eddi" },
  openGraph: {
    title: "Adria Meira – Senior Product Designer",
    description: "How I reframed Eddi’s AI grant-matching product into a guided application flow, reducing steps by 40% and building its first design system.",
    url: "https://a-meira.com/case-studies/eddi",
    type: "article",
    images: [{ url: "/og/eddi.png", width: 1280, height: 720, alt: "Eddi grant-matching case study" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/eddi.png"] },
}

export default function EddiCaseStudyPage() {
  return (
    <CaseStudyShell slug="eddi">
      <EddiCaseStudy />
    </CaseStudyShell>
  )
}
