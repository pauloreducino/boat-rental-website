import type { Metadata } from "next"
import { FleetGrid } from "@/components/fleet/fleet-grid"
import { FleetFilters } from "@/components/fleet/fleet-filters"
import { generateBreadcrumbSchema } from "@/lib/seo/json-ld"

export const metadata: Metadata = {
  title: "Nossa Frota",
  description:
    "Explore nossa frota completa de lanchas, iates e catamarãs disponíveis para aluguel. Encontre a embarcação perfeita para sua aventura.",
  alternates: {
    canonical: "/fleet",
  },
}

export default function FleetPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Início", url: "/" },
    { name: "Frota", url: "/fleet" },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Nossa Frota</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Explore nossa seleção completa de embarcações premium para sua próxima aventura
            </p>
          </div>

          <FleetFilters />
          <FleetGrid />
        </div>
      </div>
    </>
  )
}
