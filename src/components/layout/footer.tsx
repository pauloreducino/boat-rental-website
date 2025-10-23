import Link from "next/link"
import { Anchor, Facebook, Instagram, Twitter } from "lucide-react"

export function Footer() {
  const footerLinks = {
    company: [
      { name: "Sobre", href: "/about" },
      { name: "Frota", href: "/fleet" },
      { name: "Contato", href: "/contact" },
    ],
    support: [
      { name: "FAQ", href: "/faq" },
      { name: "Políticas", href: "/policies" },
      { name: "Termos de Uso", href: "/terms" },
      { name: "Privacidade", href: "/privacy" },
    ],
    social: [
      { name: "Facebook", href: "#", icon: Facebook },
      { name: "Instagram", href: "#", icon: Instagram },
      { name: "Twitter", href: "#", icon: Twitter },
    ],
  }

  return (
    <footer className="bg-muted border-t border-border" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Rodapé
      </h2>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <Anchor className="h-8 w-8 text-primary transition-transform group-hover:scale-110" aria-hidden="true" />
              <span className="text-xl font-bold">Boat Rental</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Experiência náutica premium com reservas online simples e seguras.
            </p>
            <div className="flex space-x-4">
              {footerLinks.social.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={item.name}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                )
              })}
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div>
              <h3 className="text-sm font-semibold leading-6 text-foreground">Empresa</h3>
              <ul role="list" className="mt-4 space-y-3">
                {footerLinks.company.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold leading-6 text-foreground">Suporte</h3>
              <ul role="list" className="mt-4 space-y-3">
                {footerLinks.support.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8">
          <p className="text-xs text-muted-foreground text-center">
            &copy; {new Date().getFullYear()} Boat Rental. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
