import type { Metadata } from "next"
import Link from "next/link"
import { SiteSidebar } from "../../components/site-sidebar"
import styles from "../../components/site-shell.module.css"

export const metadata: Metadata = {
  title: "AI Experiments | Adria Meira",
  description: "Coming soon: prototypes and experiments built with AI by Adria Meira.",
  alternates: { canonical: "/ai-experiments" },
}

export default function AiExperimentsPage() {
  return (
    <div className={styles.shell}>
      <SiteSidebar active="ai" />
      <main className={styles.main}>
        <div className={styles.panel}>
          <h2 className={styles.h2}>AI Experiments</h2>
          <p className={styles.cardText} style={{ fontSize: 16 }}>
            Coming soon: prototypes and experiments built with AI.
          </p>
          <Link className={styles.back} href="/#work">
            ← Back to selected works
          </Link>
        </div>
      </main>
    </div>
  )
}
