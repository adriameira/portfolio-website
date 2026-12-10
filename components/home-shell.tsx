"use client"

import { useCallback, useEffect, useState } from "react"
import { AboutPanel, AiPanel, CivicPanel, WorkPanel } from "./home-panels"
import { defaultTab, tabFromHash, tabs, type TabId } from "./home-tabs"
import { SiteSidebar } from "./site-sidebar"
import styles from "./site-shell.module.css"

export function HomeShell() {
  const [active, setActive] = useState<TabId>(defaultTab)

  useEffect(() => {
    const syncFromHash = () => setActive(tabFromHash(window.location.hash) ?? defaultTab)
    syncFromHash()
    window.addEventListener("hashchange", syncFromHash)
    window.addEventListener("popstate", syncFromHash)
    return () => {
      window.removeEventListener("hashchange", syncFromHash)
      window.removeEventListener("popstate", syncFromHash)
    }
  }, [])

  const select = useCallback((id: TabId) => {
    const hash = tabs.find((tab) => tab.id === id)?.hash ?? "work"
    if (window.location.hash !== `#${hash}`) {
      window.history.pushState(null, "", `#${hash}`)
    }
    setActive(id)
    window.scrollTo({ top: 0 })
  }, [])

  return (
    <div className={styles.shell}>
      <SiteSidebar active={active} onSelect={select} />
      <main className={styles.main}>
        {active === "about" && <AboutPanel />}
        {active === "work" && <WorkPanel />}
        {active === "civic" && <CivicPanel />}
        {active === "ai" && <AiPanel />}
      </main>
    </div>
  )
}
