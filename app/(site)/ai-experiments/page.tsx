import type { Metadata } from "next"
import Link from "next/link"
import styles from "../../../components/site-shell.module.css"

export const metadata: Metadata = {
  title: "Adria Meira – Senior Product Designer",
  description: "Coming soon: prototypes and experiments built with AI by Adria Meira.",
  alternates: { canonical: "/ai-experiments" },
  openGraph: {
    title: "Adria Meira – Senior Product Designer",
    description: "Coming soon: prototypes and experiments built with AI by Adria Meira.",
    url: "https://a-meira.com/ai-experiments",
    images: [{ url: "/og/ai-experiments.png", width: 1200, height: 630, alt: "AI Experiments by Adria Meira" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/ai-experiments.png"] },
}

export default function AiExperimentsPage() {
  return (
    <div className={styles.panel}>
      <h2 className={`${styles.h2} ${styles.sectionTitle}`}>AI Experiments</h2>
      <p className={styles.cardText} style={{ fontSize: 16 }}>
        Coming soon: prototypes and experiments built with AI.
      </p>
      <Link className={styles.back} href="/#work">
        ← Back to selected works
      </Link>
    </div>
  )
}
