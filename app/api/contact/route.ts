import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// POST /api/contact - Enviar mensagem de contacto
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message } = body;

    // Validar campos obrigatórios
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Nome, email e mensagem são obrigatórios" },
        { status: 400 },
      );
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Email inválido" },
        { status: 400 },
      );
    }

    // Enviar email
    await resend.emails.send({
      from: "Gota Vermelha <noreply@gotavermelha.es>",
      to: ["info@gotavermelha.es"],
      replyTo: email,
      subject: `[Contacto] ${subject || "Nova mensagem"} - ${name}`,
      html: `
        <h2>Nova mensagem de contacto</h2>
        <p><strong>Nome:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        ${phone ? `<p><strong>Telefone:</strong> ${phone}</p>` : ""}
        <p><strong>Assunto:</strong> ${subject || "Não especificado"}</p>
        <hr>
        <p><strong>Mensagem:</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
    });

    // Enviar confirmação ao cliente
    await resend.emails.send({
      from: "Gota Vermelha <noreply@gotavermelha.es>",
      to: [email],
      subject: "Recebemos a sua mensagem - Gota Vermelha",
      html: `
        <h2>Olá ${name},</h2>
        <p>Obrigado por entrar em contacto connosco!</p>
        <p>Recebemos a sua mensagem e responderemos em breve.</p>
        <hr>
        <p><strong>A sua mensagem:</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
        <hr>
        <p>Cumprimentos,<br>Equipa Gota Vermelha</p>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "Mensagem enviada com sucesso!",
    });
  } catch (error) {
    console.error("Error sending contact message:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao enviar mensagem" },
      { status: 500 },
    );
  }
}
