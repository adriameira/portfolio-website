import Image from "next/image"
import Link from "next/link"
import { Mail } from "lucide-react"
import { WordRevealObserver } from "./word-reveal"
import {
  OkxBrazilSection,
  OkxCollaborationSection,
  OkxContextSection,
  OkxHandoffSection,
  OkxResearchSection,
  OkxResultsSection,
} from "./okx-case-study-sections"
import { ToolLogos } from "./tool-logos"
import styles from "./racial-justice-case-study.module.css"
import okxStyles from "./okx-case-study.module.css"

const projectDetails = [
  { label: "Role", value: "Product Designer " },
  { label: "Tools", value: <ToolLogos tools={["Figma"]} /> },
  {
    label: "Team",
    value: "01 Content Designer, 02 PMs, 08 Engineers",
  },
]

const contributions = [
  "Rewrote the PRD's problem statement with the PM around four outcomes, expansion, Okcoin migration, competitiveness and one consistent fiat experience.",
  "Designed one modular deposit template that adapts to each country's payment method and bank-detail conventions, launching four currencies without restarting the design.",
  {
    lead: "Set up and ran the convergence process that aligned four designers on shared patterns, such as one success screen across buy, sell, deposit and withdraw.",
    continuation: "Won a closing screen and a guidance page the MVP didn't require, working with the content designer, to reduce drop-off at the bank transfer, the step OKX can't control.",
  },
  "Made the case for Brazil's Pix MVP against two competing positions, using QR expiry and a market analysis of ID-mismatch fees. My proposal shipped.",
]

export function OkxCaseStudy() {
  return (
    <div className={`portfolio-page ${styles.caseStudyPage}`}>
      <header className="portfolio-header">
        <Link className="wordmark" href="/" aria-label="Adria Meira, home">
          ADRIA MEIRA
        </Link>
        <nav className="portfolio-nav" aria-label="About, CV and contact navigation">
          <a className="portfolio-nav-about" href="/#about">ABOUT</a>
          <a className="portfolio-nav-cv" href="/adria-meira-cv.pdf" download aria-label="Download Adria Meira CV">CV <svg className="portfolio-nav-download-icon" aria-hidden="true" focusable="false" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 1.75v8.5m0 0 3-3m-3 3-3-3M2.5 10.75v2.75h11v-2.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
          <a className="portfolio-nav-cta" href="mailto:adria_meira@gsd.harvard.edu">CONTACT</a>
        </nav>
      </header>
      <main className={styles.caseStudyMain} id="top">
        <section className={styles.hero} data-appear aria-labelledby="okx-title">
      <ul className={styles.heroChips} aria-label="Project themes">
        {["FINTECH", "END-TO-END OWNERSHIP", "LOCALIZATION", "DESIGN SYSTEMS"].map((chip) => (
          <li key={chip} className={styles.heroChip}>{chip}</li>
        ))}
      </ul>
      <h1 className={styles.heroTitle} id="okx-title">
            One flow, four currencies, $7M+ deposited
          </h1>
      <div className={styles.heroIntro}>
        <p>
          When crypto exchanges Okcoin and OKX merged, OKX needed a way for
          users to deposit traditional currency. I led the design of that
          deposit experience. It had to be a single global template that could
          launch in any new country the moment OKX got a license, and work for
          users who were about to lose the exchange they knew.
        </p>
      </div>
        </section>

        <section className={styles.overview} data-appear aria-labelledby="overview-title">
          <div className={styles.sectionHeading}>
            <h2 id="overview-title">Overview</h2>
          </div>
          <div className={styles.story}>
            <div className={styles.storySummary}>
              <p className={styles.eyebrow}>Overview</p>
              <h2>I designed OKX’s fiat deposit experience from scratch.</h2>
              <p className={styles.storyLead}>
                When Okcoin merged into OKX, OKX had no bank deposit flow of its own. I designed its first one, building on Okcoin&apos;s flow. It launched bank transfers in US dollars, British pounds and euros on one modular template, then Brazil&apos;s Pix. We later localized it for Turkey and Australia too.
              </p>
              <div data-project-frame>
              <dl className={styles.projectMeta}>
                {projectDetails.map((detail) => (
                  <div key={detail.label}>
                    <dt>{detail.label}</dt>
                    <dd>{detail.value}</dd>
                  </div>
                ))}
              </dl>
              <div className={styles.contributions}>
                <h3>My contributions</h3>
                <ul>
                  {contributions.map((contribution) =>
                    typeof contribution === "string" ? (
                      <li key={contribution}>{contribution}</li>
                    ) : (
                      <li key={contribution.lead}>
                        {contribution.lead}
                        <p>{contribution.continuation}</p>
                      </li>
                    ),
                  )}
                </ul>
              </div>
              <div className={okxStyles.impactCallout}>
                <p className={okxStyles.impactLabel}>Impact</p>
                <ul>
                  <li>$20M+ deposited in Europe in the first three months</li>
                  <li>$7M+ deposited in Brazil in the first three months</li>
                </ul>
              </div>
              </div>
            </div>
          </div>

        </section>

        <OkxContextSection />

        <OkxResearchSection />
        <OkxCollaborationSection />
        <OkxHandoffSection />
        <OkxBrazilSection />
        <OkxResultsSection />
      </main>

      <footer className="contact-section" id="contact" aria-label="Contact and social links">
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
              <span className="contact-linkedin-mark" aria-hidden="true">in</span>
            </a>
          </nav>
        </div>
      </footer>
      <WordRevealObserver />
    </div>
  )
}
