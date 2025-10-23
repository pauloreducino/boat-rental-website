import { NextResponse } from "next/server"
import { z } from "zod"

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  message: z.string().min(10),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const validatedData = contactSchema.parse(body)

    // Here you would typically:
    // 1. Send an email using Resend or another service
    // 2. Save to database
    // 3. Send to CRM

    console.log("[v0] Contact form submission:", validatedData)

    // Simulate email sending
    // const { data, error } = await resend.emails.send({
    //   from: 'Boat Rental <onboarding@resend.dev>',
    //   to: [process.env.CONTACT_EMAIL || 'contato@example.com'],
    //   subject: `Nova mensagem de ${validatedData.name}`,
    //   html: `
    //     <h2>Nova mensagem de contato</h2>
    //     <p><strong>Nome:</strong> ${validatedData.name}</p>
    //     <p><strong>Email:</strong> ${validatedData.email}</p>
    //     <p><strong>Telefone:</strong> ${validatedData.phone}</p>
    //     <p><strong>Mensagem:</strong></p>
    //     <p>${validatedData.message}</p>
    //   `,
    // })

    return NextResponse.json({ message: "Mensagem enviada com sucesso!" }, { status: 200 })
  } catch (error) {
    console.error("[v0] Contact form error:", error)

    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Dados inválidos", details: error.errors }, { status: 400 })
    }

    return NextResponse.json({ error: "Erro ao enviar mensagem. Tente novamente." }, { status: 500 })
  }
}
