import type { Metadata } from "next"
import { AboutPage } from "../../components/about-page"

export const metadata: Metadata = {
  title: "About Adria Meira | Product Designer, Harvard GSD MDes '26",
  description:
    "Adria Meira is a Brazilian senior product designer in Boston and a Harvard GSD graduate (MDes '26), working in fintech, AI, compliance UX and civic technology.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Adria Meira | Product Designer, Harvard GSD MDes '26",
    description:
      "Adria Meira is a Brazilian senior product designer in Boston and a Harvard GSD graduate (MDes '26), working in fintech, AI, compliance UX and civic technology.",
    url: "https://a-meira.com/about",
    type: "website",
    images: [{ url: "/og/about.png", width: 1200, height: 630, alt: "About Adria Meira" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/about.png"] },
}

export default function AboutRoute() {
  return <AboutPage />
}
