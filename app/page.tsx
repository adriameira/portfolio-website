import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { civicWorks } from "../components/civic-work-data"
import { SiteSidebar } from "../components/site-sidebar"
import styles from "../components/site-shell.module.css"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

type Work = {
  label: string
  title: string
  description: string
  href: string
  thumbnail: string
  thumbnailAlt: string
  background: string
  color: string
  muted: string
}

const eddi: Work = {
  label: "Eddi · Senior Product Designer",
  title: "From \"you're a match\" to \"ready to submit\"",
  description: "Redesigned an AI grant matching and built the company's first design system along the way.",
  href: "/case-studies/eddi",
  thumbnail:
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-11-09%20at%2022.39.38-57uCM1UNLzYs6jFXGmZ8EmcIGFSbK7.png",
  thumbnailAlt: "Eddi grants dashboard shown on a laptop",
  background: "#fbdd5e",
  color: "#141314",
  muted: "#141314",
}

const halfWorks: Work[] = [
  {
    label: "Pyxos · Product Designer",
    title: "Compliance at the speed of AI",
    description: "Took Pyxos’s first AI feature from concept to launch: a risk-analysis agent for privacy policies.",
    href: "/case-studies/ai-agent",
    thumbnail: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dI4iNNaMPIo51VcfFzQhTzyfJ5Z7mH.png",
    thumbnailAlt: "Pyxos policy risk analysis dashboard displayed on a laptop",
    background: "#0684ff",
    color: "#141314",
    muted: "#141314",
  },
  {
    label: "OKX · Product Designer",
    title: "Fiat in, crypto on",
    description: "Designed a single, modular deposit flow that launched bank transfers in USD, GBP, EUR, and BRL.",
    href: "/case-studies/okx",
    thumbnail: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-AVtArC8xrH48m7m312CRyZSbQbT59R.png",
    thumbnailAlt: "OKX domestic wire transfer screen on a phone",
    background: "#262526",
    color: "#f4f4f4",
    muted: "#b8b8b8",
  },
]

const civicDisplay: Record<string, { title: string; place: string }> = {
  "cerro-de-pasco-development-framework": { title: "A development plan for Cerro de Pasco", place: "Peru" },
  "boston-story-swap-civic-engagement": { title: "Story Swap: a civic engagement card game", place: "Boston" },
  "trellick-tower-resident-led-procurement": { title: "A resident-led procurement process", place: "London" },
  "samia-bomfim-participatory-campaign": { title: "A participatory campaign for Brazil’s Congress", place: "São Paulo" },
  "rio-de-janeiro-participatory-platform": { title: "A digital platform to shape policy in Rio", place: "Rio de Janeiro" },
}

const civicRows = civicWorks
  .map((work) => ({
    slug: work.slug,
    year: work.year,
    title: civicDisplay[work.slug]?.title ?? work.title,
    place: civicDisplay[work.slug]?.place ?? work.location,
  }))
  .sort((a, b) => Number(b.year) - Number(a.year))

export default function Home() {
  return (
    <div className={styles.shell}>
      <SiteSidebar />
      <main className={styles.main}>
        <section id="work" aria-labelledby="work-title">
          <div className={styles.sectionHead}>
            <h2 className={styles.h2} id="work-title">
              Selected works
            </h2>
            <p className={styles.sub}>Fintech · AI · Compliance</p>
          </div>
          <div className={styles.workGrid}>
            <Link
              className={`${styles.card} ${styles.cardWide}`}
              href={eddi.href}
              style={{ background: eddi.background, color: eddi.color }}
            >
              <div className={styles.cardCopy}>
                <p className={styles.label} style={{ color: eddi.muted }}>
                  {eddi.label}
                </p>
                <h3 className={styles.cardTitle}>{eddi.title}</h3>
                <p className={styles.cardText}>{eddi.description}</p>
              </div>
              <div className={styles.shotWide}>
                <Image
                  className={styles.shot}
                  src={eddi.thumbnail}
                  alt={eddi.thumbnailAlt}
                  fill
                  sizes="(max-width: 900px) 100vw, 400px"
                />
              </div>
            </Link>
            {halfWorks.map((work) => (
              <Link
                className={`${styles.card} ${styles.cardHalf}`}
                href={work.href}
                key={work.href}
                style={{ background: work.background, color: work.color }}
              >
                <div className={styles.shotHalf}>
                  <Image
                    className={styles.shot}
                    src={work.thumbnail}
                    alt={work.thumbnailAlt}
                    fill
                    sizes="(max-width: 900px) 100vw, 400px"
                  />
                </div>
                <div className={styles.cardCopy}>
                  <p className={styles.label} style={{ color: work.muted }}>
                    {work.label}
                  </p>
                  <h3 className={`${styles.cardTitle} ${styles.cardTitleSmall}`}>{work.title}</h3>
                  <p className={styles.cardText} style={{ color: work.muted }}>
                    {work.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section id="civic" aria-labelledby="civic-title">
          <div className={styles.sectionHead}>
            <h2 className={styles.h2} id="civic-title">
              Civic design &amp; tech
            </h2>
            <p className={styles.sub}>Designing with cities, communities &amp; campaigns</p>
          </div>
          <ul className={styles.civicList}>
            {civicRows.map((row) => (
              <li key={row.slug}>
                <Link className={styles.civicRow} href={`/civic-work/${row.slug}`}>
                  <span className={styles.civicYear}>{row.year}</span>
                  <span className={styles.civicTitle}>{row.title}</span>
                  <span className={styles.civicPlace}>{row.place}</span>
                  <span className={styles.civicArrow} aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <p className={styles.footer}>© 2026 Adria Meira</p>
      </main>
    </div>
  )
}
