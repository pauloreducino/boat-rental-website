"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { getUserReservations, cancelReservation, type Reservation } from "@/lib/reservations/storage"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, DollarSign, X, Loader2 } from "lucide-react"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"
import Image from "next/image"

export function DashboardContent() {
  const router = useRouter()
  const { user, isAuthenticated, loading } = useAuth()
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [cancellingId, setCancellingId] = useState<string | null>(null)

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/login")
      return
    }

    if (user) {
      const userReservations = getUserReservations(user.id)
      setReservations(userReservations)
    }
  }, [user, isAuthenticated, loading, router])

  const handleCancelReservation = (reservationId: string) => {
    setCancellingId(reservationId)

    setTimeout(() => {
      const success = cancelReservation(reservationId)
      if (success && user) {
        const updatedReservations = getUserReservations(user.id)
        setReservations(updatedReservations)
      }
      setCancellingId(null)
    }, 500)
  }

  const getStatusBadge = (status: Reservation["status"]) => {
    const variants = {
      pending: { label: "Pendente", className: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20" },
      confirmed: { label: "Confirmada", className: "bg-green-500/10 text-green-600 border-green-500/20" },
      cancelled: { label: "Cancelada", className: "bg-red-500/10 text-red-600 border-red-500/20" },
    }

    const variant = variants[status]
    return (
      <Badge className={variant.className} variant="outline">
        {variant.label}
      </Badge>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Minhas Reservas</h1>
          <p className="text-muted-foreground">Gerencie suas reservas de embarcações</p>
        </div>

        {reservations.length === 0 ? (
          <Card className="border-border/50">
            <CardContent className="py-12 text-center">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Nenhuma reserva encontrada</h3>
              <p className="text-muted-foreground mb-6">Você ainda não fez nenhuma reserva</p>
              <Button asChild>
                <a href="/fleet">Explorar Embarcações</a>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reservations.map((reservation) => (
              <Card key={reservation.id} className="border-border/50 overflow-hidden">
                <div className="relative h-48 w-full">
                  <Image
                    src={reservation.boatImage || "/placeholder.svg"}
                    alt={reservation.boatName}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-3 right-3">{getStatusBadge(reservation.status)}</div>
                </div>

                <CardContent className="pt-4 space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">{reservation.boatName}</h3>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>
                        {format(new Date(reservation.startDate), "dd MMM", { locale: ptBR })} -{" "}
                        {format(new Date(reservation.endDate), "dd MMM yyyy", { locale: ptBR })}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground">
                      <DollarSign className="h-4 w-4" />
                      <span>R$ {reservation.totalPrice.toLocaleString("pt-BR")}</span>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{reservation.paymentMethod}</span>
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="pt-0">
                  {reservation.status !== "cancelled" && (
                    <Button
                      variant="outline"
                      className="w-full bg-transparent"
                      onClick={() => handleCancelReservation(reservation.id)}
                      disabled={cancellingId === reservation.id}
                    >
                      {cancellingId === reservation.id ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Cancelando...
                        </>
                      ) : (
                        <>
                          <X className="h-4 w-4 mr-2" />
                          Cancelar Reserva
                        </>
                      )}
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
