import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { education, extra, harvardFeatures, trainings, workExperience } from "./about-page"
import { LogoStrip } from "./company-logos"
import { StatCounter } from "./stat-counter"
import { WorkMedia } from "./work-media"
import styles from "./site-shell.module.css"

const works = [
  {
    title: "One flow, four currencies, $7M+ deposited",
    description: "Simplified how people move money from their bank to OKX, cutting friction on mobile and web.",
    href: "/case-studies/okx",
    poster: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-AVtArC8xrH48m7m312CRyZSbQbT59R.png",
    alt: "OKX domestic wire transfer screen on a phone",
    video: "/case-studies/okx/okx_video.mp4",
    gif: "/portfolio-thumbnails/okx-thumbnail.gif",
    insetGif: true,
    fit: "contain",
    background: "#bcff2f",
    company: "OKX",
    logo: "/logos/okx.svg",
    logoSize: { width: 120, height: 34 },
  },
  {
    title: "An AI for privacy risk with 78% task success",
    description: "Designed the feature from concept to launch, turning regulation into reviews people can trust and act on.",
    href: "/case-studies/ai-agent",
    poster: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dI4iNNaMPIo51VcfFzQhTzyfJ5Z7mH.png",
    alt: "Pyxos policy risk analysis dashboard displayed on a laptop",
    gif: "/portfolio-thumbnails/pyxos-thumbnail.gif",
    insetGif: true,
    fit: "contain",
    background: "#0684ff",
    company: "Pyxos",
    logo: "/logos/pyxos-hover.svg",
    logoSize: { width: 117, height: 39 },
  },
  {
    title: "Turning AI matches into applications, with 40% fewer steps",
    description: "Led research, prototyped with AI, and built the first design system for Eddi.",
    href: "/case-studies/eddi",
    poster:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-11-09%20at%2022.39.38-57uCM1UNLzYs6jFXGmZ8EmcIGFSbK7.png",
    alt: "Eddi grants dashboard shown on a laptop",
    gif: "/portfolio-thumbnails/eddi-thumbnail.gif",
    insetGif: true,
    fit: "contain",
    background: "#fbdd5d",
    company: "Eddi",
    logo: "/logos/eddi-hover.svg",
    logoSize: { width: 26, height: 26 },
    logoLabel: "Eddi",
  },
]

const civicRows: {
  image: string
  alt: string
  title: string
  body: string
  href?: string
  cropBottom?: boolean
}[] = [
  {
    image: "/civic-thumbnails/taiwan-governance.png",
    alt: "Illustration of colored speech bubbles flowing through a funnel into a document with a check mark",
    title: "Researching participatory governance in Taiwan",
    body: "Field research in Taiwan on how the Ministry of Digital Affairs brings citizens into policymaking. I interviewed government officials and mapped the platforms where the public takes part.",
  },
  {
    image: "/civic-thumbnails/aurora.png",
    alt: "Illustration of colored waves above a setting sun beside a map with location pins and a house",
    title: "Amplifying support for immigrant survivors of DV",
    body: "Capstone, Harvard GSD. A Portuguese-language platform that maps Greater Boston’s existing support services, from emergency shelter to legal help, and explains how to reach them and what rights survivors have.",
  },
  {
    image: "/civic-thumbnails/mit-deeds.png",
    alt: "Illustration of flagged property deeds connected by a dotted line to a bar chart",
    title: "Uncovering patterns of exclusion at MIT",
    body: "I turned an AI that flags racial covenants in property deeds, one at a time, into a dashboard that shows the patterns connecting them. Charting went from hours to seconds.",
    href: "/case-studies/racial-justice",
  },
  {
    image: "/civic-thumbnails/story-swap.png",
    alt: "Illustration of a fan of playing cards beside two chat bubbles",
    title: "Sparking trust between the City of Boston and residents",
    body: "Collaboration with Boston’s Planning Department, community leaders and designers to develop a card game for intergenerational conversations facilitated by the city.",
  },
  {
    image: "/civic-thumbnails/cerro-de-pasco.png",
    alt: "Illustration of a mountain landscape beside a network of connected nodes",
    title: "Engagement strategy for a post-mining city in Peru",
    body: "I led stakeholder mapping with the municipality and connected the city’s Urban Development Plan 2033 to a development framework.",
  },
  {
    image: "/civic-thumbnails/trellick-tower.png",
    alt: "Illustration of a residential tower beside a group of circles around a pill shape",
    title: "Service journey mapping with social housing residents in London",
    body: "I co-designed two days of workshops at Trellick Tower and Edenham Estate, to facilitate the process of a resident led procurement process.",
  },
  {
    image: "/civic-thumbnails/somerville-map.png",
    alt: "Illustration of a grid of colored tiles with a flag beside a bar chart and a speech bubble",
    title: "Mapping Somerville’s immigrant support network",
    body: "Embedded with the City of Somerville’s Office of Immigrant Affairs, I mapped the nonprofits that serve the city’s immigrants. By combining interviews with analysis data, I turned the findings into recommendations for the city.",
  },
  {
    image: "/civic-thumbnails/rio-platform.png",
    alt: "Illustration of a cluster of circles connected by a dotted line to a computer monitor",
    title: "A digital platform to shape policy in Rio de Janeiro",
    body: "I connected in-person meetings with online forums organized by theme and neighborhood. The mayoral program reached the runoff with 40.6% of the vote.",
  },
]

