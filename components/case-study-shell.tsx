import Link from "next/link"
import type { ReactNode } from "react"
import { SiteSidebar } from "./site-sidebar"
import shell from "./site-shell.module.css"
import styles from "./case-study-shell.module.css"

export function CaseStudyShell({ company, children }: { company: string; children: ReactNode }) {
  return (
    <div className={shell.shell}>
      <SiteSidebar active="work" />
      <main className={shell.main}>
        <h2 className={shell.h2}>
          <Link className={styles.crumbLink} href="/#work">Selected Works</Link>
          <span className={styles.crumbSeparator} aria-hidden="true"> / </span>
          <span className={styles.crumbCurrent} aria-current="page">{company}</span>
        </h2>
        <div className={styles.content}>{children}</div>
      </main>
    </div>
  )
}
