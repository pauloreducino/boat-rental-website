export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Boat Rental",
    url: process.env.NEXT_PUBLIC_BASE_URL || "https://example.com",
    logo: `${process.env.NEXT_PUBLIC_BASE_URL || "https://example.com"}/logo.png`,
    description: "Aluguel de lanchas, iates e catamarãs premium com reservas online simples e seguras.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Marina da Glória",
      addressLocality: "Rio de Janeiro",
      addressRegion: "RJ",
      postalCode: "20021-060",
      addressCountry: "BR",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+55-21-99999-9999",
      contactType: "customer service",
      email: process.env.CONTACT_EMAIL || "contato@example.com",
      availableLanguage: ["Portuguese", "English"],
    },
    sameAs: ["https://facebook.com/boatrental", "https://instagram.com/boatrental", "https://twitter.com/boatrental"],
  }
}

export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Boat Rental",
    url: process.env.NEXT_PUBLIC_BASE_URL || "https://example.com",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${process.env.NEXT_PUBLIC_BASE_URL || "https://example.com"}/fleet?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  }
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${process.env.NEXT_PUBLIC_BASE_URL || "https://example.com"}${item.url}`,
    })),
  }
}

export function generateProductSchema(boat: {
  name: string
  description: string
  image: string
  pricePerHour: number
  capacity: number
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: boat.name,
    description: boat.description,
    image: boat.image,
    offers: {
      "@type": "Offer",
      price: boat.pricePerHour,
      priceCurrency: "BRL",
      availability: "https://schema.org/InStock",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: boat.pricePerHour,
        priceCurrency: "BRL",
        unitText: "hora",
      },
    },
    additionalProperty: {
      "@type": "PropertyValue",
      name: "Capacidade",
      value: `${boat.capacity} pessoas`,
    },
  }
}
