"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Eye, LockKeyhole, Mail, ShieldCheck, UsersRound } from "lucide-react"
import { IterationTabs } from "./iteration-accordion"
import { WordRevealObserver } from "./word-reveal"
import { ToolLogos } from "./tool-logos"
import { PyxosAnnotatedInsight } from "./pyxos-annotated-insight"
import styles from "./racial-justice-case-study.module.css"

const contributions = [
  "Took Pyxos's first AI feature from concept to launch as its only product designer.",
  "Found that trust, not capability, was the gate on adoption, through 10+ interviews with policy owners and a benchmark of action-led products. Proposed three conditions for trust, drawn from UX research, which the team adopted as the bar for every design decision.",
  "Split the work into what could ship now and a vision for a dashboard across compliance documents, after ideation with Product, Data and Design leadership.",
  "When the PM cut AI editing to protect the MVP, redirected the design toward explainability.",
]

const problemLayers = [
  {
    label: "For users",
    icon: UsersRound,
    copy: "every policy went through slow, siloed review loops, and one regulatory change could ripple into dozens of documents.",
  },
  {
    label: "For the product",
    icon: Eye,
    copy: "an AI score on its own wouldn't be acted on, or trusted, by the compliance officers accountable for the result.",
  },
  {
    label: "For Pyxos",
    icon: ShieldCheck,
    copy: "without trust, even a sophisticated AI feature would fail to win adoption or retain users, and the company's core bet rested on it.",
  },
]

const insights = [
  {
    title: "Siloed drafting cycles",
    copy: "Legal requirements, internal governance, and approval chains mean every policy goes through several drafts and reviews across teams.",
  },
  {
    title: "Regulatory cascade",
    copy: "Privacy policies are root documents. One regulatory change ripples into dozens of others.",
  },
]

const benchmarkFindings = [
  {
    title: "A sense of urgency",
    copy: "A score or a meter tells users at a glance how much is at stake, which makes acting now feel worth it.",
  },
]

const trustConditions = [
  {
    icon: ShieldCheck,
    title: "Consistent outputs",
    copy: "The same policy should always get the same reading. Variability undermines the tool’s legitimacy.",
  },
  {
    icon: UsersRound,
    title: "Decision-making",
    copy: "Compliance officers stay the decision-makers. The AI shows how it reached each conclusion so users can question it, not just accept it.",
  },
  {
    icon: LockKeyhole,
    title: "Security",
    copy: "Privacy policies contain sensitive operational detail, so users need to know how their documents are stored and used.",
  },
]

const iterationRounds = [
  {
    label: "Round 1",
    title: "A report of its own",
    copy: "I pulled the analysis into a dedicated Policy Risk Analysis page. It had an overall score with a percentile against other companies, scores per category, and actionable insights that quoted the exact sentence in the user’s policy that needed work. Feedback pushed in two directions: merge the blocks into one view of tasks per category, and let each insight jump to the matching part of the document. ",
    src: "/case-studies/pyxos-round-2.webp",
    alt: "Round 1 wireframe: policy risk report with an analysis sidebar and category improvements",
    width: 1280,
    height: 950,
  },
  {
    label: "Round 2",
    title: "Cutting the document view",
    copy: "After PM and Design feedback, we agreed that changing the document itself took too much bandwidth for the MVP, so the document view was removed. The page would now focus on the overview and insights, with export instead of editing.",
    src: "/case-studies/pyxos-round-3.svg",
    alt: "Round 2 wireframe: policy overview and insights without an in-document editor",
    width: 1280,
    height: 832,
  },
  {
    label: "Round 3",
    title: "Borrowing from credit scores",
    copy: "Credit scores became our reference for an overall risk profile: a single number for how exposed you are. Clicking a category filtered the insights to match. After ideation with Product, Data and Design leadership, I split the work into two tracks: a vision for a dashboard across compliance documents, and what we could ship now.",
    src: "/case-studies/pyxos-round-4.svg",
    alt: "Round 3 wireframe: compliance dashboard and policy risk analysis",
    width: 1280,
    height: 900,
  },
  {
    label: "Round 4",
    title: "Letting users choose the benchmark",
    copy: "Comparison came back, with the user in control this time. Users picked the companies they wanted to be measured against or uploaded a competitor’s policy. Each insight showed the benchmark policy’s exact language as evidence. Now, users could also provide feedback to the feature, giving a thumbs up or down whether the output was accurate.",
    src: "/case-studies/pyxos-round-5.svg",
    alt: "Round 4 wireframe: AI compliance analysis and risk insights in the chat interface",
    width: 1280,
    height: 1048,
  },
  {
    label: "Round 5",
    title: "The complete flow",
    copy: "The final round tightened the edges. Users chose between one and five benchmarks. Upload was drag-and-drop only for now, with no URLs. Every analysis was saved to a history with an editable title, and starting over created a new analysis instead of silently replacing the old one. Each category listed the questions it was scored against, and users could confirm that the AI had read the right section of their document.",
    src: "/case-studies/pyxos-round-6.webp",
    alt: "Round 5 wireframe showing the complete AI compliance risk-analysis flow",
    width: 1280,
    height: 1207,
  },
]

