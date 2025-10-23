"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { createReservation } from "@/lib/reservations/storage"
import { boats } from "@/lib/data/boats"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CreditCard, Smartphone, Loader2, CheckCircle, AlertCircle } from "lucide-react"
import Image from "next/image"
import { format, differenceInDays } from "date-fns"
import { ptBR } from "date-fns/locale"

type PaymentMethod = "pix" | "credit" | "debit"

export function PaymentContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, isAuthenticated, loading } = useAuth()

  const boatId = searchParams.get("boatId")
  const startDate = searchParams.get("startDate")
  const endDate = searchParams.get("endDate")

  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("pix")
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)
  const [error, setError] = useState("")

  // Card form state
  const [cardNumber, setCardNumber] = useState("")
  const [cardName, setCardName] = useState("")
  const [cardExpiry, setCardExpiry] = useState("")
  const [cardCvv, setCardCvv] = useState("")

  const boat = boats.find((b) => b.id === boatId)

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push(`/login?redirect=/payment?boatId=${boatId}&startDate=${startDate}&endDate=${endDate}`)
    }
  }, [isAuthenticated, loading, router, boatId, startDate, endDate])

  if (loading || !isAuthenticated || !boat || !startDate || !endDate) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  const start = new Date(startDate)
  const end = new Date(endDate)
  const days = differenceInDays(end, start)
  const totalPrice = boat.pricePerDay * days

  const handlePayment = async () => {
    setIsProcessing(true)
    setError("")

    // Validate card details if credit/debit
    if (selectedMethod !== "pix") {
      if (!cardNumber || !cardName || !cardExpiry || !cardCvv) {
        setError("Preencha todos os campos do cartão")
        setIsProcessing(false)
        return
      }

      // Validate test card number
      if (cardNumber !== "4111111111111111") {
        setError("Use o número de cartão de teste: 4111 1111 1111 1111")
        setIsProcessing(false)
        return
      }
    }

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Create reservation
    const reservation = createReservation({
      userId: user!.id,
      boatId: boat.id,
      boatName: boat.name,
      boatImage: boat.images[0],
      startDate,
      endDate,
      totalPrice,
      status: "confirmed",
      paymentMethod:
        selectedMethod === "pix" ? "PIX" : selectedMethod === "credit" ? "Cartão de Crédito" : "Cartão de Débito",
    })

    setPaymentSuccess(true)
    setIsProcessing(false)

    // Redirect to dashboard after 2 seconds
    setTimeout(() => {
      router.push("/dashboard")
    }, 2000)
  }

  if (paymentSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted/20 to-background px-4">
        <Card className="max-w-md w-full border-border/50">
          <CardContent className="pt-6 text-center space-y-4">
            <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">Pagamento Confirmado!</h2>
            <p className="text-muted-foreground">
              Sua reserva foi confirmada com sucesso. Redirecionando para suas reservas...
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-foreground mb-8">Finalizar Reserva</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Payment Methods */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-border/50">
              <CardContent className="pt-6">
                <h2 className="text-xl font-semibold text-foreground mb-4">Método de Pagamento</h2>

                <div className="space-y-3">
                  <button
                    onClick={() => setSelectedMethod("pix")}
                    className={`w-full flex items-center gap-4 p-4 rounded-lg border-2 transition-colors ${
                      selectedMethod === "pix" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                    }`}
                  >
                    <Smartphone className="h-6 w-6 text-primary" />
                    <div className="flex-1 text-left">
                      <div className="font-semibold text-foreground">PIX</div>
                      <div className="text-sm text-muted-foreground">Pagamento instantâneo</div>
                    </div>
                  </button>

                  <button
                    onClick={() => setSelectedMethod("credit")}
                    className={`w-full flex items-center gap-4 p-4 rounded-lg border-2 transition-colors ${
                      selectedMethod === "credit"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <CreditCard className="h-6 w-6 text-primary" />
                    <div className="flex-1 text-left">
                      <div className="font-semibold text-foreground">Cartão de Crédito</div>
                      <div className="text-sm text-muted-foreground">Parcelamento disponível</div>
                    </div>
                  </button>

                  <button
                    onClick={() => setSelectedMethod("debit")}
                    className={`w-full flex items-center gap-4 p-4 rounded-lg border-2 transition-colors ${
                      selectedMethod === "debit"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <CreditCard className="h-6 w-6 text-primary" />
                    <div className="flex-1 text-left">
                      <div className="font-semibold text-foreground">Cartão de Débito</div>
                      <div className="text-sm text-muted-foreground">Pagamento à vista</div>
                    </div>
                  </button>
                </div>
              </CardContent>
            </Card>

            {/* Payment Details */}
            {selectedMethod === "pix" ? (
              <Card className="border-border/50">
                <CardContent className="pt-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Pagamento via PIX</h3>
                  <div className="bg-muted/50 rounded-lg p-6 text-center space-y-4">
                    <div className="w-48 h-48 bg-white mx-auto rounded-lg flex items-center justify-center">
                      <div className="text-xs text-gray-500">QR Code PIX</div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Escaneie o QR Code acima ou use a chave PIX de teste
                    </p>
                    <div className="bg-background rounded-lg p-3">
                      <code className="text-sm">pix@boatrental.com.br</code>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-border/50">
                <CardContent className="pt-6 space-y-4">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Dados do Cartão</h3>

                  <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 space-y-2">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div className="text-sm text-blue-600">
                        <div className="font-semibold mb-1">Dados de Teste</div>
                        <div>Número: 4111 1111 1111 1111</div>
                        <div>Validade: Qualquer data futura</div>
                        <div>CVV: Qualquer 3 dígitos</div>
                        <div>Nome: Qualquer nome</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Número do Cartão</label>
                    <Input
                      type="text"
                      placeholder="4111 1111 1111 1111"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\s/g, ""))}
                      maxLength={16}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Nome no Cartão</label>
                    <Input
                      type="text"
                      placeholder="JOÃO SILVA"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value.toUpperCase())}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Validade</label>
                      <Input
                        type="text"
                        placeholder="MM/AA"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        maxLength={5}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">CVV</label>
                      <Input
                        type="text"
                        placeholder="123"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        maxLength={3}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {error && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 flex items-start gap-2">
                <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            <Button onClick={handlePayment} disabled={isProcessing} className="w-full" size="lg">
              {isProcessing ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                  Processando...
                </>
              ) : (
                `Pagar R$ ${totalPrice.toLocaleString("pt-BR")}`
              )}
            </Button>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="border-border/50 sticky top-24">
              <CardContent className="pt-6 space-y-4">
                <h2 className="text-xl font-semibold text-foreground">Resumo da Reserva</h2>

                <div className="relative h-48 w-full rounded-lg overflow-hidden">
                  <Image src={boat.images[0] || "/placeholder.svg"} alt={boat.name} fill className="object-cover" />
                </div>

                <div>
                  <h3 className="font-semibold text-foreground text-lg">{boat.name}</h3>
                  <p className="text-sm text-muted-foreground">{boat.type}</p>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Check-in</span>
                    <span className="font-medium text-foreground">
                      {format(start, "dd MMM yyyy", { locale: ptBR })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Check-out</span>
                    <span className="font-medium text-foreground">{format(end, "dd MMM yyyy", { locale: ptBR })}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Duração</span>
                    <span className="font-medium text-foreground">{days} dias</span>
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">
                      R$ {boat.pricePerDay.toLocaleString("pt-BR")} x {days} dias
                    </span>
                    <span className="font-medium text-foreground">R$ {totalPrice.toLocaleString("pt-BR")}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold">
                    <span className="text-foreground">Total</span>
                    <span className="text-primary">R$ {totalPrice.toLocaleString("pt-BR")}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
