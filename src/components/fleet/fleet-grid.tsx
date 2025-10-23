"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, Ruler } from "lucide-react"
import { getAllBoats } from "@/lib/data/boats"

export function FleetGrid() {
  const searchParams = useSearchParams()
  const typeFilter = searchParams.get("type")
  const capacityFilter = searchParams.get("capacity")

  let boats = getAllBoats()

  // Apply filters
  if (typeFilter) {
    boats = boats.filter((boat) => boat.type === typeFilter)
  }

  if (capacityFilter) {
    const capacity = Number.parseInt(capacityFilter)
    if (capacityFilter === "20+") {
      boats = boats.filter((boat) => boat.capacity > 20)
    } else {
      boats = boats.filter((boat) => boat.capacity <= capacity)
    }
  }

  if (boats.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-muted-foreground">Nenhuma embarcação encontrada com os filtros selecionados.</p>
      </div>
    )
  }

  return (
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
  )
}
