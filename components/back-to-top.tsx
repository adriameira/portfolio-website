"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUp } from "lucide-react"
import styles from "./case-study-shell.module.css"

const SHOW_AFTER = 600

function getScrollParent(node: HTMLElement | null): HTMLElement | Window {
  let el = node?.parentElement ?? null
  while (el) {
    const { overflowY } = getComputedStyle(el)
    if ((overflowY === "auto" || overflowY === "scroll") && el.scrollHeight > el.clientHeight) return el
    el = el.parentElement
  }
  return window
}

export function BackToTop() {
  const anchor = useRef<HTMLSpanElement>(null)
  const scroller = useRef<HTMLElement | Window | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const target = getScrollParent(anchor.current)
    scroller.current = target
    const read = () => {
      const top = target instanceof Window ? target.scrollY : target.scrollTop
      setVisible(top > SHOW_AFTER)
    }
    read()
    target.addEventListener("scroll", read, { passive: true })
    return () => target.removeEventListener("scroll", read)
  }, [])

  const goTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    scroller.current?.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
  }

  return (
    <>
      <span ref={anchor} hidden />
      <button
        type="button"
        onClick={goTop}
        aria-label="Back to top"
        suppressHydrationWarning
        tabIndex={visible ? 0 : -1}
        className={`${styles.backToTop} ${visible ? styles.backToTopVisible : ""}`}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>
    </>
  )
}
