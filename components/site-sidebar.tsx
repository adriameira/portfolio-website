import Link from "next/link"
import styles from "./site-shell.module.css"

export function SiteSidebar() {
  return (
    <aside className={styles.sidebar}>
      <div>
        <h1 className={styles.name}>Adi Meira</h1>
        <div className={styles.intro}>
          <p>Senior Product Designer</p>
          <p>Harvard University Alumna</p>
          <p>Available to work in the US, Brazil, and worldwide</p>
        </div>
        <nav className={styles.nav} aria-label="Primary">
          <Link className={styles.navLink} href="/about">
            About
          </Link>
          <Link className={styles.navLink} href="/ai-experiments">
            AI Experiments
          </Link>
        </nav>
      </div>
      <div className={styles.actions}>
        <a className={styles.cv} href="/adria-meira-cv.pdf" download aria-label="Download Adria Meira CV">
          <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 1.75v8.5m0 0 3-3m-3 3-3-3M2.5 10.75v2.75h11v-2.75"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          CV
        </a>
        <a className={styles.iconButton} href="mailto:meira.adria@gmail.com" aria-label="Email Adi Meira">
          <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
            <rect x="2" y="4" width="20" height="16" rx="2" fill="currentColor" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" fill="none" stroke="#262526" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <a
          className={styles.iconButton}
          href="https://www.linkedin.com/in/adriameira"
          target="_blank"
          rel="noreferrer"
          aria-label="Adi Meira on LinkedIn"
        >
          <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect x="2" y="9" width="4" height="12" />
            <circle cx="4" cy="4" r="2" />
          </svg>
        </a>
      </div>
    </aside>
  )
}
