export type Boat = {
  id: string
  slug: string
  name: string
  type: "Lancha" | "Iate" | "Catamarã"
  capacity: number
  lengthFeet: number
  engine: string
  amenities: string[]
  photos: { src: string; alt: string }[]
  pricePerHour: number
  pricePerDay: number
  location: string
  description: string
  featured?: boolean
  seo?: { title?: string; description?: string }
}

export const boats: Boat[] = [
  {
    id: "1",
    slug: "lancha-sea-ray-sundancer",
    name: "Sea Ray Sundancer 320",
    type: "Lancha",
    capacity: 10,
    lengthFeet: 32,
    engine: "2x MerCruiser 350hp",
    amenities: ["Ar condicionado", "Som premium", "Banheiro", "Cozinha", "Deck de sol"],
    photos: [
      { src: "/luxury-speedboat-sea-ray.jpg", alt: "Sea Ray Sundancer 320 - Vista externa" },
      { src: "/luxury-boat-interior-cabin.jpg", alt: "Sea Ray Sundancer 320 - Interior" },
      { src: "/boat-deck-sundeck.jpg", alt: "Sea Ray Sundancer 320 - Deck" },
    ],
    pricePerHour: 1200,
    pricePerDay: 8500,
    location: "Marina da Glória, Rio de Janeiro",
    description:
      "Lancha esportiva de luxo perfeita para passeios em família ou eventos especiais. Equipada com o melhor em conforto e tecnologia.",
    featured: true,
    seo: {
      title: "Aluguel Sea Ray Sundancer 320 | Lancha de Luxo",
      description:
        "Alugue a Sea Ray Sundancer 320, lancha esportiva de luxo com capacidade para 10 pessoas. Ideal para passeios e eventos.",
    },
  },
  {
    id: "2",
    slug: "iate-azimut-55",
    name: "Azimut 55",
    type: "Iate",
    capacity: 12,
    lengthFeet: 55,
    engine: "2x Caterpillar 800hp",
    amenities: ["3 Cabines", "Ar condicionado", "Jacuzzi", "Churrasqueira", "TV", "WiFi"],
    photos: [
      { src: "/luxury-yacht-azimut-exterior.jpg", alt: "Azimut 55 - Vista externa" },
      { src: "/luxury-yacht-interior-living-room.jpg", alt: "Azimut 55 - Salão principal" },
      { src: "/yacht-master-cabin-bedroom.jpg", alt: "Azimut 55 - Cabine master" },
    ],
    pricePerHour: 3500,
    pricePerDay: 25000,
    location: "Marina da Glória, Rio de Janeiro",
    description:
      "Iate de luxo italiano com design sofisticado e acabamento impecável. Perfeito para eventos corporativos e celebrações especiais.",
    featured: true,
    seo: {
      title: "Aluguel Iate Azimut 55 | Luxo e Conforto",
      description: "Alugue o iate Azimut 55 com 3 cabines, jacuzzi e churrasqueira. Capacidade para 12 pessoas.",
    },
  },
  {
    id: "3",
    slug: "catamara-lagoon-42",
    name: "Lagoon 42",
    type: "Catamarã",
    capacity: 20,
    lengthFeet: 42,
    engine: "2x Yanmar 57hp",
    amenities: ["4 Cabines", "Deck amplo", "Trampolim", "Churrasqueira", "Som", "Snorkel"],
    photos: [
      { src: "/catamaran-lagoon-sailing.jpg", alt: "Lagoon 42 - Navegando" },
      { src: "/catamaran-deck-lounge-area.jpg", alt: "Lagoon 42 - Deck" },
      { src: "/catamaran-interior-salon.jpg", alt: "Lagoon 42 - Interior" },
    ],
    pricePerHour: 2800,
    pricePerDay: 20000,
    location: "Marina da Glória, Rio de Janeiro",
    description:
      "Catamarã espaçoso e estável, ideal para grupos grandes. Perfeito para festas, eventos corporativos e passeios em família.",
    featured: true,
    seo: {
      title: "Aluguel Catamarã Lagoon 42 | Eventos e Festas",
      description:
        "Alugue o catamarã Lagoon 42 para até 20 pessoas. Ideal para festas, eventos corporativos e passeios em grupo.",
    },
  },
]

export function getFeaturedBoats(): Boat[] {
  return boats.filter((boat) => boat.featured)
}

export function getBoatBySlug(slug: string): Boat | undefined {
  return boats.find((boat) => boat.slug === slug)
}

export function getAllBoats(): Boat[] {
  return boats
}
