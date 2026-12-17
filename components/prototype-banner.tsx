import { ArrowUpRight, MousePointerClick } from "lucide-react"
import styles from "./prototype-banner.module.css"

type PrototypeBannerProps = {
  /** Address of the prototype on its own, such as /prototypes/eddi.html */
  href: string
}

/** Introduces an embedded prototype. Place it right above the prototype's frame. */
export function PrototypeBanner({ href }: PrototypeBannerProps) {
  return (
    <div className={styles.prototypeBanner}>
      <MousePointerClick className={styles.icon} aria-hidden="true" size={24} strokeWidth={1.8} />
      <div className={styles.text}>
        <strong>Interact with the prototype below</strong>
        <span>Designed in Figma, prototyped in Claude</span>
        <a className={styles.link} href={href} target="_blank" rel="noopener">
          Open in a new tab
          <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.8} />
        </a>
      </div>
    </div>
  )
}
