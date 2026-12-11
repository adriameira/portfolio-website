import { ThumbsDown, ThumbsUp } from "lucide-react"
import styles from "./racial-justice-case-study.module.css"

const callouts = [
  {
    text: "The benchmark policy's exact wording, shown as evidence",
    condition: "Decision-making",
  },
  {
    text: "The questions this category was scored against",
    condition: "Consistent outputs",
  },
  {
    text: "Confirm the AI read the right section",
    condition: "Decision-making",
  },
  {
    text: "A thumbs up or down when an output is wrong",
    condition: "Consistent outputs",
  },
]

const questions = [
  "Does the policy say who data is shared with?",
  "Are sharing purposes stated?",
  "Can users opt out of sharing?",
]

function Marker({ n }: { n: number }) {
  return (
    <span className={styles.annotationMarker} aria-hidden="true">
      {n}
    </span>
  )
}

export function PyxosAnnotatedInsight() {
  return (
    <figure className={styles.annotatedInsight}>
      <div
        className={styles.annotatedCard}
        role="img"
        aria-label="Illustrative insight card for the data sharing category with four numbered callouts: benchmark evidence, scoring questions, section confirmation, and feedback buttons."
      >
        <div className={styles.annotatedCardHeader}>
          <h3>Data sharing</h3>
          <span className={styles.annotatedRisk}>Medium risk</span>
        </div>

        <div className={styles.annotatedBlock}>
          <Marker n={1} />
          <p className={styles.annotatedKicker}>Benchmark evidence</p>
          <p className={styles.annotatedQuote}>
            &ldquo;We share personal information with service providers only as needed to deliver the service.&rdquo;
          </p>
        </div>

        <div className={styles.annotatedBlock}>
          <Marker n={2} />
          <p className={styles.annotatedKicker}>Scored against</p>
          <ul>
            {questions.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ul>
        </div>

        <div className={styles.annotatedRow}>
          <Marker n={3} />
          <span>Read from section 4.2 of your policy</span>
          <span className={styles.annotatedPill}>Correct section</span>
        </div>

        <div className={styles.annotatedRow}>
          <Marker n={4} />
          <span>Was this accurate?</span>
          <span className={styles.annotatedThumbs}>
            <ThumbsUp size={16} aria-hidden="true" />
            <ThumbsDown size={16} aria-hidden="true" />
          </span>
        </div>
      </div>

      <ol className={styles.annotatedLegend}>
        {callouts.map((callout, index) => (
          <li key={callout.text}>
            <span className={styles.annotationMarker} aria-hidden="true">
              {index + 1}
            </span>
            <span className={styles.annotatedLegendText}>{callout.text}</span>
            <span className={styles.annotatedTag}>{callout.condition}</span>
          </li>
        ))}
      </ol>
      <figcaption className={styles.testingCaption}>
        Illustrative insight card, annotated with the trust condition each element serves
      </figcaption>
    </figure>
  )
}
