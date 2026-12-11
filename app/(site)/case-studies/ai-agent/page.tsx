import type { Metadata } from "next"
import { CaseStudyShell } from "../../../../components/case-study-shell"
import { AiAgentCaseStudy } from "../../../../components/ai-agent-case-study"

export const metadata: Metadata = {
  title: "Adria Meira – Senior Product Designer",
  description:
    "Users asked for an AI to rewrite privacy policies, but research showed trust came first. The AI Compliance Agent analyzes policy risk, explains its scores, and provides actionable insights.",
  alternates: { canonical: "/case-studies/ai-agent" },
  openGraph: {
    title: "Adria Meira – Senior Product Designer",
    description:
      "Users asked for an AI to rewrite privacy policies, but research showed trust came first. The AI Compliance Agent analyzes policy risk, explains its scores, and provides actionable insights.",
    url: "https://a-meira.com/case-studies/ai-agent",
    type: "article",
    images: [{ url: "/og/pyxos.png", width: 1280, height: 720, alt: "Pyxos AI Compliance Agent case study" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/pyxos.png"] },
}

export default function AiAgentPage() {
  return (
    <CaseStudyShell slug="ai-agent">
      <AiAgentCaseStudy />
    </CaseStudyShell>
  )
}
