"use client"

import { useState } from "react"
import { Lightbulb } from "lucide-react"
import styles from "./racial-justice-case-study.module.css"

const callouts = [
  {
    text: "The benchmark policy's exact wording, shown as evidence",
    condition: "Decision-making",
  },
  {
    text: "The questions this category was scored against",
    condition: "Consistent outputs",
  },
  {
    text: "Confirm the AI read the right section",
    condition: "Decision-making",
  },
  {
    text: "A thumbs up or down when an output is wrong",
    condition: "Consistent outputs",
  },
]

export function PyxosAnnotatedInsight() {
  const [active, setActive] = useState(0)
  const callout = callouts[active]
  const title = `${callout.condition} insight`

  return (
    <figure className={styles.annotatedInsight}>
      <div key={active} className={styles.annotatedSlide} aria-live="polite">
        <div className={styles.annotatedSlideHeader}>
          <div className={styles.annotatedSlideTitle}>
            <Lightbulb size={20} aria-hidden="true" />
            <h3>{title}</h3>
          </div>
          <span className={styles.annotatedTag}>{title}</span>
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
