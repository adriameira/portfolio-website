"use client"

import { AboutPanel, AiPanel, CivicPanel, WorkPanel } from "./home-panels"
import { useHomeTab } from "./site-frame"

export function HomeShell() {
  const active = useHomeTab()

  return (
    <>
      {active === "about" && <AboutPanel />}
      {active === "work" && <WorkPanel />}
      {active === "civic" && <CivicPanel />}
      {active === "ai" && <AiPanel />}
    </>
  )
}
