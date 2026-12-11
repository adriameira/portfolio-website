import type { Metadata } from "next"
import { AboutPage } from "../../components/about-page"

export const metadata: Metadata = {
  title: "Adria Meira – Senior Product Designer",
  description:
    "Meet Adria Meira, a Boston-based senior product designer specializing in fintech, AI, compliance UX, and civic technology. View her work and download her CV.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Adria Meira – Senior Product Designer",
    description:
      "Meet Adria Meira, a Boston-based senior product designer specializing in fintech, AI, compliance UX, and civic technology. View her work and download her CV.",
    url: "https://a-meira.com/about",
    type: "website",
    images: [{ url: "/og/about.png", width: 1200, height: 630, alt: "About Adria Meira" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/about.png"] },
}

export default function AboutRoute() {
  return <AboutPage />
}
