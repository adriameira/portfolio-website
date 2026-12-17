export type CaseStudySlug = "eddi" | "ai-agent" | "okx"

export type CaseStudyEntry = {
  slug: CaseStudySlug
  company: string
  href: string
  logo: { src: string; href: string }
  sections: { id: string; label: string }[]
}

export const caseStudies: CaseStudyEntry[] = [
  {
    slug: "eddi",
    company: "Eddi",
    href: "/case-studies/eddi",
    logo: { src: "/logos/eddi.svg", href: "https://www.eddifi.ai" },
    sections: [
      { id: "eddi-story-title", label: "Overview" },
      { id: "eddi-context-title", label: "Context" },
      { id: "eddi-research-title", label: "Research" },
      { id: "eddi-findings-title", label: "Insights" },
      { id: "eddi-framing-title", label: "Criteria" },
      { id: "eddi-flow-title", label: "Low fidelity" },
      { id: "eddi-iterations-title", label: "Iterations 1 to 4" },
      { id: "eddi-foundations-title", label: "Design System" },
      { id: "eddi-result-title", label: "Result" },
    ],
  },
  {
    slug: "ai-agent",
    company: "Pyxos",
    href: "/case-studies/ai-agent",
    logo: { src: "/logos/pyxos-overlay.svg", href: "https://pyxos.ai" },
    sections: [
      { id: "overview-title", label: "Overview" },
      { id: "context-title", label: "Context" },
      { id: "insights-title", label: "Research" },
      { id: "problem-title", label: "Problem Framing" },
      { id: "trust-title", label: "Insights" },
      { id: "iterations-title", label: "Iterations 1 to 5" },
      { id: "cut-title", label: "Trade off" },
      { id: "result-title", label: "Result" },
    ],
  },
  {
    slug: "okx",
    company: "OKX",
    href: "/case-studies/okx",
    logo: { src: "/logos/okx-white.svg", href: "https://www.okx.com" },
    sections: [
      { id: "overview-title", label: "Overview" },
      { id: "okx-context-title", label: "Context" },
      { id: "okx-framing-title", label: "Framing" },
      { id: "okx-problem-title", label: "Problem" },
      { id: "okx-research-title", label: "Research" },
      { id: "okx-collaboration-title", label: "Alignment" },
      { id: "okx-handoff-title", label: "Negotiation" },
      { id: "okx-brazil-title", label: "Localization" },
      { id: "okx-results-title", label: "Result" },
    ],
  },
]
