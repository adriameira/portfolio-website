"use client"

import { useState, type ReactNode } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import styles from "./okx-case-study.module.css"

type OkxLocalizationSliderProps = {
  items: ReactNode[]
  label: string
}

export function OkxLocalizationSlider({ items, label }: OkxLocalizationSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const lastIndex = items.length - 1

  function showPrevious() {
    setActiveIndex((index) => (index === 0 ? lastIndex : index - 1))
  }

  function showNext() {
    setActiveIndex((index) => (index === lastIndex ? 0 : index + 1))
  }

  return (
    <div className={styles.localizationSlider} aria-label={label}>
      <div
        className={styles.localizationSlide}
        role="group"
        aria-roledescription="slide"
        aria-label={`${activeIndex + 1} of ${items.length}`}
        aria-live="polite"
      >
        {items[activeIndex]}
      </div>
      <div className={styles.localizationSliderControls}>
        <div className={styles.localizationSliderNavigation}>
          <button
            className={styles.localizationSliderButton}
            type="button"
            onClick={showPrevious}
            aria-label={`Previous ${label.toLowerCase()}`}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            className={styles.localizationSliderButton}
            type="button"
            onClick={showNext}
            aria-label={`Next ${label.toLowerCase()}`}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
          <span className={styles.localizationSliderStatus} aria-hidden="true">
            {activeIndex + 1} / {items.length}
          </span>
        </div>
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
