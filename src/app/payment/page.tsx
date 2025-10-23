import type { Metadata } from "next"
import { PaymentContent } from "@/components/payment/payment-content"

export const metadata: Metadata = {
  title: "Pagamento | Aluguel de Embarcações",
  description: "Finalize sua reserva",
}

export default function PaymentPage() {
  return <PaymentContent />
}
