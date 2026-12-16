import styles from "./open-to-roles-card.module.css"

export function OpenToRolesCard() {
  return (
    <section className={styles.card} aria-labelledby="open-to-roles-heading">
      <h2 id="open-to-roles-heading" className={styles.heading}>
        Open to new roles
      </h2>
      <p className={styles.body}>Available full-time or contract, authorized in the US and Brazil.</p>
      <div className={styles.actions}>
        <a className={`${styles.button} ${styles.secondary}`} href="/adria-meira-cv.pdf" download aria-label="Download CV">
          <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16" fill="none" width="16" height="16">
            <path d="M8 1.75v8.5m0 0 3-3m-3 3-3-3M2.5 10.75v2.75h11v-2.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          CV
        </a>
        <a className={`${styles.button} ${styles.primary}`} href="mailto:meira.adria@gmail.com" aria-label="Email me">
          <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16" fill="none" width="16" height="16">
            <rect x="1.75" y="3.25" width="12.5" height="9.5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="m2.5 4.5 5.5 4.25L13.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Email
        </a>
      </div>
    </section>
  )
}
