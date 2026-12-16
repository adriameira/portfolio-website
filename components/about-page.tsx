import Image from "next/image"
import Link from "next/link"
import { Mail } from "lucide-react"
import { WordRevealObserver } from "./word-reveal"
import { AboutMetrics } from "./about-metrics"
import styles from "./about-page.module.css"

export type ResumeEntry = {
  period: string
  title: string
  organization: string
  organizationPrefix?: string
  href?: string
}

export const education: ResumeEntry[] = [
  {
    period: "May 2026",
    title: "Master in Design Studies",
    organization: "Harvard University Graduate School of Design",
  },
  {
    period: "May 2024",
    title: "Short Course, Civic Design",
    organization: "University College London",
  },
  {
    period: "Aug 2016 ",
    title: "Bachelor of Arts, Communications & Media Studies",
    organization: "Universidade Estadual de Campinas, Brazil",
  },
]

export const workExperience: ResumeEntry[] = [
  {
    period: "2025 - Present",
    title: "Research Assistant, UX & Information Design",
    organization: "Harvard University Graduate School of Design",
  },
  {
    period: "2026",
    title: "Senior Product Designer",
    organization: "Eddi AI",
  },
  {
    period: "2025",
    title: "Researcher",
    organization: "City of Somerville",
  },
  {
    period: "2025",
    title: "Senior Product Designer",
    organization: "IORQ",
  },
  {
    period: "2024 - 2025",
    title: "Research Assistant, Visual Design",
    organization: "Harvard Berkman Klein Center",
  },
  {
    period: "2024",
    title: "UX Designer",
    organization: "Pyxos AI",
  },
  {
    period: "2022 - 2024",
    title: "Product Design Mentor",
    organization: "DesignLab",
  },
  {
    period: "2022",
    title: "Product Design Mentor",
    organization: "Awari",
  },
  {
    period: "2022 - 2024",
    title: "Product Designer",
    organization: "OKX",
  },
  {
    period: "2019 - 2022",
    title: "UX/UI → Product Designer",
    organization: "Cobli",
  },
  {
    period: "2014 - 2019",
    title: "Design Lead, Political Campaigns & Civic Platforms",
    organization: "Political Party",
    organizationPrefix: "",
  },
]

export const trainings: ResumeEntry[] = [
  {
    period: "2025",
    title: "Designing for Local Government",
    organization: "Stanford University",
  },
  {
    period: "2023",
    title: "Successful Stakeholder Relationships\nPersuasive and Emotional Design\nMeasuring UX and ROI",
    organization: "Nielsen Norman Group",
  },
  {
    period: "2021",
    title: "Digital Accessibility",
    organization: "Mergo",
  },
]

export const extra: ResumeEntry[] = [
  {
    period: "2026",
    title: "Co-Chair, Design Research Forum",
    organization: "Harvard University\nGraduate School of Design",
    organizationPrefix: "@\u00a0",
  },
  {
    period: "2025 - 2026",
    title: "Communications Chair, Student Forum",
    organization: "Harvard University\nGraduate School of Design",
    organizationPrefix: "@ ",
  },
  {
    period: "2025 - 2026",
    title: "Curator, Quotes Gallery",
    organization: "Harvard University\nGraduate School of Design",
    organizationPrefix: "@ ",
    href: "https://www.gsd.harvard.edu/2025/11/student-journals-recount-the-gsds-intellectual-history/",
  },
  {
    period: "2025 - 2026",
    title: "Translator (English → Brazilian Portuguese)",
    organization: "Harvard University\nGraduate School of Design",
    organizationPrefix: "@ ",
    href: "https://www.gsd.harvard.edu/2025/09/gsd-public-programs-poster-translation-2025/",
  },
  {
    period: "2025",
    title: "Head of Social Impact",
    organization: "Harvard Brazilian Association of Students and Scholars",
    organizationPrefix: "@ ",
  },
  {
    period: "2025",
    title: "Staff",
    organization: "3rd Harvard x Design Conference",
  },
  {
    period: "2025",
    title: "Staff",
    organization: "Harvard's Afro-Brazilian Religions Lecture",
  },
  {
    period: "2022 - 2024",
    title: "Product Design Mentor",
    organization: "ADPList",
    organizationPrefix: "@",
  },
  {
    period: "2017",
    title: "Graphic Design Volunteer",
    organization: "COP23, United Nations",
    organizationPrefix: "@ ",
  },
]

