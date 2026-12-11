"use client"

import { useState } from "react"
import { Lightbulb } from "lucide-react"
import styles from "./racial-justice-case-study.module.css"

const callouts = [
  {
    title: "Show the evidence",
    text: "Each insight quotes the benchmark policy's exact language.",
  },
  {
    title: "Show the criteria",
    text: "Each category lists the questions it was scored against.",
  },
  {
    title: "Check what the AI read",
    text: "Users confirm the AI analyzed the right section of their policy.",
  },
  {
    title: "Flag wrong answers",
    text: "A thumbs up or down on every output, so errors get caught and fixed.",
  },
]

export function PyxosAnnotatedInsight() {
  const [active, setActive] = useState(0)
  const callout = callouts[active]
  const title = callout.title

  return (
    <figure className={styles.annotatedInsight}>
      <div key={active} className={styles.annotatedSlide} aria-live="polite">
        <div className={styles.annotatedSlideHeader}>
          <div className={styles.annotatedSlideTitle}>
            <Lightbulb size={20} aria-hidden="true" />
            <h3>{title}</h3>
          </div>
        </div>
        <p className={styles.annotatedSlideText}>{callout.text}</p>
      </div>
      <div className={styles.annotatedDots} role="group" aria-label="Choose an insight">
        {callouts.map((item, index) => (
          <button
            key={item.text}
            type="button"
            className={styles.annotatedDot}
            data-active={index === active}
            aria-label={`Show insight ${index + 1}`}
            aria-current={index === active}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </figure>
  )
}
