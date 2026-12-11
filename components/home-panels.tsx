import Image from "next/image"
import Link from "next/link"
import { education, extra, trainings, workExperience } from "./about-page"
import { LogoStrip } from "./company-logos"
import { WorkMedia } from "./work-media"
import styles from "./site-shell.module.css"

const works = [
  {
    title: "Turning AI matches into applications, with 40% fewer steps",
    description: "Led research, prototyped with AI, and built Eddi's first design system to simplify grant applications end to end.",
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
  {
    title: "An AI agent for privacy risk with 78% task success",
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
    title: "One deposit flow, four currencies, $7M+ in revenue",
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

const resumeSections = [
  { title: "Education", entries: education },
  { title: "Work Experience", entries: workExperience },
  { title: "Trainings", entries: trainings },
  { title: "Extra", entries: extra },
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
    <section className={styles.panel} aria-labelledby="civic-title">
      <h2 className={`${styles.h2} ${styles.titleAbove}`}>Civic Design</h2>
      <h1 className={styles.h1} id="civic-title">
        Designing with cities, communities &amp; campaigns
      </h1>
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
      <h2 className={`${styles.h2} ${styles.titleAbove}`}>About</h2>
      <div className={styles.aboutHeader}>
        <h1 className={styles.h1} id="about-title">
          Oi, I&apos;m Adi!
        </h1>
        <p className={styles.aboutDescriptor}>Boston, MA · Harvard GSD &apos;26 · Ex-fintech, AI, politics</p>
        <nav className={styles.aboutLinks} aria-label="Contact Adi">
          <a href="mailto:adria_meira@gsd.harvard.edu">E-mail</a>
          <a href="https://www.linkedin.com/in/adriameira/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </nav>
      </div>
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
      <div className={styles.photos}>
        <figure className={styles.photo}>
          <div className={styles.photoFrame}>
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Polaroid%20SX-70%20Format-1-MSYfEWS0W4HMPF2551wLtwgLJDgdpt.png"
              alt="Adi's cat relaxing on the floor"
              fill
              sizes="(max-width: 700px) 100vw, 30vw"
            />
          </div>
          <figcaption>In loving memory of Ted, the cat.</figcaption>
        </figure>
        <figure className={styles.photo}>
          <div className={styles.photoFrame}>
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_5242-KTZM2qRHj4GCgg6xBPeiMO9EjHs8xg.jpg"
              alt="Adi standing beneath the Harvard University banner"
              fill
              sizes="(max-width: 700px) 100vw, 30vw"
            />
          </div>
        </figure>
        <figure className={styles.photo}>
          <div className={styles.photoFrame}>
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Polaroid%20SX-70%20Format-2-jXkjKfrIhH8EpLxRTlocURSV2g9WOn.png"
              alt="Adi's bicycle parked on a wooden dock beside the water"
              fill
              sizes="(max-width: 700px) 100vw, 30vw"
            />
          </div>
        </figure>
      </div>
      <div className={styles.aboutCopy}>
        <p>
          I mentor designers through ADPList, helping them grow their craft, sharpen their storytelling, and navigate
          their careers.{" "}
          <a className={styles.aboutInline} href="https://adplist.org/mentors/adria" target="_blank" rel="noreferrer">
            Book a time with me →
          </a>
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
      <div className={styles.resume}>
        {resumeSections.map((section) => (
          <section key={section.title} aria-labelledby={`resume-${section.title.replaceAll(" ", "-")}`}>
            <h3 className={styles.resumeTitle} id={`resume-${section.title.replaceAll(" ", "-")}`}>
              {section.title}
            </h3>
            <ul className={styles.resumeList}>
              {section.entries.map((entry) => (
                <li className={styles.resumeRow} key={`${entry.period}-${entry.title}-${entry.organization}`}>
                  <span className={styles.resumePeriod}>{entry.period.trim()}</span>
                  <div>
                    <p className={styles.resumeRole}>{entry.title}</p>
                    <p className={styles.resumeOrg}>
                      {entry.organizationPrefix ?? "@ "}
                      {entry.organization}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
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
