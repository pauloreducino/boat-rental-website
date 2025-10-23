import type { Metadata } from "next"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { generateBreadcrumbSchema } from "@/lib/seo/json-ld"

export const metadata: Metadata = {
  title: "Perguntas Frequentes",
  description:
    "Encontre respostas para as perguntas mais comuns sobre aluguel de embarcações, reservas, segurança e muito mais.",
  alternates: {
    canonical: "/faq",
  },
}

export default function FAQPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Início", url: "/" },
    { name: "FAQ", url: "/faq" },
  ])

  const faqs = [
    {
      question: "Como funciona o processo de reserva?",
      answer:
        "O processo é simples: escolha a embarcação desejada, selecione a data e horário, preencha seus dados e confirme o pagamento. Você receberá uma confirmação por email com todos os detalhes da sua reserva.",
    },
    {
      question: "Preciso ter habilitação náutica?",
      answer:
        "Sim, para pilotar qualquer embarcação é necessário possuir habilitação náutica válida (Arrais Amador ou superior). Caso não possua, oferecemos o serviço de marinheiro profissional por um custo adicional.",
    },
    {
      question: "Qual é a política de cancelamento?",
      answer:
        "Cancelamentos com até 7 dias de antecedência têm reembolso total. Entre 3 e 7 dias, reembolso de 50%. Cancelamentos com menos de 3 dias não têm direito a reembolso. Em caso de condições climáticas adversas, remarcamos sem custo adicional.",
    },
    {
      question: "O que está incluído no aluguel?",
      answer:
        "Todas as embarcações incluem: seguro obrigatório, equipamentos de segurança (coletes salva-vidas, extintores), kit de primeiros socorros, âncora e documentação necessária. Combustível não está incluso e é cobrado à parte.",
    },
    {
      question: "Posso levar bebidas e comida a bordo?",
      answer:
        "Sim, você pode levar alimentos e bebidas não alcoólicas. Bebidas alcoólicas são permitidas para passageiros, mas o piloto não pode consumir álcool. Pedimos que mantenha a embarcação limpa e descarte o lixo adequadamente.",
    },
    {
      question: "Quantas pessoas podem ir na embarcação?",
      answer:
        "A capacidade varia de acordo com o modelo da embarcação. Cada ficha técnica especifica a capacidade máxima permitida. É importante respeitar esse limite por questões de segurança e legislação marítima.",
    },
    {
      question: "E se houver problemas técnicos durante o passeio?",
      answer:
        "Todas as embarcações passam por manutenção rigorosa antes de cada locação. Em caso de problemas técnicos, temos equipe de suporte 24h e seguro que cobre assistência. Você também receberá orientações de segurança antes de partir.",
    },
    {
      question: "Qual é o horário de retirada e devolução?",
      answer:
        "O horário padrão é das 9h às 18h, mas oferecemos flexibilidade mediante disponibilidade. Períodos noturnos têm custo adicional. A devolução deve ser feita no horário combinado para evitar taxas extras.",
    },
    {
      question: "Preciso fazer vistoria da embarcação?",
      answer:
        "Sim, antes de sair faremos uma vistoria conjunta para verificar o estado da embarcação e equipamentos. Na devolução, repetimos o processo. Isso protege tanto você quanto a empresa de possíveis divergências.",
    },
    {
      question: "Posso alugar para eventos especiais?",
      answer:
        "Sim! Oferecemos pacotes especiais para aniversários, casamentos, eventos corporativos e outras celebrações. Entre em contato para discutirmos suas necessidades e criarmos uma proposta personalizada.",
    },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Perguntas Frequentes</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Encontre respostas para as dúvidas mais comuns sobre nossos serviços
            </p>
          </div>

          <Accordion type="single" defaultValue="faq-0">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`faq-${index}`}>
                <AccordionTrigger value={`faq-${index}`}>{faq.question}</AccordionTrigger>
                <AccordionContent value={`faq-${index}`}>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-12 p-6 bg-muted rounded-xl text-center">
            <h2 className="text-xl font-bold mb-2">Não encontrou sua resposta?</h2>
            <p className="text-muted-foreground mb-4">
              Nossa equipe está pronta para ajudar com qualquer dúvida adicional
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Entre em Contato
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