const resumeSections = [
  { title: "Education", entries: education },
  { title: "Work Experience", entries: workExperience },
  { title: "Training", entries: trainings },
  { title: "Extra", entries: extra },
  { title: "Harvard Features", entries: harvardFeatures },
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
        <h2 className={`${styles.h2} ${styles.sectionTitle}`} id="work-title">
          Selected works
        </h2>
        <div className={styles.works}>
          {works.map((work) => (
            <Link key={work.href} href={work.href} className={styles.card}>
              <div
                className={`${styles.media} ${work.fit === "contain" ? styles.mediaContain : ""} ${work.fit === "device" ? styles.mediaDevice : ""}`}
                style={work.background ? { background: work.background } : undefined}
              >
                <WorkMedia poster={work.poster} alt={work.alt} video={work.video} gif={work.gif} insetGif={work.insetGif} />
                <div className={styles.mediaOverlay} aria-hidden="true">
                  {work.logo && work.logoSize ? (
                    <span className={styles.overlayBrand}>
                      <Image
                        className={styles.overlayLogo}
                        src={work.logo}
                        alt=""
                        width={work.logoSize.width}
                        height={work.logoSize.height}
                      />
                      {"logoLabel" in work && work.logoLabel ? (
                        <span className={styles.overlayLabel}>{work.logoLabel}</span>
                      ) : null}
                    </span>
                  ) : (
                    <span className={styles.overlayWordmark}>{work.company}</span>
                  )}
                </div>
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
    <section className={styles.panel} aria-labelledby="civic-section-title">
      <h2 className={`${styles.h2} ${styles.titleAbove} ${styles.sectionTitle}`} id="civic-section-title">
        Civic Design
      </h2>
      <p className={styles.civicContact}>
        Curious about the full story?{" "}
        <a href="mailto:meira.adria@gmail.com">Email me</a> to receive all the details.
      </p>
      <div className={styles.civicCards}>
        {civicRows.map((row) => {
          const content = (
            <>
            <Image
              className={`${styles.civicThumb} ${row.cropBottom ? styles.civicThumbCropBottom : ""}`}
              src={row.image}
              alt={row.alt}
              width={1200}
              height={675}
              sizes="(max-width: 600px) 100vw, 25vw"
            />
            <h3 className={styles.civicCardTitle}>{row.title}</h3>
            <p className={styles.civicCardBody}>{row.body}</p>
            </>
          )
          return row.href ? (
            <Link className={`${styles.civicCard} ${styles.civicCardLink}`} href={row.href} key={row.title}>
              {content}
            </Link>
          ) : (
            <article className={styles.civicCard} key={row.title}>
              {content}
            </article>
          )
        })}
      </div>
    </section>
  )
}

export function AboutPanel() {
  return (
      <section className={styles.panel} aria-labelledby="about-title">
        <h2 className={`${styles.h2} ${styles.titleAbove} ${styles.sectionTitle}`}>About</h2>
      <div className={styles.aboutColumns}>
        <div className={styles.aboutLeft}>
        <div className={styles.aboutHeader}>
          <h1 className={`${styles.h1} ${styles.aboutTitle}`} id="about-title">
            Trust, by design
          </h1>
        </div>
        <div className={styles.aboutCopy}>
          <p>
            I&apos;m a senior product designer with 7+ years designing products where trust is the business problem: money, compliance, AI, and government.
          </p>
          <p>
            At OKX, I designed the fiat deposit template that launched four currencies and brought in $7M+ in Brazil in its first three months. At Pyxos, I took the company&apos;s first AI feature from concept to launch. At Eddi, with no PM, I owned the main product feature end to end, from framing the problem to building the first design system.
          </p>
          <p>
            Trust starts with understanding how people really use a product, not how we assume they do. So I pair business goals with research and use it to make calls I can defend, such as what to build, what to cut, and when to commit.
          </p>
          <p>
            I started in graphic and web design, which still shapes my visual craft, and earned a Master in Design Studies from the Harvard Graduate School of Design. Alongside product work, I&apos;ve designed participatory tools with cities and communities in Brazil, Peru, London and Boston.
          </p>
          <p>
            Outside work, you&apos;ll find me biking, kayaking, or playing tennis and basketball. I also love live music, puzzles and public services.
          </p>
        </div>
      <div className={styles.resume}>
        {resumeSections.map((section) => {
          const titleId = `resume-${section.title.replaceAll(" ", "-")}`
          const entries = (
            <ul className={styles.resumeList}>
              {section.entries.map((entry) => (
                <li className={styles.resumeRow} key={`${entry.period}-${entry.title}-${entry.organization}`}>
                  <span className={styles.resumePeriod}>{entry.period.trim()}</span>
                  <div>
                    <p className={styles.resumeRole}>
                      {entry.href ? (
                        <a href={entry.href} target="_blank" rel="noreferrer">
                          {entry.title.slice(0, entry.title.lastIndexOf(" ") + 1)}
                          <span style={{ whiteSpace: "nowrap" }}>
                            {entry.title.slice(entry.title.lastIndexOf(" ") + 1)}
                            <ArrowUpRight className={styles.resumeOrgArrow} size={12} strokeWidth={2} aria-hidden="true" />
                          </span>
                        </a>
                      ) : (
                        entry.title
                      )}
                    </p>
                    <p className={styles.resumeOrg}>
                      {entry.organizationPrefix ?? "@ "}
                      {entry.organizationHref ? (
                        <a href={entry.organizationHref} target="_blank" rel="noreferrer">
                          {entry.organization}
                          <ArrowUpRight className={styles.resumeOrgArrow} size={12} strokeWidth={2} aria-hidden="true" />
                        </a>
                      ) : (
                        entry.organization
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )

          return (
            <details
              className={styles.resumeAccordion}
              key={section.title}
              id={`${titleId}-section`}
              name="resume-sections"
              open={section.title === "Education" ? true : undefined}
            >
              <summary className={styles.resumeSummary}>
                <span className={styles.resumeTitle} id={titleId}>
                  {section.title}
                </span>
              </summary>
              {entries}
            </details>
          )
        })}
      </div>
        </div>
        <div className={styles.aboutRight}>
          <dl className={styles.stats} id="about-numbers">
            {stats.map((stat) => (
              <div className={styles.stat} key={stat.label}>
                <StatCounter className={styles.statNumber} value={Number(stat.number)} digits={stat.number.length} />
                <dd className={styles.statLabel} style={{ margin: 0 }}>
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
          <div className={styles.photos} id="about-photos">
            <figure className={styles.photo}>
              <div className={styles.photoFrame}>
                <Image
                  src="/about/harvard-commencement.jpg"
                  alt="Adria in graduation regalia beneath the Harvard Veritas banner"
                  fill
                  sizes="(max-width: 950px) 50vw, 20vw"
                />
              </div>
            </figure>
            <figure className={styles.photo}>
              <div className={styles.photoFrame}>
                <Image
                  src="/about/boston-planning.jpg"
                  alt="Adria standing in front of the City of Boston Planning Department sign"
                  fill
                  sizes="(max-width: 950px) 50vw, 20vw"
                />
              </div>
            </figure>
            <figure className={styles.photo}>
              <div className={styles.photoFrame}>
                <Image
                  src="/about/trellick-workshop.jpg"
                  alt="Adria smiling at a table with tender process sheets at a Trellick Tower workshop"
                  style={{ objectPosition: "3% 50%" }}
                  fill
                  sizes="(max-width: 950px) 50vw, 20vw"
                />
              </div>
            </figure>
            <figure className={styles.photo}>
              <div className={styles.photoFrame}>
                <Image
                  src="/about/portrait-cat.jpg"
                  alt="Adria smiling while holding her cat at a desk"
                  style={{ objectPosition: "55% 50%" }}
                  fill
                  sizes="(max-width: 950px) 50vw, 20vw"
                />
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}

const experiments = [
  {
    title: "NYC 311",
    description:
      "An explorer that turns hundreds of thousands of New York City 311 service requests into what residents and city teams need to see: what's emerging, where, and how fast it gets resolved. Built with data expert Dânia Meira.",
  href: "https://civicsense-nyc311.lovable.app/",
    links: [
      { label: "Read the story on Medium", href: "https://medium.com/@adriameira/a-resident-first-nyc-311-open-data-explorer-d012cab972ea" },
    ] as { label: string; href?: string }[],
    media: "/nyc-311-explorer.mp4",
    poster: "/nyc-311-poster.jpg",
    mediaAlt: "NYC 311 Explorer overview with a map of open service requests across New York City and a list of emerging issues",
  },
  {
    title: "Lucas & Davi in the World",
    description:
      "A flag-learning game for children, designed and built with AI. Regional levels, streaks and progress for each player make 195 countries feel achievable. Tested with young users.",
    href: "https://lucas-davi-world.vercel.app",
    links: [
      { label: "Read the story on Medium", href: "https://medium.com/@adriameira/vibe-coding-a-mini-app-for-my-cousins-f81551503772" },
    ] as { label: string; href?: string }[],
    media: "/lucas-davi-world.gif",
    mediaAlt: "Mobile walkthrough of the Lucas & Davi in the World game: start screen, player select, level select and a flag question",
  },
]

const builtWith = [
  { name: "Claude", src: "/logos/tools/claude.svg" },
  { name: "GitHub", src: "/logos/tools/github-white.svg" },
  { name: "Vercel", src: "/logos/tools/vercel-white.svg" },
]

export function AiPanel() {
  return (
    <section className={styles.dashed} aria-labelledby="ai-title">
      <div className={styles.aiHeader}>
        <h2 className={styles.h2} id="ai-title">
          AI Experiments
        </h2>
        <span className={styles.builtWith}>
          Built with
          {builtWith.map((tool) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img className={styles.builtWithLogo} src={tool.src} alt={tool.name} key={tool.name} />
          ))}
        </span>
      </div>
      <div className={styles.experimentCards}>
        {experiments.map((experiment) => (
          <div className={styles.experimentCard} key={experiment.href}>
            <a
              className={styles.experimentLink}
              href={experiment.href}
              target="_blank"
              rel="noopener noreferrer"
            >
            {experiment.media?.endsWith(".mp4") ? (
              <video
                className={styles.experimentMedia}
                src={experiment.media}
                poster={experiment.poster}
                aria-label={experiment.mediaAlt}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
            ) : experiment.media ? (
              <span className={styles.experimentFrame}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={styles.experimentFramedMedia} src={experiment.media} alt={experiment.mediaAlt} />
              </span>
            ) : null}
              <h3 className={styles.civicCardTitle}>{experiment.title}</h3>
            </a>
            <p className={styles.civicCardBody}>{experiment.description}</p>
            <ul className={styles.experimentMeta}>
              {experiment.links.map((link) => (
                <li key={link.label}>
                  {link.href ? (
                    <a href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.label}
                      <ArrowUpRight className={styles.experimentLinkArrow} size={12} strokeWidth={2} aria-hidden="true" />
                    </a>
                  ) : (
                    <span>{link.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
