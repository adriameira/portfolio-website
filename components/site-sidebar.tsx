import Link from "next/link"
import { tabs, type TabId } from "./home-tabs"
import { CaseStudyNav } from "./case-study-nav"
import type { CaseStudySlug } from "./case-studies"
import styles from "./site-shell.module.css"

type SiteSidebarProps = {
  active?: TabId
  onSelect?: (id: TabId) => void
  caseStudy?: CaseStudySlug
}

const aboutSections = [
  { label: "Education", id: "resume-Education-section" },
  { label: "Work Experience", id: "resume-Work-Experience-section" },
  { label: "Training", id: "resume-Training-section" },
  { label: "Extra", id: "resume-Extra-section" },
]

function openAboutSection(id: string) {
  const section = document.getElementById(id)
  if (!(section instanceof HTMLDetailsElement)) return
  section.open = true
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  section.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" })
}

export function SiteSidebar({ active, onSelect, caseStudy }: SiteSidebarProps) {
  return (
    <aside className={styles.sidebar}>
      <div>
        <h1 className={styles.name}>Adria Meira</h1>
        <div className={styles.intro}>
          <p>Senior Product Designer</p>
          <p>Harvard University Alumna</p>
  <p>Ex-fintech, AI, and politics</p>
  <p>🇺🇸 🇧🇷 🌍</p>
  </div>
        {caseStudy ? <CaseStudyNav slug={caseStudy} /> : <nav className={styles.nav} aria-label="Primary">
          {tabs.map((tab) => {
            const selected = active === tab.id
            const className = `${styles.tab} ${selected ? styles.tabActive : ""}`
            if (onSelect) {
              return (
                <div key={tab.id} className={styles.tabGroup}>
                  <button
                    type="button"
                    className={className}
                    aria-pressed={selected}
                    onClick={() => onSelect(tab.id)}
                  >
                    {tab.label}
                  </button>
                  {tab.id === "about" && selected ? (
                    <ul className={styles.subNav} aria-label="About sections">
                      {aboutSections.map((section) => (
                        <li key={section.id}>
                          <button type="button" className={styles.subTab} onClick={() => openAboutSection(section.id)}>
                            {section.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              )
            }
            return (
              <Link key={tab.id} className={className} href={`/#${tab.hash}`} aria-current={selected ? "page" : undefined}>
                {tab.label}
              </Link>
            )
          })}
        </nav>}
      </div>
      <div className={styles.actions}>
        <a
          className={styles.iconButton}
          href="https://www.linkedin.com/in/adriameira"
          target="_blank"
          rel="noreferrer"
          aria-label="Adria Meira on LinkedIn"
        >
          <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
        </a>
        <a
          className={styles.iconButton}
          href="https://medium.com/@adriameira"
          target="_blank"
          rel="noreferrer"
          aria-label="Adria Meira on Medium"
        >
          <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor">
            <ellipse cx="6" cy="12" rx="6" ry="7" />
            <ellipse cx="17" cy="12" rx="3" ry="7" />
            <ellipse cx="23" cy="12" rx="1" ry="7" />
          </svg>
        </a>
        <a className={styles.iconButton} href="mailto:meira.adria@gmail.com" aria-label="Email Adria Meira">
          <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
          </svg>
        </a>
        <a className={styles.iconButton} href="/adria-meira-cv.pdf" download aria-label="Download Adria Meira's CV">
          <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="20" height="20">
            <path d="M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="currentColor" />
            <path
              d="M14 2v6h6M8 13h8M8 17h5"
              fill="none"
              stroke="#262526"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </aside>
  )
}
