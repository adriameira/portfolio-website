import { MousePointerClick } from "lucide-react"
import styles from "./prototype-banner.module.css"

/** Introduces an embedded prototype. Place it right above the prototype's frame. */
export function PrototypeBanner() {
  return (
    <div className={styles.prototypeBanner}>
      <MousePointerClick className={styles.icon} aria-hidden="true" size={24} strokeWidth={1.8} />
      <span>
        <strong>Interact with the prototype below</strong>
        <br />
        Designed in Figma, prototyped in Claude
      </span>
    </div>
  )
}
