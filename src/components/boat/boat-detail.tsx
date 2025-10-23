"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/hooks/use-auth"
import { Users, Ruler, Gauge, MapPin, ChevronLeft, ChevronRight, Check, Calendar } from "lucide-react"
import type { Boat } from "@/lib/data/boats"
import { format, addDays } from "date-fns"

type BoatDetailProps = {
  boat: Boat
}

export function BoatDetail({ boat }: BoatDetailProps) {
  const router = useRouter()
  const { isAuthenticated } = useAuth()
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)

  const [startDate, setStartDate] = useState(format(addDays(new Date(), 1), "yyyy-MM-dd"))
  const [endDate, setEndDate] = useState(format(addDays(new Date(), 2), "yyyy-MM-dd"))

  const nextPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev + 1) % boat.photos.length)
  }

  const prevPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev - 1 + boat.photos.length) % boat.photos.length)
  }

  const handleBooking = () => {
    if (!isAuthenticated) {
      router.push(`/login?redirect=/payment?boatId=${boat.id}&startDate=${startDate}&endDate=${endDate}`)
    } else {
      router.push(`/payment?boatId=${boat.id}&startDate=${startDate}&endDate=${endDate}`)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              Início
            </Link>
            <span>/</span>
            <Link href="/fleet" className="hover:text-foreground transition-colors">
              Frota
            </Link>
            <span>/</span>
            <span className="text-foreground">{boat.name}</span>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Photo Gallery */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-muted">
              <Image
                src={boat.photos[currentPhotoIndex].src || "/placeholder.svg"}
                alt={boat.photos[currentPhotoIndex].alt}
                fill
                className="object-cover"
                priority
              />

              {/* Navigation Arrows */}
              {boat.photos.length > 1 && (
                <>
                  <button
                    onClick={prevPhoto}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-foreground rounded-full p-2 shadow-lg transition-all"
                    aria-label="Foto anterior"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    onClick={nextPhoto}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-foreground rounded-full p-2 shadow-lg transition-all"
                    aria-label="Próxima foto"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}

              {/* Photo Counter */}
              <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                {currentPhotoIndex + 1} / {boat.photos.length}
              </div>
            </div>

            {/* Thumbnail Gallery */}
            {boat.photos.length > 1 && (
              <div className="grid grid-cols-3 gap-4 mt-4">
                {boat.photos.map((photo, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPhotoIndex(index)}
                    className={`relative aspect-[4/3] rounded-lg overflow-hidden transition-all ${
                      index === currentPhotoIndex ? "ring-2 ring-primary ring-offset-2" : "opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image src={photo.src || "/placeholder.svg"} alt={photo.alt} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Boat Information */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <Badge className="mb-3">{boat.type}</Badge>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{boat.name}</h1>
              <p className="text-muted-foreground text-lg">{boat.description}</p>
            </div>

            {/* Price */}
            <Card className="p-6 bg-primary/5 border-primary/20">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-primary">R$ {boat.pricePerDay.toLocaleString("pt-BR")}</span>
                <span className="text-muted-foreground">/dia</span>
              </div>
            </Card>

            <Card className="p-6 space-y-4">
              <h3 className="font-semibold text-lg">Selecione as Datas</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Check-in</label>
                  <Input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    min={format(new Date(), "yyyy-MM-dd")}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Check-out</label>
                  <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} min={startDate} />
                </div>
              </div>
            </Card>

            {/* Specifications */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Capacidade</p>
                    <p className="font-semibold">{boat.capacity} pessoas</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Ruler className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Comprimento</p>
                    <p className="font-semibold">{boat.lengthFeet} pés</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 col-span-2">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Gauge className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Motor</p>
                    <p className="font-semibold">{boat.engine}</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 col-span-2">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Localização</p>
                    <p className="font-semibold">{boat.location}</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="text-xl font-semibold mb-4">Comodidades</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {boat.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="flex-1" onClick={handleBooking}>
                <Calendar className="mr-2 h-5 w-5" />
                Reservar Agora
              </Button>
              <Button size="lg" variant="outline" className="flex-1 bg-transparent" asChild>
                <Link href="/contact">Falar com Especialista</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
