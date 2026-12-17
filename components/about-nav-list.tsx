"use client"

import { useEffect, useState } from "react"
import styles from "./case-study-shell.module.css"

export const aboutSections = [
  { id: "resume-Education-section", label: "Education" },
  { id: "resume-Work-Experience-section", label: "Work Experience" },
  { id: "resume-Training-section", label: "Training" },
  { id: "resume-Extra-section", label: "Extra" },
  { id: "resume-Harvard-Features-section", label: "Harvard Features" },
]

export function AboutNavList() {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    let observer: IntersectionObserver | undefined
    let poll: number | undefined

    const attach = () => {
      const elements = aboutSections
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
      poll = window.setInterval(() => {
        if (attach()) window.clearInterval(poll)
      }, 250)
    }
    return () => {
      observer?.disconnect()
      if (poll) window.clearInterval(poll)
    }
  }, [])

  function scrollToSection(id: string) {
    const target = document.getElementById(id)
    if (!target) return
    if (target instanceof HTMLDetailsElement) {
      document
        .querySelectorAll<HTMLDetailsElement>("details[name='resume-sections']")
        .forEach((item) => {
          if (item !== target) item.open = false
        })
      target.open = true
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
    setActiveId(id)
  }

  return (
    <ul className={styles.subList}>
      {aboutSections.map((section) => (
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
  )
}
