import type React from "react"
import type { Metadata } from "next"
import { Geist } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ThemeProvider } from "@/components/providers/theme-provider"

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://example.com"),
  title: {
    default: "Aluguel de Lanchas | Experiência Náutica Premium",
    template: "%s | Aluguel de Lanchas",
  },
  description:
    "Alugue lanchas, iates e catamarãs com facilidade. Experiência náutica premium com reservas online simples e seguras.",
  keywords: ["aluguel de lanchas", "aluguel de iates", "turismo náutico", "passeio de barco", "reserva online"],
  authors: [{ name: "Boat Rental" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Aluguel de Lanchas",
    title: "Aluguel de Lanchas | Experiência Náutica Premium",
    description: "Alugue lanchas, iates e catamarãs com facilidade.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Aluguel de Lanchas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aluguel de Lanchas | Experiência Náutica Premium",
    description: "Alugue lanchas, iates e catamarãs com facilidade.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={geistSans.variable}>
        <a href="#main-content" className="skip-to-main sr-only focus:not-sr-only">
          Pular para o conteúdo principal
        </a>
        <ThemeProvider>
          <Header />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
