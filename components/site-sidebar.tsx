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
          <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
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
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
        </a>
      </div>
    </aside>
  )
}
