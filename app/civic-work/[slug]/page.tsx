import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CivicCaseStudy } from "../../../components/civic-case-study"
import { civicWorks } from "../../../components/civic-work-data"

type CivicWorkRouteProps = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return civicWorks.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: CivicWorkRouteProps): Promise<Metadata> {
  const { slug } = await params
  const work = civicWorks.find((entry) => entry.slug === slug)

  if (!work) notFound()

  const image = `/og/civic-work-${work.slug}.png`

  return {
    title: "Adria Meira – Senior Product Designer",
    description: work.metaDescription,
    alternates: { canonical: `/civic-work/${work.slug}` },
    openGraph: {
      title: "Adria Meira – Senior Product Designer",
      description: work.metaDescription,
      url: `https://a-meira.com/civic-work/${work.slug}`,
      type: "article",
      images: [{ url: image, width: 1200, height: 630, alt: work.metaDescription }],
    },
    twitter: { card: "summary_large_image", images: [image] },
  }
}

export default async function CivicWorkPage({ params }: CivicWorkRouteProps) {
  const { slug } = await params
  const work = civicWorks.find((entry) => entry.slug === slug)

  if (!work) notFound()

  return <CivicCaseStudy work={work} />
}
