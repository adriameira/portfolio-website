import Link from "next/link"
import type { ReactNode } from "react"
import { caseStudies, type CaseStudySlug } from "./case-studies"
import { SiteSidebar } from "./site-sidebar"
import shell from "./site-shell.module.css"
import styles from "./case-study-shell.module.css"

export function CaseStudyShell({ slug, children }: { slug: CaseStudySlug; children: ReactNode }) {
  const index = caseStudies.findIndex((study) => study.slug === slug)
  const current = caseStudies[index]
  const previous = caseStudies[(index - 1 + caseStudies.length) % caseStudies.length]
  const next = caseStudies[(index + 1) % caseStudies.length]

  return (
    <div className={shell.shell}>
      <SiteSidebar active="work" caseStudy={slug} />
      <main className={shell.main}>
        <div className={styles.topBar}>
          <h2 className={shell.h2}>
            <Link className={styles.crumbLink} href="/#work">Selected Works</Link>
            <span className={styles.crumbSeparator} aria-hidden="true"> / </span>
            <span className={styles.crumbCurrent} aria-current="page">{current.company}</span>
          </h2>
          <nav className={styles.pager} aria-label="Case study navigation">
            <Link className={styles.pagerButton} href={previous.href} aria-label={`Back to ${previous.company}`}>
              <span aria-hidden="true">&larr;</span> Back
            </Link>
            <Link className={styles.pagerButton} href={next.href} aria-label={`Next: ${next.company}`}>
              Next <span aria-hidden="true">&rarr;</span>
            </Link>
          </nav>
        </div>
        <div className={styles.content}>{children}</div>
      </main>
    </div>
  )
}
