"use client"

import { useEffect, useState, type MouseEvent } from "react"
import Link from "next/link"
import { tabs, type TabId } from "./home-tabs"
import { CaseStudyNav } from "./case-study-nav"
import { SocialLinks } from "./social-links"
import { OpenToRolesCard } from "./open-to-roles-card"
import type { CaseStudySlug } from "./case-studies"
import { AboutNavList } from "./about-nav-list"
import groupStyles from "./case-study-shell.module.css"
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
      <div className={styles.brandBlock}>
        <div className={styles.brandRow}>
          <h1 className={styles.name}>
            <Link
              href="/#work"
              style={{ color: "inherit", textDecoration: "none" }}
              onClick={() => onSelect?.("work")}
            >
              Adria Meira
            </Link>
          </h1>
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
          <p>Fintech, Govtech &amp; AI</p>
          <p>Harvard GSD &apos;26</p>
          <p>🇺🇸 🇧🇷 🌍</p>
        </div>
        <div
          className={styles.menuBackdrop}
          data-open={menuOpen ? "true" : "false"}
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
          suppressHydrationWarning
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
                const control = onSelect && tab.id === "about" ? (
                  // A real link so crawlers and "open in new tab" reach /about; a plain click opens the panel.
                  <a
                    className={className}
                    href="/#about"
                    aria-current={selected ? "true" : undefined}
                    onClick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
                      event.preventDefault()
                      onSelect(tab.id)
                    }}
                  >
                    {tab.label}
                  </a>
                ) : onSelect ? (
                  <button
                    type="button"
                    className={className}
                    aria-pressed={selected}
                    onClick={() => onSelect(tab.id)}
                  >
                    {tab.label}
                  </button>
                ) : (
                  <Link className={className} href={`/#${tab.hash}`} aria-current={selected ? "page" : undefined}>
                    {tab.label}
                  </Link>
                )
                return (
                  <div key={tab.id} className={groupStyles.navGroup}>
                    {control}
                    {tab.id === "about" && selected ? <AboutNavList /> : null}
                  </div>
                )
              })}
            </nav>
          )}
        </div>
      </div>
      <div className={styles.footer}>
        <OpenToRolesCard />
        <SocialLinks className={styles.actions} />
      </div>
    </aside>
  )
}
