"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { trackCaseStudy, trackClicks } from "@/lib/analytics-events"

type Gtag = (command: "event", name: string, params: Record<string, string | number>) => void

function getGtag() {
  return (window as Window & { gtag?: Gtag }).gtag
}

function send(name: string, params: Record<string, string | number>) {
  getGtag()?.("event", name, params)
}

export function AnalyticsEvents() {
  const pathname = usePathname()
  const [ready, setReady] = useState(false)

  // Google Analytics loads after the page does, so wait for it.
  useEffect(() => {
    if (getGtag()) {
      setReady(true)
      return
    }
    const poll = window.setInterval(() => {
      if (!getGtag()) return
      window.clearInterval(poll)
      setReady(true)
    }, 250)
    return () => window.clearInterval(poll)
  }, [])

  useEffect(() => (ready ? trackClicks(send) : undefined), [ready])
  useEffect(() => (ready ? trackCaseStudy(pathname, send) : undefined), [ready, pathname])

  return null
}
