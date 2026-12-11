import type { Metadata } from "next"
import { RacialJusticeCaseStudy } from "../../../components/racial-justice-case-study"

export const metadata: Metadata = {
  title: "Adria Meira – Senior Product Designer",
  description:
    "Turned an AI-assisted deed review tool into a self-serve analytics dashboard, raising weekly active users 63% in its first months.",
  alternates: { canonical: "/case-studies/racial-justice" },
  openGraph: {
    title: "Adria Meira – Senior Product Designer",
    description:
      "Turned an AI-assisted deed review tool into a self-serve analytics dashboard, raising weekly active users 63% in its first months.",
    url: "https://a-meira.com/case-studies/racial-justice",
    type: "article",
    images: [{ url: "/og/case-studies-racial-justice.png", width: 1200, height: 630, alt: "Racial justice analytics case study" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/case-studies-racial-justice.png"] },
}

export default function RacialJusticePage() {
  return <RacialJusticeCaseStudy />
}
