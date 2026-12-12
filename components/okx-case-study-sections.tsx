import Image from "next/image"
import { Coins, Copy, Globe2, Layers3, QrCode, UsersRound } from "lucide-react"
import styles from "./racial-justice-case-study.module.css"
import okxStyles from "./okx-case-study.module.css"
import { FiatJourneyDiagram } from "./fiat-journey-diagram"
import { OkxMetricCounter } from "./okx-metric-counter"
import { OkxLocalizationSlider } from "./okx-localization-slider"

const contextRequirements = [
  {
    icon: Globe2,
    title: "Expand anywhere",
    copy: "Expansion was a core company goal, so the infrastructure had to work anywhere the moment OKX got a license.",
  },
  {
    icon: UsersRound,
    title: "Bring Okcoin users",
    copy: "As Okcoin was shutting down, OKX had to feel familiar enough that users would migrate to it.",
  },
  {
    icon: Coins,
    title: "Compete globally",
    copy: "To make OKX a real competitor, it had to have the features major exchanges already offered: multiple fiat currencies and payment methods, small fees, and robust security.",
  },
  {
    icon: Layers3,
    title: "Unify the experience",
    copy: "Deposit had to feel like the same product  across the other fiat features (buy, sell, and withdraw).",
  },
]

const userNeeds = [
  "See which currencies are available, so I can choose the one that works best for me.",
  "Connect my bank account to OKX, so I can move money in and out.",
  "Get proper guidance when depositing, so I don’t lose money.",
]

const stakeholderPositions = [
  {
    icon: QrCode,
    label: "Product",
    title: "QR code + copy and paste",
    copy: "Give users flexibility by offering both ways to pay.",
  },
  {
    icon: Globe2,
    label: "Global management",
    title: "QR code only",
    copy: "A QR transaction is validated by the bank, which removes the need for OKX to verify the depositor’s identity and avoids refunds and fees when IDs don’t match.",
  },
  {
    icon: Copy,
    label: "Design",
    title: "Copy and paste only",
    copy: "Avoid QR expiration and the friction of scanning on the same phone.",
  },
]

function SlideFigure({
  src,
  alt,
  caption,
  width = 1800,
  height = 1013,
}: {
  src: string
  alt: string
  caption: string
  width?: number
  height?: number
}) {
  return (
    <figure
      className={`${styles.caseMedia} ${okxStyles.deckFigure} ${src.includes("brl-mvp-decision") ? okxStyles.transparentDeckFigure : ""}`}
    >
      <Image
        className={okxStyles.deckImage}
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 700px) 100vw, 1280px"
      />
      <figcaption className={styles.mediaCaption}>{caption}</figcaption>
    </figure>
  )
}

