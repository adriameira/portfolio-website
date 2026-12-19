import styles from "./about-page.module.css"

export type ResumeEntry = {
  period: string
  title: string
  organization: string
  organizationPrefix?: string
  href?: string
  organizationHref?: string
}

export const education: ResumeEntry[] = [
  {
    period: "May 2026",
    title: "Master in Design Studies",
    organization: "Harvard University Graduate School of Design",
    organizationHref: "https://gsd.harvard.edu/offices-and-facilities/advanced-studies-programs/programs/design-studies",
  },
  {
    period: "May 2024",
    title: "Short Course, Civic Design",
    organization: "University College London",
    organizationHref: "https://ucl.ac.uk/short-courses/search-courses/civic-design",
  },
  {
    period: "Aug 2016 ",
    title: "Bachelor of Arts, Communications & Media Studies",
    organization: "Universidade Estadual de Campinas, Brazil",
    organizationHref: "https://iar.unicamp.br/en/undergraduate/undergraduate-in-multimedia",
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
    title: "Research Assistant, UX & DataViz",
    organization: "Harvard University Graduate School of Design",
    organizationHref: "https://gsd.harvard.edu",
  },
  {
    period: "2026",
    title: "Senior Product Designer",
    organization: "Eddi AI",
    organizationHref: "https://eddifi.ai",
  },
  {
    period: "2025",
    title: "Design Research Intern",
    organization: "City of Somerville",
    organizationHref: "https://somervillema.gov/departments/health-and-human-services/immigrant-advancement",
  },
  {
    period: "2025",
    title: "Senior Product Designer",
    organization: "IORQ",
    organizationHref: "https://iorq.com.br",
  },
  {
    period: "2024 - 2025",
    title: "Research Assistant, Visual Design",
    organization: "Harvard Berkman Klein Center",
    organizationHref: "https://cyber.harvard.edu",
  },
  {
    period: "2024",
    title: "UX Designer",
    organization: "Pyxos AI",
    organizationHref: "https://pyxos.ai",
  },
  {
    period: "2022 - 2024",
    title: "Product Design Mentor",
    organization: "DesignLab",
    organizationHref: "https://designlab.com",
  },
  {
    period: "2022",
    title: "Product Design Mentor",
    organization: "Awari",
    organizationHref: "https://linkedin.com/school/awari/home",
  },
  {
    period: "2022 - 2024",
    title: "Product Designer",
    organization: "OKX",
    organizationHref: "https://okx.com",
  },
  {
    period: "2019 - 2022",
    title: "UX/UI → Product Designer",
    organization: "Cobli",
    organizationHref: "https://www.cobli.co",
  },
  {
    period: "2014 - 2019",
    title: "Design Lead, Political Campaigns & Civic Platforms",
    organization: "Political Party",
    organizationHref: "https://psol50.org.br",
    organizationPrefix: "",
  },
]

export const trainings: ResumeEntry[] = [
  {
    period: "2025",
    title: "Designing for Local Government",
    organization: "Stanford University",
    organizationHref: "https://dschool.stanford.edu/events/design-local-government",
  },
  {
    period: "2023",
    title: "Successful Stakeholder Relationships\nPersuasive and Emotional Design\nMeasuring UX and ROI",
    organization: "Nielsen Norman Group",
    organizationHref: "https://nngroup.com",
  },
  {
    period: "2021",
    title: "Digital Accessibility",
    organization: "Mergo",
    organizationHref: "https://mergo.com.br",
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
    title: "Head of D&I",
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
    organization: "Adria Meira, Head of D&I, Harvard Brazilian Association of Students and Scholars",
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
