import Link from "next/link"
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react"
import type { ReactNode } from "react"
import { BackToTop } from "./back-to-top"
import { caseStudies, type CaseStudySlug } from "./case-studies"
import shell from "./site-shell.module.css"
import styles from "./case-study-shell.module.css"

export function CaseStudyShell({
  slug,
  logo,
  children,
}: {
  slug: CaseStudySlug
  logo?: { src: string; href: string }
  children: ReactNode
}) {
  const index = caseStudies.findIndex((study) => study.slug === slug)
  const current = caseStudies[index]
  const previous = caseStudies[(index - 1 + caseStudies.length) % caseStudies.length]
  const next = caseStudies[(index + 1) % caseStudies.length]

  return (
    <>
      <div className={styles.topBar}>
          <h2 className={shell.h2}>
            <Link className={styles.crumbLink} href="/#work">Selected Works</Link>
            <span className={styles.crumbSeparator} aria-hidden="true"> /</span>
            {logo ? (
              <a
                className={styles.crumbLogoLink}
                href={logo.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${current.company} website (opens in a new tab)`}
                title="Visit website"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={styles.crumbLogo} src={logo.src} alt={current.company} />
                <ArrowUpRight className={styles.crumbArrow} size={16} aria-hidden="true" />
              </a>
            ) : (
              <span className={styles.crumbCurrent} aria-current="page">{current.company}</span>
            )}
          </h2>
          <nav className={styles.pager} aria-label="Case study navigation">
            <Link className={styles.pagerButton} href={previous.href} aria-label={`Back to ${previous.company}`}>
              <ChevronLeft size={20} aria-hidden="true" />
            </Link>
            <Link className={styles.pagerButton} href={next.href} aria-label={`Next: ${next.company}`}>
              <ChevronRight size={20} aria-hidden="true" />
            </Link>
          </nav>
        </div>
      <div className={styles.content}>{children}</div>
      <BackToTop />
    </>
  )
}
