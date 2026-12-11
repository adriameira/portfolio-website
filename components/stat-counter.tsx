"use client"

import { useCallback, useEffect, useRef, useState } from "react"

type StatCounterProps = {
  value: number
  className?: string
  digits?: number
}

export function StatCounter({ value, className, digits = 2 }: StatCounterProps) {
  const ref = useRef<HTMLElement | null>(null)
  const frame = useRef(0)
  const [count, setCount] = useState(value)

  const run = useCallback(() => {
    cancelAnimationFrame(frame.current)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(value)
      return
    }
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - start) / 1200, 1)
      setCount(Math.round(value * (1 - (1 - progress) ** 3)))
      if (progress < 1) frame.current = requestAnimationFrame(tick)
    }
    setCount(0)
    frame.current = requestAnimationFrame(tick)
  }, [value])

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        run()
      },
      { threshold: 0.4 },
    )
    observer.observe(element)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame.current)
    }
  }, [run])

  const formatted = String(count).padStart(digits, "0")

  return (
    <dt ref={ref} className={className} onMouseEnter={run}>
      <span className="sr-only">{String(value).padStart(digits, "0")}</span>
      <span aria-hidden="true">{formatted}</span>
    </dt>
  )
}
