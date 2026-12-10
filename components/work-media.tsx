"use client"

import Image from "next/image"
import { useSyncExternalStore } from "react"
import styles from "./site-shell.module.css"

const query = "(prefers-reduced-motion: reduce)"

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query)
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}

type WorkMediaProps = {
  poster: string
  alt: string
  video?: string
}

export function WorkMedia({ poster, alt, video }: WorkMediaProps) {
  const reducedMotion = usePrefersReducedMotion()

  if (!video || reducedMotion) {
    return (
      <Image
        className={styles.mediaFill}
        src={poster}
        alt={video ? "" : alt}
        aria-hidden={video ? true : undefined}
        fill
        sizes="(max-width: 700px) 100vw, 640px"
      />
    )
  }

  return (
    <video
      className={styles.mediaFill}
      src={video}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
    />
  )
}
