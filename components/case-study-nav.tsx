"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { caseStudies, type CaseStudySlug } from "./case-studies"
import { tabs } from "./home-tabs"
import shell from "./site-shell.module.css"
import styles from "./case-study-shell.module.css"

export function CaseStudyNav({ slug }: { slug: CaseStudySlug }) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const current = caseStudies.find((study) => study.slug === slug)

  useEffect(() => {
    if (!current) return
    setActiveId(null)
    let observer: IntersectionObserver | undefined
    let poll: number | undefined

    const attach = () => {
      const elements = current.sections
        .map((section) => document.getElementById(section.id))
        .filter((el): el is HTMLElement => el !== null)
      if (elements.length === 0) return false
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((entry) => entry.isIntersecting)
          if (visible.length > 0) {
            visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
            setActiveId(visible[0].target.id)
          }
        },
        { rootMargin: "-15% 0px -70% 0px" },
      )
      elements.forEach((el) => observer?.observe(el))
      return true
    }

    if (!attach()) {
      // The panel may still be streaming in while the sidebar stays mounted.
      poll = window.setInterval(() => {
        if (attach()) window.clearInterval(poll)
      }, 250)
    }
    return () => {
      observer?.disconnect()
      if (poll) window.clearInterval(poll)
    }
  }, [current])

  function scrollToSection(id: string) {
    const target = document.getElementById(id)
    if (!target) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
    setActiveId(id)
  }

  return (
    <nav className={shell.nav} aria-label="Primary">
      {tabs.map((tab) => {
        const selected = tab.id === "work"
        return (
          <div key={tab.id} className={styles.navGroup}>
            <Link
              className={`${shell.tab} ${selected ? shell.tabActive : ""}`}
              href={`/#${tab.hash}`}
              aria-current={selected ? "page" : undefined}
            >
              {selected && current ? `${tab.label} / ${current.company}` : tab.label}
            </Link>
            {selected && current ? (
              <ul className={styles.subList}>
                {current.sections.map((section) => (
                  <li key={section.id}>
                    <button
                      type="button"
                      className={`${styles.subLink} ${activeId === section.id ? styles.subLinkActive : ""}`}
                      onClick={() => scrollToSection(section.id)}
                    >
                      {section.label}
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        )
      })}
    </nav>
  )
}
