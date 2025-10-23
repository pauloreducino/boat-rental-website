import type { Metadata } from "next"
import { Hero } from "@/components/home/hero"
import { QuickSearch } from "@/components/home/quick-search"
import { FeaturedBoats } from "@/components/home/featured-boats"
import { Testimonials } from "@/components/home/testimonials"
import { CallToAction } from "@/components/home/call-to-action"
import { generateOrganizationSchema, generateWebSiteSchema } from "@/lib/seo/json-ld"

export const metadata: Metadata = {
  title: "Início",
  description:
    "Alugue lanchas, iates e catamarãs premium. Reservas online fáceis e seguras para sua próxima aventura náutica.",
  alternates: {
    canonical: "/",
  },
}

export default function HomePage() {
  const organizationSchema = generateOrganizationSchema()
  const websiteSchema = generateWebSiteSchema()

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />

      <Hero />
      <QuickSearch />
      <FeaturedBoats />
      <Testimonials />
      <CallToAction />
    </>
  )
}