export const harvardFeatures: ResumeEntry[] = [
  {
    period: "May 2026",
    title: "Aurora at the MDes Open Projects",
    organization: "Harvard GSD: Adria Meira’s Portuguese-language platform for immigrant survivors of domestic violence",
    organizationPrefix: "",
    href: "https://www.instagram.com/p/DYQFmnnn1GG/?img_index=5",
  },
  {
    period: "Apr 2026",
    title: "Meet the 2025–2026 GSD Student Forum",
    organization: "Adria Meira, Communications Chair, Harvard Graduate School of Design Student Forum",
    organizationPrefix: "",
    href: "https://www.instagram.com/p/DXW9oZsDTeP/?img_index=4",
  },
  {
    period: "Nov 2025",
    title: "Student Journals Recount the GSD’s Intellectual History",
    organization: "Harvard GSD: Adria Meira, Quotes Gallery curator",
    organizationPrefix: "",
    href: "https://www.gsd.harvard.edu/2025/11/student-journals-recount-the-gsds-intellectual-history/",
  },
  {
    period: "Oct 2025",
    title: "Video: The Languages of the GSD",
    organization: "Harvard GSD: Adria Meira among the students featured on the multilingual poster project",
    organizationPrefix: "",
    href: "https://www.instagram.com/reel/DQE6TFkjpPj/",
  },
  {
    period: "Sep 2025",
    title: "The GSD Speaks Your Language",
    organization: "Harvard GSD: Adria Meira on translating the public programs poster into Portuguese",
    organizationPrefix: "",
    href: "https://www.gsd.harvard.edu/2025/09/gsd-public-programs-poster-translation-2025/",
  },
  {
    period: "Jan 2025",
    title: "Meet the Brazil GSD Team",
    organization: "Adria Meira, Co-Chair, Brazil GSD, Harvard Graduate School of Design",
    organizationPrefix: "",
    href: "https://www.instagram.com/p/DFb4ruauB7F/?img_index=4",
  },
  {
    period: "Oct 2024",
    title: "Meet the 2024–2025 HBASS Team",
    organization: "Adria Meira, Head of Social Impact (announced as Head of D&I), Harvard Brazilian Association of Students and Scholars",
    organizationPrefix: "",
    href: "https://www.instagram.com/p/DBjhzRApxRo/?img_index=6",
  },
  {
    period: "Profile",
    title: "Adria Meira on Harvard DASH",
    organization: "Harvard Library’s open-access repository",
    organizationPrefix: "",
    href: "https://dash.harvard.edu/entities/person/752afe67-82d3-46d2-b903-d13e895da435",
  },
]

const resumeSections = ["Education", "Work Experience", "Trainings", "Extra", "Harvard Features"].map((title) => ({
  title,
  id: `about-${title.toLowerCase().replaceAll(" ", "-")}`,
}))

