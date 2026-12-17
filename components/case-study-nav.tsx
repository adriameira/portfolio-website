"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { caseStudies, type CaseStudySlug } from "./case-studies"
import { tabs } from "./home-tabs"
import shell from "./site-shell.module.css"
import styles from "./case-study-shell.module.css"

export function CaseStudyNav({ slug }: { slug: CaseStudySlug }) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const current = caseStudies.find((study) => study.slug === slug)
  const [orderedSections, setOrderedSections] = useState(current?.sections ?? [])
  const stopSettling = useRef<(() => void) | null>(null)

  useEffect(() => () => stopSettling.current?.(), [current])

  useEffect(() => {
    if (!current) return
    setActiveId(null)
    setOrderedSections(current.sections)
    let observer: IntersectionObserver | undefined
    let poll: number | undefined

    const attach = () => {
      const found = current.sections
        .map((section) => ({ section, el: document.getElementById(section.id) }))
        .filter((item): item is { section: (typeof current.sections)[number]; el: HTMLElement } => item.el !== null)
      if (found.length === 0) return false
      // Keep the sidebar in the same order as the content on the page.
      found.sort((a, b) =>
        a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
      )
      const foundIds = new Set(found.map((item) => item.section.id))
      setOrderedSections([
        ...found.map((item) => item.section),
        ...current.sections.filter((section) => !foundIds.has(section.id)),
      ])
      const elements = found.map((item) => item.el)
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
    const heading = document.getElementById(id)
    if (!heading) return
    const target = heading.closest<HTMLElement>("section") ?? heading
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const scroll = () => target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })

    stopSettling.current?.()
    scroll()
    setActiveId(id)

    // Images load as the page scrolls past them and push the section further down,
    // so keep aiming at it until it stops moving or the visitor takes over.
    let lastTop = target.getBoundingClientRect().top
    let stableTicks = 0
    let ticks = 0
    const timer = window.setInterval(() => {
      const top = target.getBoundingClientRect().top
      stableTicks = Math.abs(top - lastTop) < 1 ? stableTicks + 1 : 0
      lastTop = top
      ticks += 1
      if (stableTicks >= 5 || ticks >= 40) {
        stop()
        setActiveId(id)
      } else if (stableTicks > 0) {
        scroll()
      }
    }, 200)
    const inputs = ["wheel", "touchstart", "pointerdown", "keydown"] as const
    const stop = () => {
      window.clearInterval(timer)
      inputs.forEach((type) => window.removeEventListener(type, stop))
      stopSettling.current = null
    }
    inputs.forEach((type) => window.addEventListener(type, stop, { passive: true }))
    stopSettling.current = stop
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
                {orderedSections.map((section) => (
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
