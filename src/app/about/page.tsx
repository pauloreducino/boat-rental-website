import type { Metadata } from "next"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, Award, Users, Anchor } from "lucide-react"
import { generateBreadcrumbSchema } from "@/lib/seo/json-ld"

export const metadata: Metadata = {
  title: "Sobre Nós",
  description:
    "Conheça a história da Boat Rental e nossa missão de proporcionar experiências náuticas inesquecíveis com segurança e qualidade.",
  alternates: {
    canonical: "/about",
  },
}

export default function AboutPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Início", url: "/" },
    { name: "Sobre", url: "/about" },
  ])

  const values = [
    {
      icon: Shield,
      title: "Segurança",
      description: "Todas as embarcações passam por rigorosa manutenção e inspeção.",
    },
    {
      icon: Award,
      title: "Qualidade",
      description: "Frota premium com as melhores marcas do mercado náutico.",
    },
    {
      icon: Users,
      title: "Atendimento",
      description: "Equipe especializada pronta para tornar sua experiência perfeita.",
    },
    {
      icon: Anchor,
      title: "Experiência",
      description: "Mais de 10 anos proporcionando momentos inesquecíveis.",
    },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Sobre Nós</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Transformando sonhos náuticos em realidade desde 2014
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="relative h-96 rounded-2xl overflow-hidden">
              <Image
                src="/luxury-marina-with-boats-at-sunset.jpg"
                alt="Marina com lanchas ao pôr do sol"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Nossa História</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                A Boat Rental nasceu da paixão pelo mar e do desejo de compartilhar experiências náuticas únicas. Desde
                2014, nos dedicamos a oferecer o melhor em aluguel de embarcações, sempre priorizando segurança,
                qualidade e satisfação dos nossos clientes.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Com uma frota cuidadosamente selecionada e uma equipe apaixonada pelo que faz, já proporcionamos
                milhares de momentos inesquecíveis em alto mar. Cada reserva é tratada com atenção especial para
                garantir que sua experiência supere todas as expectativas.
              </p>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Nossos Valores</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => {
                const Icon = value.icon
                return (
                  <Card key={value.title} className="transition-all hover:shadow-lg">
                    <CardContent className="p-6 text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                        <Icon className="h-8 w-8 text-primary" aria-hidden="true" />
                      </div>
                      <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                      <p className="text-muted-foreground text-sm">{value.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
