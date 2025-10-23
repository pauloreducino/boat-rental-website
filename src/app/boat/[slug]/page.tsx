import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getBoatBySlug, getAllBoats } from "@/lib/data/boats"
import { BoatDetail } from "@/components/boat/boat-detail"

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const boats = getAllBoats()
  return boats.map((boat) => ({
    slug: boat.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const boat = getBoatBySlug(slug)

  if (!boat) {
    return {
      title: "Embarcação não encontrada",
    }
  }

  return {
    title: boat.seo?.title || `${boat.name} - Aluguel de Barcos`,
    description: boat.seo?.description || boat.description,
    openGraph: {
      title: boat.seo?.title || boat.name,
      description: boat.seo?.description || boat.description,
      images: [boat.photos[0].src],
    },
  }
}

export default async function BoatPage({ params }: Props) {
  const { slug } = await params
  const boat = getBoatBySlug(slug)

  if (!boat) {
    notFound()
  }

  return <BoatDetail boat={boat} />
}
