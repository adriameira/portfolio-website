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

export function PyxosAnnotatedInsight() {
  return (
    <figure className={styles.annotatedInsight}>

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
