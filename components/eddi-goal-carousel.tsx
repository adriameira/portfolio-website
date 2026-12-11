"use client"

import { useCallback, useRef, useState } from "react"
import { ArrowRight, Brain, Layers, MousePointerClick } from "lucide-react"
import styles from "./eddi-case-study.module.css"

const icons = { brain: Brain, click: MousePointerClick, arrow: ArrowRight, layers: Layers }

type Goal = { title: string; copy: string; icon: keyof typeof icons }

export function EddiGoalCarousel({ goals }: { goals: Goal[] }) {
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
        className={styles.goalGrid}
        onScroll={handleScroll}
        role="region"
        aria-roledescription="carousel"
        aria-label="Design goals"
        tabIndex={0}
      >
        {goals.map(({ title, copy, icon }, index) => {
          const Icon = icons[icon]
          return (
          <article
            key={title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${goals.length}`}
          >
            <span className={styles.goalIcon} aria-hidden="true">
              <Icon size={24} strokeWidth={2} />
            </span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
          )
        })}
      </div>
      <div className={styles.goalDots} role="group" aria-label="Choose a design goal">
        {goals.map((goal, index) => (
          <button
            key={goal.title}
            type="button"
            className={styles.goalDot}
            data-active={index === active}
            aria-label={`Show goal ${index + 1}: ${goal.title}`}
            aria-current={index === active}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </div>
  )
}