function ResumeSection({
  title,
  entries,
}: {
  title: string
  entries: ResumeEntry[]
}) {
  const headingId = `about-${title.toLowerCase().replaceAll(" ", "-")}`

  return (
    <section
      className={styles.resumeSection}
      id={`${headingId}-section`}
      data-appear
      aria-labelledby={headingId}
    >
      <div className={styles.resumeSectionHeading}>
        <h2 id={headingId}>{title}</h2>
      </div>
      <div className={styles.entries}>
        {entries.map((entry) => (
          <article
            className={styles.entry}
            data-appear
            key={`${entry.period}-${entry.title}-${entry.organization}`}
          >
            <p className={styles.period}>{entry.period}</p>
            <div className={styles.entryCopy}>
              <h3>
                {entry.href ? (
                  <a href={entry.href} target="_blank" rel="noreferrer">{entry.title}</a>
                ) : (
                  entry.title
                )}
              </h3>
              <p>{entry.organizationPrefix ?? "@ "}{entry.organization}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function AboutPage() {
  return (
    <div className={`portfolio-page ${styles.page}`}>
      <header className="portfolio-header">
        <Link className="wordmark" href="/" aria-label="Adria Meira, home">
          ADRIA MEIRA
        </Link>
        <nav className="portfolio-nav" aria-label="About, CV and contact navigation">
          <a className="portfolio-nav-about" href="/about" aria-current="page">ABOUT</a>
          <a className="portfolio-nav-cv" href="/adria-meira-cv.pdf" download aria-label="Download Adria Meira CV">CV <svg className="portfolio-nav-download-icon" aria-hidden="true" focusable="false" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 1.75v8.5m0 0 3-3m-3 3-3-3M2.5 10.75v2.75h11v-2.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
          <a className="portfolio-nav-cta" href="mailto:adria_meira@gsd.harvard.edu">CONTACT</a>
        </nav>
      </header>

      <main id="top" className={`portfolio-main ${styles.main}`}>
        <section className={styles.intro} data-appear aria-labelledby="about-title">
          <header className={styles.introHeader}>
            <p className={styles.heroDescriptor}>
              Boston, MA<br />Harvard GSD &apos;26 · Ex-fintech, AI, politics
            </p>
            <div className={styles.introTitleColumn}>
              <h1 id="about-title">Oi, I&apos;m Adria!</h1>
              <nav className={styles.introLinks} aria-label="Contact Adria">
                <a href="mailto:adria_meira@gsd.harvard.edu">
                  <Mail aria-hidden="true" size={15} strokeWidth={2} />
                  E-MAIL
                </a>
                <a
                  href="https://www.linkedin.com/in/adriameira/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className={styles.linkedinMark} aria-hidden="true">in</span>
                  LINKEDIN
                </a>
              </nav>
            </div>
            <div className={styles.introCopy}>
              <p>I’m Adria Meira (but you can call me Adi!), a Brazilian senior product designer in Boston with 7+ years of experience shipping fintech, AI, compliance, and B2B SaaS products. I earned my Master in Design Studies from Harvard University.</p>
              <p>I started in graphic and web design, which gave me a strong visual foundation. Over time, I transitioned into product design. I believe research has the ability to give us insights on how products actually work – and, therefore, it is my favorite stage of the design process.</p>
              <p>In my free time I enjoy being outdoors, whether by riding my bike, kayaking, or playing any team sports (such as tennis or basketball). I&apos;m also a big fan of live music, puzzles, and public services.</p>
                          </div>
          </header>

          <div className={styles.photoGrid} aria-label="Photos from Adria&apos;s life">
            <div className={`${styles.photoColumn} ${styles.firstColumn}`}>
              <figure className={`${styles.photo} ${styles.catPhoto}`}>
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Polaroid%20SX-70%20Format-1-MSYfEWS0W4HMPF2551wLtwgLJDgdpt.png"
                  alt="Adria&apos;s cat relaxing on the floor"
                  fill
                  sizes="(max-width: 760px) 100vw, 33vw"
                />
              </figure>
              <blockquote className={styles.quote}>
                <p>In loving memory of Ted, the cat.</p>
              </blockquote>
            </div>
            <figure className={`${styles.photo} ${styles.adiPhoto}`}>
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_5242-KTZM2qRHj4GCgg6xBPeiMO9EjHs8xg.jpg"
                alt="Adria standing beneath the Harvard University banner"
                fill
                loading="eager"
                sizes="(max-width: 760px) 100vw, 33vw"
              />
            </figure>
            <div className={`${styles.photoColumn} ${styles.lastColumn}`}>
              <div className={styles.outsideCopy}>
                <p>I mentor designers through ADPList, helping them grow their craft, sharpen their storytelling, and navigate their careers.</p>
                <p><a href="https://adplist.org/mentors/adria" target="_blank" rel="noreferrer">Book a time with me →</a></p>
              </div>
              <figure className={`${styles.photo} ${styles.bikePhoto}`}>
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Polaroid%20SX-70%20Format-2-jXkjKfrIhH8EpLxRTlocURSV2g9WOn.png"
                  alt="Adria&apos;s bicycle parked on a wooden dock beside the water"
                  fill
                  sizes="(max-width: 760px) 100vw, 33vw"
                />
              </figure>
            </div>
          </div>

          <AboutMetrics />
        </section>

        <div className={styles.resume}>
          <nav className={styles.subLinks} aria-label="Resume sections">
            {resumeSections.map((section) => (
              <a key={section.id} href={`#${section.id}-section`}>{section.title}</a>
            ))}
          </nav>
          <ResumeSection title="Education" entries={education} />
          <ResumeSection title="Work Experience" entries={workExperience} />
          <ResumeSection title="Trainings" entries={trainings} />
          <ResumeSection title="Extra" entries={extra} />
          <ResumeSection title="Harvard Features" entries={harvardFeatures} />
        </div>
      </main>

      <footer className={`contact-section ${styles.footerNoDivider}`} id="contact" aria-label="Contact and social links">
        <div className="contact-bottomline">
          <nav className="contact-social-links" aria-label="Email and social links">
            <a
              href="mailto:adria_meira@gsd.harvard.edu"
              className="contact-social-link"
              aria-label="Email Adria Meira"
            >
              <Mail aria-hidden="true" size={20} strokeWidth={1.8} />
            </a>
            <a
              href="https://www.linkedin.com/in/adriameira"
              className="contact-social-link"
              aria-label="Adria Meira on LinkedIn"
              target="_blank"
              rel="noreferrer"
            >
              <img src="/logos/linkedin-white.svg" alt="" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </footer>
      <WordRevealObserver />
    </div>
  )
}
