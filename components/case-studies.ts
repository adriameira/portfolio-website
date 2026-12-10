export type CaseStudySlug = "eddi" | "ai-agent" | "okx"

export type CaseStudyEntry = {
  slug: CaseStudySlug
  company: string
  href: string
  sections: { id: string; label: string }[]
}

export const caseStudies: CaseStudyEntry[] = [
  {
    slug: "eddi",
    company: "Eddi",
    href: "/case-studies/eddi",
    sections: [
      { id: "eddi-story-title", label: "Overview" },
      { id: "eddi-context-title", label: "Context" },
      { id: "eddi-research-title", label: "Research" },
      { id: "eddi-findings-title", label: "Findings" },
      { id: "eddi-framing-title", label: "Framing" },
      { id: "eddi-flow-title", label: "User flow" },
      { id: "eddi-iterations-title", label: "Iterations" },
      { id: "eddi-foundations-title", label: "Design system" },
      { id: "eddi-result-title", label: "Result" },
    ],
  },
  {
    slug: "ai-agent",
    company: "Pyxos",
    href: "/case-studies/ai-agent",
    sections: [
      { id: "overview-title", label: "Overview" },
      { id: "context-title", label: "Context" },
      { id: "insights-title", label: "Research" },
      { id: "iterations-title", label: "Design" },
      { id: "result-title", label: "Result" },
    ],
  },
  {
    slug: "okx",
    company: "OKX",
    href: "/case-studies/okx",
    sections: [
      { id: "overview-title", label: "Overview" },
      { id: "okx-context-title", label: "Context" },
      { id: "okx-problem-title", label: "Problem" },
      { id: "okx-handoff-title", label: "Handoff" },
      { id: "okx-research-title", label: "Research" },
      { id: "okx-collaboration-title", label: "Pattern" },
      { id: "okx-brazil-title", label: "Brazil" },
      { id: "okx-results-title", label: "Results" },
    ],
  },
]
