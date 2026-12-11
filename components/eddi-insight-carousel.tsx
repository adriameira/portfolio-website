"use client"

import { useCallback, useRef, useState } from "react"
import styles from "./eddi-case-study.module.css"

type Insight = { title: string; copy: string; source: string }

export function EddiInsightCarousel({ insights }: { insights: Insight[] }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  const handleScroll = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    setActive(Math.round(track.scrollLeft / track.clientWidth))
  }, [])

  const goTo = (index: number) => {
    const track = trackRef.current
    if (!track) return
    track.scrollTo({ left: index * track.clientWidth, behavior: "smooth" })
  }

  return (
    <div className={styles.goalCarousel}>
      <div
        ref={trackRef}
        className={styles.insightTrack}
        onScroll={handleScroll}
        role="region"
        aria-roledescription="carousel"
        aria-label="Research insights"
        tabIndex={0}
      >
        {insights.map(({ title, copy, source }, index) => (
          <article
            key={title}
            className={styles.insightSlide}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${insights.length}`}
          >
            <div className={styles.insightHeading}>
              <h3>{title}</h3>
              <p className={styles.insightLabel}>{source}</p>
            </div>
            <p className={styles.insightCopy}>{copy}</p>
          </article>
        ))}
      </div>
      <div className={styles.goalDots} role="group" aria-label="Choose a research insight">
        {insights.map((insight, index) => (
          <button
            key={insight.title}
            type="button"
            className={styles.goalDot}
            data-active={index === active}
            aria-label={`Show insight ${index + 1}: ${insight.title}`}
            aria-current={index === active}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </div>
  )
}
