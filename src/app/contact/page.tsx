import type { Metadata } from "next"
import { ContactForm } from "@/components/contact/contact-form"
import { Mail, Phone, MapPin } from "lucide-react"
import { generateBreadcrumbSchema } from "@/lib/seo/json-ld"

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Entre em contato conosco para tirar dúvidas, fazer reservas ou solicitar informações sobre nossa frota.",
  alternates: {
    canonical: "/contact",
  },
}

export default function ContactPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Início", url: "/" },
    { name: "Contato", url: "/contact" },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Entre em Contato</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Estamos aqui para ajudar. Envie sua mensagem e responderemos em breve.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold mb-6">Informações de Contato</h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Mail className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <a
                      href="mailto:contato@example.com"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      contato@example.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Phone className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Telefone</h3>
                    <a href="tel:+5521999999999" className="text-muted-foreground hover:text-primary transition-colors">
                      +55 (21) 99999-9999
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Endereço</h3>
                    <p className="text-muted-foreground">
                      Marina da Glória
                      <br />
                      Rio de Janeiro, RJ
                      <br />
                      CEP 20021-060
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-muted rounded-xl">
                <h3 className="font-semibold mb-2">Horário de Atendimento</h3>
                <p className="text-muted-foreground text-sm">
                  Segunda a Sexta: 9h às 18h
                  <br />
                  Sábado: 9h às 14h
                  <br />
                  Domingo: Fechado
                </p>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </div>
    </>
  )
}
