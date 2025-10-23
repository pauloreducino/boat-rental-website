import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, Ruler } from "lucide-react"
import { getFeaturedBoats } from "@/lib/data/boats"

export function FeaturedBoats() {
  const boats = getFeaturedBoats()

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Embarcações em Destaque</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Conheça nossa seleção premium de lanchas, iates e catamarãs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {boats.map((boat) => (
            <Card key={boat.id} className="overflow-hidden group hover:shadow-xl transition-shadow">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={boat.photos[0].src || "/placeholder.svg"}
                  alt={boat.photos[0].alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <Badge className="absolute top-4 right-4">{boat.type}</Badge>
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">{boat.name}</h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{boat.description}</p>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" aria-hidden="true" />
                    <span>{boat.capacity} pessoas</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Ruler className="h-4 w-4" aria-hidden="true" />
                    <span>{boat.lengthFeet} pés</span>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="p-6 pt-0 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">A partir de</p>
                  <p className="text-2xl font-bold text-primary">
                    R$ {boat.pricePerHour.toLocaleString("pt-BR")}
                    <span className="text-sm font-normal text-muted-foreground">/hora</span>
                  </p>
                </div>
                <Button asChild>
                  <Link href={`/boat/${boat.slug}`}>Ver Detalhes</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" asChild>
            <Link href="/fleet">Ver Toda a Frota</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
