export type TabId = "about" | "work" | "civic" | "ai"

export const tabs: { id: TabId; label: string; hash: string }[] = [
  { id: "about", label: "About", hash: "about" },
  { id: "work", label: "Selected Works", hash: "work" },
  { id: "civic", label: "Civic Design", hash: "civic" },
  { id: "ai", label: "AI Experiments", hash: "ai" },
]

export const defaultTab: TabId = "work"

export function tabFromHash(hash: string): TabId | null {
  const clean = hash.replace(/^#/, "")
  return tabs.find((tab) => tab.hash === clean)?.id ?? null
}