function AnimatedMetric({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const [inView, setInView] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.6 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!inView) return
    let frame = 0
    const start = performance.now()
    const duration = 1400
    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))))
      if (progress < 1) frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [inView, value])

  return <span ref={ref}>{count}{suffix}</span>
}

const collaborationDecisions = [
  {
    label: "Not shipped",
title: "Doc editor",
  copy: "Early designs let each insight open the matching part of the document, with the AI suggesting new wording in place. PM and Design agreed that editing would take more bandwidth than the MVP could afford, so we shipped the feature with export and “editor coming soon.”",
  },
  {
    label: "Shipped",
    title: "Showing the work",
    copy: "Each category lists the questions it’s scored against. Each insight links back to the matching clause in the user’s policy and the benchmark policy it was compared with.  The goal: an AI users can question, not just accept.",
  },
]

export function AiAgentCaseStudy() {
  return (
    <div className={`portfolio-page ${styles.caseStudyPage}`}>
      <header className="portfolio-header">
        <Link className="wordmark" href="/" aria-label="Adi Meira, home">
          ADI MEIRA
        </Link>
        <nav className="portfolio-nav" aria-label="About, CV and contact navigation">
          <a className="portfolio-nav-about" href="/about">ABOUT</a>
          <a className="portfolio-nav-cv" href="/adria-meira-cv.pdf" download aria-label="Download Adria Meira CV">CV <svg className="portfolio-nav-download-icon" aria-hidden="true" focusable="false" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 1.75v8.5m0 0 3-3m-3 3-3-3M2.5 10.75v2.75h11v-2.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
          <a className="portfolio-nav-cta" href="mailto:adria_meira@gsd.harvard.edu">CONTACT</a>
        </nav>
      </header>

      <main className={styles.caseStudyMain} id="top">
        <section className={styles.hero} data-appear aria-labelledby="ai-agent-title">
          <ul className={styles.heroChips} aria-label="Project themes">
            {["AI", "B2B SAAS", "0→1", "END-TO-END OWNERSHIP"].map((chip) => (
              <li key={chip} className={styles.heroChip}>{chip}</li>
            ))}
          </ul>
          <h1 className={styles.heroTitle} id="ai-agent-title">
            An AI agent for privacy risk with 78% task success
          </h1>
          <div className={styles.heroIntro}>
            <p>
              Drafting and maintaining privacy policies is one of the most burdensome tasks for organizations. This project explores how AI can help people make more informed decisions by turning policy documents into concrete insights.
            </p>
          </div>
        </section>

        <section className={styles.overview} data-appear aria-labelledby="overview-title">
          <div className={styles.sectionHeading}>
            <h2 id="overview-title">Overview</h2>
          </div>
          <section
            className={`${styles.story} ${styles.aiAgentStory}`}
            data-appear
            aria-labelledby="story-title"
          >
            <div className={styles.storySummary}>
              <p className={styles.eyebrow}>Overview</p>
              <h2 id="story-title">
                I took Pyxos’s first AI feature from concept to launch: a risk analysis agent for privacy policies.
              </h2>
              <p>
                Drafting and maintaining privacy policies is one of the most burdensome tasks for organizations. Pyxos bet that AI could carry that load by turning policy documents into concrete, trustworthy insights. As one of the company&apos;s first features, this one had to prove the product had a future.
              </p>
              <div data-project-frame>
              <dl className={`${styles.projectMeta} ${styles.aiAgentProjectMeta}`}>
                <div>
                  <dt>Role</dt>
                  <dd>Product Designer</dd>
                </div>
                <div>
                  <dt>Tools</dt>
                  <dd>
                    <ToolLogos tools={["Figma"]} />
                  </dd>
                </div>
                <div>
                  <dt>Team</dt>
                  <dd>01 Data Scientist, 01 Head of Product</dd>
                </div>
              </dl>
              <div className={styles.contributions}>
                <h3>My contributions</h3>
                <ul>
                  {contributions.map((contribution) => (
                    <li key={contribution}>{contribution}</li>
                  ))}
                </ul>
              </div>
              </div>
            </div>
          </section>
        </section>

        <section className={styles.caseSection} data-appear aria-labelledby="context-title">
          <div className={styles.sectionIndex}>
            <span>Context</span>
          </div>
          <div className={styles.sectionBody}>
            <h2 id="context-title">Designing a 0→1 AI feature at a seed-stage startup</h2>
            <p>
              Every new privacy law—from GDPR to CCPA to LGPD—adds obligations, and most companies keep up through manual reviews, scattered documents, and knowledge held by a few people. Pyxos’s bet was an AI that maps overlapping regulations, surfaces inconsistencies across a company’s policies, and keeps that knowledge in the product instead of people’s inboxes.
            </p>
            <p>
              As one of the company&apos;s first features, this was where that bet met real users. It had to prove the product had a future: that compliance teams would trust an AI with their policies and act on what it found.
            </p>
            <Image
              className={styles.testingImage}
              src="/case-studies/pyxos-context.png"
              alt="Privacy policy analysis slide with a risk radar chart and scoring table beside a video call"
              width={1660}
              height={735}
              sizes="(max-width: 700px) 100vw, 70vw"
            />
            <p className={styles.testingCaption}>Alignment meeting with Head of Product and Head of Design</p>
          </div>
        </section>

        <section className={`${styles.caseSection} ${styles.researchInsights}`} data-appear aria-labelledby="insights-title">
          <div className={styles.sectionIndex}>
            <span>research</span>
          </div>
          <div className={styles.sectionBody}>
            <h2 id="insights-title">What users told me, and what the best products do</h2>
            <p className={styles.researchLead}>
              Research ran on two tracks. Interviews showed how compliance work actually happens and where it breaks down. A benchmark of action-led products showed how other tools turn information into action. Both pointed the same way: a report alone wouldn’t change anything. Users needed to know what was at stake, what to do next, and why to trust the answer.
            </p>

            <div className={styles.researchSubsection}>
              <div className={styles.researchCopy}>
                <h3 className={styles.researchSubheading}>Interviews: how the work really happens</h3>
                <p>
                  I ran 10+ interviews with the people who write and maintain policies. They described the same loop: several drafts, each reviewed by legal, leadership, and often outside counsel. On top of that, regulation changes at the state, federal, and international level, and each change can cascade into dozens of connected documents. Drafting was slow, fragmented, and stuck in review cycles.
                </p>
              </div>
              <div className={styles.researchVisuals}>
                <div className={`${styles.insightGrid} ${styles.interviewInsightGrid}`}>
                  {insights.map((insight) => (
                    <article className={styles.insightCard} data-appear key={insight.title}>
                      <div className={styles.cardHeading}>
                        <h3>{insight.title}</h3>
                        <p className={styles.cardLabel}>Insight</p>
                      </div>
                      <p>{insight.copy}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <div className={`${styles.researchSubsection} ${styles.researchSubsectionReverse}`}>
              <div className={styles.researchVisuals}>
                <div className={`${styles.insightGrid} ${styles.benchmarkGrid}`}>
                  {benchmarkFindings.map((finding) => (
                    <article className={styles.insightCard} data-appear key={finding.title}>
                      <div className={styles.cardHeading}>
                        <h3>{finding.title}</h3>
                        <p className={styles.cardLabel}>Insight</p>
                      </div>
                      <p>{finding.copy}</p>
                    </article>
                  ))}
                </div>
              </div>
              <div className={styles.researchCopy}>
                <h3 className={styles.researchSubheading}>Benchmark: how action-led products drive follow-through</h3>
                <p>
                  The product’s job was to get policies changed, not only analyzed. So I also benchmarked products built around getting people to act, to learn how they turn information into progress.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={`${styles.caseSection} ${styles.researchInsights}`} data-appear aria-labelledby="problem-title">
          <div className={styles.sectionIndex}>
            <span>PROBLEM FRAMING</span>
          </div>
          <div className={styles.sectionBody}>
            <div className={styles.researchCopy}>
              <h2 id="problem-title">From user pain to business risk</h2>
            </div>
            <div className={styles.problemLayers}>
                {problemLayers.map((layer) => (
                  <article className={styles.problemCard} key={layer.label}>
                    <layer.icon className={styles.problemIcon} size={24} aria-hidden="true" />
                    <h3>{layer.label.replace(/^For /, "").replace(/^./, (c) => c.toUpperCase())}</h3>
                    <p>{layer.copy}</p>
                  </article>
                ))}
            </div>
          </div>
        </section>

        <section className={`${styles.caseSection} ${styles.researchInsights}`} data-appear aria-labelledby="trust-title">
          <div className={styles.sectionIndex}>
            <span>Synthesis</span>
          </div>
          <div className={styles.sectionBody}>
            <div className={styles.trustConditions}>
              <h2 id="trust-title">Conditions for trust</h2>
              <p className={styles.trustIntro}>
                Trust turned out to be the real gate on adoption. Without it, the most sophisticated AI feature would still fail to retain users. I brought the findings to a strategy session with the Head of Product, the Head of Design, and the Data Scientist, and proposed three conditions, drawn from my research, that the team adopted as the bar every design decision had to meet.
              </p>
              <div className={styles.trustGrid}>
                {trustConditions.map((condition) => (
  <article className={styles.trustCard} key={condition.title}>
  <div className={styles.trustIcon} aria-hidden="true"><condition.icon size={24} strokeWidth={2} /></div>
  <h4>{condition.title}</h4>
                    <p>{condition.copy}</p>
                  </article>
                ))}
              </div>

            </div>
          </div>
        </section>

        <section className={styles.caseSection} data-appear aria-labelledby="iterations-title">
          <div className={styles.sectionIndex}>
            <span>Iterations</span>
          </div>
          <div className={styles.sectionBody}>
            <h2 id="iterations-title">Five rounds where the screens reshaped the flow</h2>
            <p>
              After the research stage, I mapped the core flow at low fidelity: Users start an analysis, upload their policy and choose who to be benchmarked against. They get two things back: an overall risk level and insights in six categories. 
            </p>
            <Image
              className={styles.userFlowImage}
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Pyxos_Flow-zBdFWlBYTfhLL5JJXIaybAPGbIks3C.svg"
              width={546}
              height={226}
              alt="User flow from policy risk analysis and upload through benchmark selection to risk levels and insights across six privacy categories."
              unoptimized
            />
            <p>
              That first flow didn&apos;t survive contact with the screens. Seeing the interfaces made the PM rethink what the MVP needed, so the flow changed alongside them: the document view was cut, comparison left and came back under the user&apos;s control, and history, evidence and feedback were added. The rounds below show how the flow and the screens shaped each other.
            </p>
            <IterationTabs rounds={iterationRounds} />
          </div>
        </section>

        <section className={styles.caseSection} data-appear aria-labelledby="cut-title">
          <div className={styles.sectionIndex}>
            <span>The cut</span>
          </div>
          <div className={styles.sectionBody}>
            <h2 id="cut-title">Explainability &gt; AI editing</h2>
            <p>
              AI editing was what users asked for most, but changing the document itself took too much bandwidth for an MVP, and the PM cut it. I redirected the design toward explainability, so users could check the AI instead of having it rewrite their policies: each insight shows the benchmark policy&apos;s exact language as evidence, each category lists the questions it was scored against, users can confirm the AI read the right section, and a thumbs up or down tells the team when an output is wrong. It also kept the second condition for trust intact: compliance officers stay the decision-makers, and the AI shows its work.
            </p>
            <PyxosAnnotatedInsight />
          </div>
        </section>

        <section className={styles.caseSection} data-appear aria-labelledby="result-title">
          <div className={styles.sectionIndex}>
            <span>Result</span>
          </div>
          <div className={styles.sectionBody}>
            <h2 id="result-title">An AI that analyzes how your privacy policy scores against the law</h2>
            <p>
              The final product is a policy risk analysis that evaluates a privacy policy against industry standards and best practices. Users upload a policy, choose benchmarks, and get an overall low, medium, or high risk profile with insights across six categories: data collection, data sharing, third-party sharing, security measures, user rights and control, and children’s privacy. Each category has its own risk level and a suggested fix.
            </p>
            <p>
              For Pyxos, the first AI feature gave its core bet real-world evidence: in its first year, users completed 78% of the analyses they started, setting the baseline for everything built after it.
            </p>
            <div className={`${styles.resultsGrid} ${styles.aiAgentResultsGrid}`}>
              <article>
                <strong><AnimatedMetric value={78} suffix="%" /></strong>
                <span className={styles.resultMetricDescription}>Completion rate</span>
              </article>
            </div>
            <div className={styles.prototypeFrame}>
              <iframe
                src="https://embed.figma.com/proto/YFaCoOot9P7QDQsussCfeb/Privacy-Policy-Analysis?node-id=961-6144&scaling=fit-width&content-scaling=responsive&starting-point-node-id=961%3A6144&page-id=961%3A6142&embed-host=pyxos-portfolio&hide-ui=1"
                title="Privacy Policy Analysis prototype"
                loading="lazy"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      </main>

      <hr className="section-divider" />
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
