"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowDown } from "lucide-react"

type EddiResultCounterProps = {
  value: number
  suffix?: string
  showArrow?: boolean
  minDigits?: number
  label?: string
}

export function EddiResultCounter({
  value,
  suffix = "%",
  showArrow = true,
  minDigits = 1,
  label,
}: EddiResultCounterProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(value)
      return
    }

    let frame = 0
    const run = () => {
      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min(Math.max(now - start, 0) / 1200, 1)
        setCount(Math.round(value * (1 - (1 - progress) ** 3)))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        run()
      },
      { threshold: 0.25 },
    )
    observer.observe(element)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])

  const display = String(count).padStart(minDigits, "0")
  const finalDisplay = String(value).padStart(minDigits, "0")

  return (
    <strong ref={ref}>
      <span className="sr-only">{label ?? `${finalDisplay}${suffix} fewer steps`}</span>
      <span aria-hidden="true" style={{ display: "inline-flex", alignItems: "center", gap: "0.08em" }}>
        {showArrow ? <ArrowDown strokeWidth={2.5} style={{ width: "0.8em", height: "0.8em" }} /> : null}
        {display}
        {suffix}
      </span>
    </strong>
  )
}
