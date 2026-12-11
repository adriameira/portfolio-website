"use client"

import { useState, type ReactNode } from "react"
import styles from "./okx-case-study.module.css"

type OkxLocalizationSliderProps = {
  items: ReactNode[]
  label: string
  fitContent?: boolean
  controlsAtStart?: boolean
  tightControls?: boolean
}

export function OkxLocalizationSlider({
  items,
  label,
  fitContent = false,
  controlsAtStart = false,
  tightControls = false,
}: OkxLocalizationSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className={styles.localizationSlider} aria-label={label}>
      <div
        className={`${styles.localizationSlide} ${fitContent ? styles.localizationSlideFitContent : ""}`}
        role="group"
        aria-roledescription="slide"
        aria-label={`${activeIndex + 1} of ${items.length}`}
        aria-live="polite"
      >
        {items[activeIndex]}
      </div>
      <div
        className={`${styles.localizationSliderControls} ${controlsAtStart ? styles.localizationSliderControlsAtStart : ""} ${tightControls ? styles.localizationSliderControlsTight : ""}`}
      >
        <div className={styles.localizationSliderDots} aria-label={`${label} slides`}>
          {items.map((_, index) => (
            <button
              className={styles.localizationSliderDot}
              key={index}
              type="button"
              aria-label={`Show ${label.toLowerCase()} ${index + 1}`}
              aria-current={activeIndex === index}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
