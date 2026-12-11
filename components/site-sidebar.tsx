"use client"

import { useEffect, useState, type MouseEvent } from "react"
import Link from "next/link"
import { tabs, type TabId } from "./home-tabs"
import { CaseStudyNav } from "./case-study-nav"
import { SocialLinks } from "./social-links"
import type { CaseStudySlug } from "./case-studies"
import styles from "./site-shell.module.css"

type SiteSidebarProps = {
  active?: TabId
  onSelect?: (id: TabId) => void
  caseStudy?: CaseStudySlug
}

export function SiteSidebar({ active, onSelect, caseStudy }: SiteSidebarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [menuOpen])

  function closeMenuOnNavigate(event: MouseEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("a, button")) setMenuOpen(false)
  }

  return (
    <aside className={styles.sidebar}>
      <div>
        <div className={styles.brandRow}>
          <h1 className={styles.name}>Adria Meira</h1>
          <button
            type="button"
            className={styles.menuToggle}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
        <div className={styles.intro}>
          <p>Senior Product Designer</p>
          <p>Harvard University Alumna</p>
          <p>Ex-fintech, AI, and politics</p>
          <p>Available to work 🇺🇸 🇧🇷 🌍</p>
        </div>
        <div
          className={styles.menuBackdrop}
          data-open={menuOpen ? "true" : "false"}
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
        />
        <div
          id="primary-navigation"
          className={styles.navPanel}
          data-open={menuOpen ? "true" : "false"}
          onClick={closeMenuOnNavigate}
        >
          <button type="button" className={styles.drawerClose} aria-label="Close menu">
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          {caseStudy ? (
            <CaseStudyNav slug={caseStudy} />
          ) : (
            <nav className={styles.nav} aria-label="Primary">
              {tabs.map((tab) => {
                const selected = active === tab.id
                const className = `${styles.tab} ${selected ? styles.tabActive : ""}`
                if (onSelect) {
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      className={className}
                      aria-pressed={selected}
                      onClick={() => onSelect(tab.id)}
                    >
                      {tab.label}
                    </button>
                  )
                }
                return (
                  <Link key={tab.id} className={className} href={`/#${tab.hash}`} aria-current={selected ? "page" : undefined}>
                    {tab.label}
                  </Link>
                )
              })}
            </nav>
          )}
        </div>
      </div>
      <SocialLinks className={styles.actions} />
    </aside>
  )
}
