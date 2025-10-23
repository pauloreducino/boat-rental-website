import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CallToAction() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Pronto Para Sua Próxima Aventura?</h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-pretty opacity-90">
            Reserve agora e garanta os melhores preços para sua experiência náutica inesquecível
          </p>
          <Button size="lg" variant="outline" asChild className="bg-white text-primary hover:bg-white/90">
            <Link href="/fleet">
              Explorar Frota
              <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
