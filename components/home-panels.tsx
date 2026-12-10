import Link from "next/link"
import { LogoStrip } from "./company-logos"
import { WorkMedia } from "./work-media"
import styles from "./site-shell.module.css"

const works = [
  {
    title: "40% fewer steps from AI match to submission",
    description: "Redesigned an AI grant matching and built the company's first design system along the way.",
    href: "/case-studies/eddi",
    poster:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-11-09%20at%2022.39.38-57uCM1UNLzYs6jFXGmZ8EmcIGFSbK7.png",
    alt: "Eddi grants dashboard shown on a laptop",
    video: "/case-studies/eddi-home-loop.mp4",
    fit: "contain",
    background: "#f8d755",
  },
  {
    title: "An AI agent for privacy risk with 78% task success",
    description: "Took Pyxos’s first AI feature from concept to launch: a risk-analysis agent for privacy policies.",
    href: "/case-studies/ai-agent",
    poster: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dI4iNNaMPIo51VcfFzQhTzyfJ5Z7mH.png",
    alt: "Pyxos policy risk analysis dashboard displayed on a laptop",
    fit: "contain",
    background: "#0684ff",
  },
  {
    title: "One deposit flow, four currencies, $7M+ in revenue",
    description: "Designed a single, modular deposit flow that launched bank transfers in USD, GBP, EUR, and BRL.",
    href: "/case-studies/okx",
    poster: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-AVtArC8xrH48m7m312CRyZSbQbT59R.png",
    alt: "OKX domestic wire transfer screen on a phone",
    video: "/case-studies/okx/okx_video.mp4",
  },
]

const civicRows = [
  {
    title: "Engagement strategy for a post-mining city in Peru",
    body: "Working with the municipality, I led stakeholder mapping and connected the city’s Urban Development Plan 2033 to a development framework.",
  },
  {
    title: "A game to spark trust between the City of Boston and residents",
    body: "With the Planning Department, community leaders and a historian, my team designed a card game for intergenerational conversations about planning.",
  },
  {
    title: "Service journey mapping with social housing residents in London",
    body: "Two days of workshops at Trellick Tower and Edenham Estate, co-designing a process that gives residents a say in repairs and contractors.",
  },
  {
    title: "A digital platform to shape policy in Rio de Janeiro",
    body: "Connected in-person meetings with online forums by theme and neighborhood. The mayoral program reached the runoff with 40.6% of the vote.",
  },
]

const stats = [
  { number: "05", label: "Startups I've worked with" },
  { number: "06", label: "Years working in intl teams" },
  { number: "07", label: "Political campaigns I've designed" },
  { number: "12", label: "Total years of work experience" },
]

export function WorkPanel() {
  return (
    <>
      <section className={`${styles.panel} ${styles.workPanel}`} aria-labelledby="work-title">
        <h2 className={styles.h2} id="work-title">
          Selected works
        </h2>
        <div className={styles.works}>
          {works.map((work) => (
            <Link key={work.href} href={work.href} className={styles.card}>
              <div
                className={`${styles.media} ${work.fit === "contain" ? styles.mediaContain : ""}`}
                style={work.background ? { background: work.background } : undefined}
              >
                <WorkMedia poster={work.poster} alt={work.alt} video={work.video} />
              </div>
              <div className={styles.cardCopy}>
                <h3 className={styles.cardTitle}>{work.title}</h3>
                <p className={styles.cardText}>{work.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <LogoStrip />
    </>
  )
}

export function CivicPanel() {
  return (
    <section className={styles.panel} aria-labelledby="civic-title">
      <h2 className={styles.h2} id="civic-title">
        Designing with cities, communities &amp; campaigns
      </h2>
      <div className={styles.accordion}>
        {civicRows.map((row) => (
          <details className={styles.item} key={row.title}>
            <summary className={styles.summary}>
              <span>{row.title}</span>
              <svg
                className={styles.plus}
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </summary>
            <p className={styles.itemBody}>{row.body}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function AboutPanel() {
  return (
    <section className={styles.panel} aria-labelledby="about-title">
      <h2 className={styles.h2} id="about-title">
        Oi, I&apos;m Adi!
      </h2>
      <div className={styles.aboutCopy}>
        <p>
          I’m Adria Meira (but please call me Adi!), a Brazilian senior product designer in Boston with 7+ years of
          experience shipping fintech, AI, compliance, and B2B SaaS products. I earned my Master in Design Studies from
          Harvard University.
        </p>
        <p>
          I started in graphic and web design, which gave me a strong visual foundation. Over time, I transitioned into
          product design. I believe research has the ability to give us insights on how products actually work – and,
          therefore, it is my favorite stage of the design process.
        </p>
        <p>
          In my free time I enjoy being outdoors, whether by riding my bike, kayaking, or playing any team sports (such
          as tennis or basketball). I&apos;m also a big fan of live music, puzzles, and public services.
        </p>
      </div>
      <dl className={styles.stats}>
        {stats.map((stat) => (
          <div className={styles.stat} key={stat.label}>
            <dt className={styles.statNumber}>{stat.number}</dt>
            <dd className={styles.statLabel} style={{ margin: 0 }}>
              {stat.label}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function AiPanel() {
  return (
    <section className={styles.dashed} aria-labelledby="ai-title">
      <h2 className={styles.h2} id="ai-title">
        AI Experiments
      </h2>
      <p>Coming soon: prototypes and experiments built with AI.</p>
    </section>
  )
}
