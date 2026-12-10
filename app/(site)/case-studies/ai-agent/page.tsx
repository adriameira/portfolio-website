import type { Metadata } from "next"
import { CaseStudyShell } from "../../../../components/case-study-shell"
import { AiAgentCaseStudy } from "../../../../components/ai-agent-case-study"

export const metadata: Metadata = {
  title: "An AI agent for privacy risk with 78% task success — Adria Meira",
  description:
    "Users asked for an AI to rewrite privacy policies, but research showed trust came first. The AI Compliance Agent analyzes policy risk, explains its scores, and provides actionable insights.",
  alternates: { canonical: "/case-studies/ai-agent" },
  openGraph: {
    title: "An AI agent for privacy risk with 78% task success — Adria Meira",
    description:
      "Users asked for an AI to rewrite privacy policies, but research showed trust came first. The AI Compliance Agent analyzes policy risk, explains its scores, and provides actionable insights.",
    url: "https://a-meira.com/case-studies/ai-agent",
    type: "article",
  },
}

export default function AiAgentPage() {
  return (
    <CaseStudyShell slug="ai-agent">
      <AiAgentCaseStudy />
    </CaseStudyShell>
  )
}
