import type { Metadata } from "next"
import { DashboardContent } from "@/components/dashboard/dashboard-content"

export const metadata: Metadata = {
  title: "Minhas Reservas | Aluguel de Embarcações",
  description: "Gerencie suas reservas de embarcações",
}

export default function DashboardPage() {
  return <DashboardContent />
}
