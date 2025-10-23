import type { Metadata } from "next"
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form"

export const metadata: Metadata = {
  title: "Recuperar Senha | Aluguel de Embarcações",
  description: "Recupere sua senha",
}

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted/20 to-background px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Recuperar Senha</h1>
          <p className="text-muted-foreground">Digite seu email para redefinir sua senha</p>
        </div>

        <ForgotPasswordForm />
      </div>
    </div>
  )
}