export function OkxContextSection() {
  return (
    <>
    <section className={styles.caseSection} data-appear aria-labelledby="okx-context-title">
      <div className={styles.sectionIndex}>
        <span>Context</span>
      </div>
      <div className={styles.sectionBody}>
        <h2 id="okx-context-title">A merger with a deadline, and no fiat experience</h2>
        <p>
          In the first phase of the merger, OKX launched an initiative to bring over the four fiat features Okcoin already had (buy, sell, deposit and withdraw). The core challenge was a global template that could adapt to local currencies and payment rules. Before the merger, fiat deposits, withdrawals and balances weren&apos;t an approved activity at OKX. Each one needed a license, starting with OKX Bahamas, and a banking partner behind it. The rollout was phased by market. US dollar wires came first, then euros and pounds, then local payment methods in markets like Brazil. Every new market had to fit into what was already built, without restarting the design. That made speed to market a design requirement as well as an engineering one.
        </p>
        <FiatJourneyDiagram />
      </div>
    </section>
    <section className={styles.caseSection} data-appear aria-labelledby="okx-framing-title">
      <div className={styles.sectionIndex}>
        <span>framing</span>
      </div>
      <div className={styles.sectionBody}>
        <h3 className={`${okxStyles.stakeholderHeading} ${okxStyles.framingHeading}`} id="okx-framing-title">Every new market was a custom build</h3>
        <div className={okxStyles.stakeholderGrid}>
          <article className={okxStyles.stakeholderColumn}>
            <UsersRound className={okxStyles.stakeholderIcon} aria-hidden="true" size={24} strokeWidth={1.8} />
            <h4>Users</h4>
            <p>A deposit ends in a bank app OKX doesn&apos;t control, and every country shows bank details differently. Okcoin customers also needed a flow familiar enough to follow them over.</p>
          </article>
          <article className={okxStyles.stakeholderColumn}>
            <Layers3 className={okxStyles.stakeholderIcon} aria-hidden="true" size={24} strokeWidth={1.8} />
            <h4>Product</h4>
            <p>The PRD said what to build but not why, and four designers working on near-identical screens separately would have produced four diverging flows.</p>
          </article>
          <article className={okxStyles.stakeholderColumn}>
            <Coins className={okxStyles.stakeholderIcon} aria-hidden="true" size={24} strokeWidth={1.8} />
            <h4>Business</h4>
            <p>Each market launch was already gated by licenses and banks. If design also had to start over each time, expansion and migration would slow, and with them the deposits that fund trading.</p>
          </article>
        </div>
      </div>
    </section>
    <section className={`${styles.caseSection} ${styles.altCaseSection}`} data-appear aria-labelledby="okx-problem-title">
      <div className={styles.sectionBody}>
        <h3 className={okxStyles.stakeholderHeading} id="okx-problem-title">Rewriting the problem statement</h3>
        <p>
          The PRD framed the ask as: “Create a brand new scalable solution for fiat deposit and withdraw for OKX leveraging off of what was done in Okcoin.” That described what to build, but not what it had to achieve for the business or for users. Working with the PM, I rewrote it to include both. The deposit experience had to:
        </p>
        <div className={okxStyles.needsBlock}>
          <div className={okxStyles.requirementColumns}>
            {contextRequirements.map(({ icon: Icon, title, copy }) => (
              <article className={okxStyles.requirementColumn} key={title}>
                <div className={okxStyles.requirementIcon} aria-hidden="true">
                  <Icon size={24} strokeWidth={1.8} />
                </div>
                <h4>{title}</h4>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

export function OkxHandoffSection() {
  return (
    <section className={styles.caseSection} data-appear aria-labelledby="okx-handoff-title">
      <div className={styles.sectionIndex}>
        <span>negotiation</span>
      </div>
      <div className={styles.sectionBody}>
        <h2 id="okx-handoff-title">The final step happens outside OKX</h2>
        <p>
          A push deposit doesn&apos;t finish in our product. The user leaves OKX,
          opens their banking app and sends the transfer themselves. Technically,
          that last mile wasn&apos;t ours to design. Working with the PM, I argued
          that this was exactly why it needed design. A flow that ended with a
          list of bank details would drop users at the hardest moment, copying
          numbers into another app with no idea whether it worked. So the flow
          carries instructions through the handoff and ends on a screen that
          says what happens next. The PM agreed it was worth the extra scope,
          even though the MVP didn&apos;t require it. For the business, a user lost
          at this step is a deposit started and never funded.
        </p>
        <figure className={`${styles.caseMedia} ${okxStyles.handoffWireflowFigure}`}>
          <div
            className={okxStyles.handoffWireflowViewport}
            tabIndex={0}
            aria-label="Scrollable deposit handoff wireframe"
          >
            <Image
              className={okxStyles.handoffWireflowImage}
              src="/case-studies/okx/handoff-wireflow-reference.webp"
              alt="Deposit handoff wireflow showing bank transfer instructions and the final confirmation screen across mobile app screens"
              width={2113}
              height={1473}
              sizes="(max-width: 700px) 100vw, 1280px"
            />
          </div>
        </figure>
      </div>
    </section>
  )
}

export function OkxResearchSection() {
  return (
    <section className={styles.caseSection} data-appear aria-labelledby="okx-research-title">
      <div className={styles.sectionIndex}>
        <span> Research</span>
      </div>
      <div className={styles.sectionBody}>
        <h2 id="okx-research-title">What existed, and what the market does</h2>
          <p>
          First, I audited every screen of Okcoin’s fiat deposit flow to
          understand what information was collected at each stage. I did the
          same for OKX’s existing crypto-deposit entry points. The goal was to
          see where the new experience could reuse OKX patterns and where it
          couldn’t.
        </p>
        <SlideFigure
          src="/case-studies/okx/research-deposit.webp"
          alt="OKX deposit screen and banking details reviewed during the research phase"
          caption="Okcoin's deposit flow"
          width={5660}
          height={2530}
        />
        <p>
          Then, I benchmarked how other major exchanges handle fiat deposits.
          It showed, for instance that every country has its own conventions for
          displaying bank account details. The template had to accommodate those
          differences instead of forcing one format everywhere. This finding is
          what let one template serve every market. For Brazil, I studied how
          local banks and apps like Nubank and iFood use Pix, and how exchanges
          like Binance and Bitso collect bank details.
        </p>
      </div>
    </section>
  )
}

export function OkxCollaborationSection() {
  return (
    <section className={styles.caseSection} data-appear aria-labelledby="okx-collaboration-title">
      <div className={styles.sectionIndex}>
        <span>alignment</span>
      </div>
      <div className={styles.sectionBody}>
        <h2 id="okx-collaboration-title">Four flows, one pattern</h2>
        <p>
          Deposit wasn&apos;t designed in isolation. The designers for the other
          fiat features and I kept finding near-identical screens across our
          flows. Designed separately, users would get four slightly different
          versions of the same moment. We set up a routine. Each of us ideated
          our own version first, then we compared approaches side by side and
          converged. After about three rounds, we agreed that some pages, such
          as result screens, share one design across all four features and adapt
          their content to the context. That delivered the fourth goal, one
          consistent fiat product for users arriving from Okcoin.
        </p>
        <figure className={styles.caseMedia}>
          <Image
            className={okxStyles.amountInputWireframes}
            src="/case-studies/okx/amount-input-wireframes.webp"
            alt="Success-state wireframes for OKX’s deposit experience"
            width={1740}
            height={813}
            sizes="(max-width: 700px) 100vw, 1280px"
            unoptimized
          />
        </figure>
        <figcaption className={`${styles.mediaCaption} ${okxStyles.collaborationCaption}`}>
          Unified success screens across fiat features at OKX
        </figcaption>
        <div className={okxStyles.collaborationImageGrid}>
          <figure className={okxStyles.collaborationImageFrame}>
            <Image
              className={okxStyles.collaborationImage}
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-TNq6Q1UVuP2A6XseB6CxuoBisYlY85.jpeg"
              alt="Printed fiat-flow wireframes with pink sticky notes spread across a workshop table"
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
              unoptimized
            />
          </figure>
          <figure className={okxStyles.collaborationImageFrame}>
            <Image
              className={okxStyles.collaborationImage}
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-VZRbrhV7QBpfrZZOL5KxZnQgTV4grT.jpeg"
              alt="Product team collaborating around printed fiat-flow designs and notes"
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
              unoptimized
            />
          </figure>
        </div>
        <figcaption className={`${styles.mediaCaption} ${okxStyles.collaborationCaption} ${okxStyles.collaborationWorkshopCaption}`}>
          In-person workshops to discuss fiat flows across product and design teams
        </figcaption>
      </div>
    </section>
  )
}

export function OkxBrazilSection() {
  return (
    <section className={styles.caseSection} data-appear aria-labelledby="okx-brazil-title">
      <div className={styles.sectionIndex}>
        <span> Localization</span>
      </div>
      <div className={styles.sectionBody}>
        <h2 id="okx-brazil-title">The template meets Brazil</h2>
        <p>
          With the global template defined, it was time to apply it country by
          country. The first markets rolled out smoothly. Brazil was where the
          template got tested. OKX planned to switch off third-party gateways
          for Brazilian users four days after Pix launched in November 2023, so
          Pix had to carry Brazil&apos;s deposits from day one. Pix is a simple
          payment method, but the teams disagreed on how users should use it.
          Product wanted QR codes next to copy and paste, for flexibility.
          Global Management wanted QR only, because a bank-validated QR payment
          removes identity checks and the refunds and fees that come with
          mismatched IDs. I argued for copy and paste only, since scanning a
          code on the phone that runs the app is awkward, and backed it on scope
          and risk.
        </p>
        <div className={okxStyles.localizationPanel}>
          <OkxLocalizationSlider
            label="Stakeholder positions"
            fitContent
            controlsAtStart
            items={stakeholderPositions.map((position) => (
              <article className={`${okxStyles.localizationCard} ${okxStyles.localizationTextCard}`} key={position.label}>
                <div className={okxStyles.localizationContent}>
                  <span className={okxStyles.localizationTeamLabel}>{position.label}</span>
                  <h3>{position.title}</h3>
                  <p>{position.copy}</p>
                </div>
              </article>
            ))}
          />
          <div className={okxStyles.localizationArgumentsGrid}>
            <article className={`${okxStyles.localizationCard} ${okxStyles.localizationArguments}`}>
              <span className={okxStyles.localizationIcon} aria-hidden="true">
                <Layers3 size={24} strokeWidth={1.8} />
              </span>
              <div className={okxStyles.localizationContent}>
                <h3>Scope</h3>
                <p>QR codes expire after 30 minutes, and letting users refresh them would expand the MVP.</p>
              </div>
            </article>
            <article className={`${okxStyles.localizationCard} ${okxStyles.localizationArguments}`}>
              <span className={okxStyles.localizationIcon} aria-hidden="true">
                <Coins size={24} strokeWidth={1.8} />
              </span>
              <div className={okxStyles.localizationContent}>
                <h3>Risk</h3>
                <p>My market analysis showed the fee for an unmatched ID was minimal.</p>
              </div>
            </article>
          </div>
          <p className={okxStyles.localizationIntro}>
            My proposal shipped. Product made the final call, and dynamic QR codes moved to a later phase. In its first three months, Brazil saw $7M+ deposited across 25.9k deposits.
          </p>
        </div>
      </div>
    </section>
  )
}

export function OkxResultsSection() {
  return (
    <section className={styles.caseSection} data-appear aria-labelledby="okx-results-title">
      <div className={styles.sectionIndex}>
        <span> Result</span>
      </div>
      <div className={styles.sectionBody}>
        <h2 id="okx-results-title">A clearer deposit experience</h2>
        <p className={styles.storyLead}>
          For users, depositing now works the same way in every market. They tap Deposit, choose cash, verify their identity if they haven&apos;t yet and confirm the transfer details for their bank. The last screen says plainly that the transfer has to be finished in their own bank app before funds move. A flow that ends outside OKX is easy to abandon, and that screen keeps it moving.
        </p>
        <div
          className={okxStyles.metricsGrid}
          role="group"
          aria-label="Brazil results in the first three months"
        >
          <article className={okxStyles.metricCard}>
            <OkxMetricCounter
              className={okxStyles.metricValue}
              countTo={7}
              dataValue={7000000}
              prefix="$"
              suffix="M+"
              accessibleLabel="$7 million plus"
            />
            <span className={okxStyles.metricLabel}>deposited in Brazil in the first 3 months</span>
          </article>
          <article className={okxStyles.metricCard}>
            <OkxMetricCounter
              className={okxStyles.metricValue}
              countTo={6.8}
              dataValue={6800}
              decimals={1}
              suffix="k"
              accessibleLabel="6.8 thousand people made at least one deposit"
            />
            <span className={okxStyles.metricLabel}>people made at least one deposit</span>
          </article>
          <article className={okxStyles.metricCard}>
            <OkxMetricCounter
              className={okxStyles.metricValue}
              countTo={25.9}
              dataValue={25900}
              decimals={1}
              suffix="k"
              accessibleLabel="25.9 thousand successful deposits"
            />
            <span className={okxStyles.metricLabel}>successful deposits</span>
          </article>
        </div>
        <figure className={styles.caseMedia}>
          <video
            className={styles.originalVideo}
            src="/case-studies/okx/okx_vid.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label="Final OKX product walkthrough"
          />
        </figure>
      </div>
    </section>
  )
}
