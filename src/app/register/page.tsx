import type { Metadata } from "next"
import { RegisterForm } from "@/components/auth/register-form"

export const metadata: Metadata = {
  title: "Cadastro | Aluguel de Embarcações",
  description: "Crie sua conta para fazer reservas de embarcações",
}

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted/20 to-background px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Criar Conta</h1>
          <p className="text-muted-foreground">Cadastre-se para começar a reservar</p>
        </div>

        <RegisterForm />
      </div>
    </div>
  )
}
