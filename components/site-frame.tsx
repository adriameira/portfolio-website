"use client"

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react"
import { usePathname } from "next/navigation"
import { caseStudies, type CaseStudySlug } from "./case-studies"
import { defaultTab, tabFromHash, tabs, type TabId } from "./home-tabs"
import { SiteSidebar } from "./site-sidebar"
import { SocialLinks } from "./social-links"
import styles from "./site-shell.module.css"

const HomeTabContext = createContext<TabId>(defaultTab)

export function useHomeTab() {
  return useContext(HomeTabContext)
}

function caseStudyFromPath(pathname: string): CaseStudySlug | undefined {
  return caseStudies.find((study) => study.href === pathname)?.slug
}

export function SiteFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const caseStudy = caseStudyFromPath(pathname)
  const [homeTab, setHomeTab] = useState<TabId>(defaultTab)

  useEffect(() => {
    if (!isHome) return
    const sync = () => setHomeTab(tabFromHash(window.location.hash) ?? defaultTab)
    sync()
    const timeout = window.setTimeout(sync, 0)
    window.addEventListener("hashchange", sync)
    window.addEventListener("popstate", sync)
    return () => {
      window.clearTimeout(timeout)
      window.removeEventListener("hashchange", sync)
      window.removeEventListener("popstate", sync)
    }
  }, [isHome, pathname])

  const select = useCallback((id: TabId) => {
    const hash = tabs.find((tab) => tab.id === id)?.hash ?? "work"
    if (window.location.hash !== `#${hash}`) {
      window.history.pushState(null, "", `#${hash}`)
    }
    setHomeTab(id)
    window.scrollTo({ top: 0 })
  }, [])

  let active: TabId = homeTab
  if (caseStudy) active = "work"
  else if (pathname.startsWith("/ai-experiments")) active = "ai"

  return (
    <div className={styles.shell}>
      <SiteSidebar active={active} onSelect={isHome ? select : undefined} caseStudy={caseStudy} />
      <main className={styles.main} data-case-study={caseStudy ? "" : undefined}>
        <HomeTabContext.Provider value={homeTab}>{children}</HomeTabContext.Provider>
      </main>
      <footer className={styles.mobileFooter}>
        <SocialLinks className={styles.footerActions} />
      </footer>
    </div>
  )
}
