import {
  checkRateLimit,
  resendVerificationEmail,
  verifyEmailToken,
} from "@/lib/auth-service";
import { sendEmail } from "@/lib/email";
import { getClientIp } from "@/lib/rate-limit";
import { NextRequest, NextResponse } from "next/server";

// Template de email de verificação
function getVerificationEmailHtml(
  name: string,
  verificationUrl: string,
): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verificar Email - Gota Vermelha</title>
</head>
<body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="text-align: center; margin-bottom: 30px;">
    <span style="font-size: 48px;">🍓</span>
  </div>
  
  <div style="background: linear-gradient(135deg, #DC2626 0%, #B91C1C 100%); color: white; padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px;">
    <h1 style="margin: 0; font-size: 24px;">Verificar Email</h1>
    <p style="margin: 10px 0 0; opacity: 0.9;">Complete a verificação do seu email</p>
  </div>

  <p>Olá ${name},</p>
  <p>Recebemos um pedido para verificar o seu email. Clique no botão abaixo para confirmar:</p>

  <div style="text-align: center; margin: 30px 0;">
    <a href="${verificationUrl}" style="display: inline-block; background: linear-gradient(135deg, #DC2626 0%, #B91C1C 100%); color: white; text-decoration: none; padding: 15px 40px; border-radius: 8px; font-weight: bold; font-size: 16px;">
      Verificar Email
    </a>
  </div>

  <p style="color: #666; font-size: 14px;">Ou copie e cole este link no seu navegador:</p>
  <p style="background: #f5f5f5; padding: 10px; border-radius: 4px; word-break: break-all; font-size: 12px;">${verificationUrl}</p>

  <p style="color: #666; font-size: 14px;">Este link expira em 24 horas.</p>

  <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
  
  <p style="color: #999; font-size: 12px; text-align: center;">
    Se não solicitou esta verificação, pode ignorar este email.
  </p>
</body>
</html>
  `;
}

// POST /api/auth/verify-email - Verificar email com token
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { token } = body;

    if (!token) {
      return NextResponse.json(
        { success: false, error: "Token de verificação é obrigatório" },
        { status: 400 },
      );
    }

    const result = await verifyEmailToken(token);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 400 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Email verificado com sucesso!",
    });
  } catch (error) {
    console.error("Email verification error:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao verificar email" },
      { status: 500 },
    );
  }
}

// PUT /api/auth/verify-email - Reenviar email de verificação
export async function PUT(request: NextRequest) {
  try {
    const ip = getClientIp(request);

    // Rate limiting
    const rateLimit = await checkRateLimit(ip, "emailVerify");
    if (!rateLimit.allowed) {
      const retryAfter = Math.ceil(
        (rateLimit.resetAt.getTime() - Date.now()) / 1000,
      );
      return NextResponse.json(
        {
          success: false,
          error:
            "Demasiados pedidos. Por favor, aguarde antes de tentar novamente.",
          retryAfter,
        },
        { status: 429 },
      );
    }

    const body = await request.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json(
        { success: false, error: "Email é obrigatório" },
        { status: 400 },
      );
    }

    const result = await resendVerificationEmail(email);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 400 },
      );
    }

    // Enviar novo email de verificação
    if (result.token) {
      const baseUrl =
        process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
      const verificationUrl = `${baseUrl}/auth/verify-email?token=${result.token}`;

      try {
        await sendEmail({
          to: email,
          subject: "Verifique o seu email - Gota Vermelha",
          html: getVerificationEmailHtml("Utilizador", verificationUrl),
        });
      } catch (emailError) {
        console.error("Error sending verification email:", emailError);
        return NextResponse.json(
          { success: false, error: "Erro ao enviar email de verificação" },
          { status: 500 },
        );
      }
    }

    return NextResponse.json({
      success: true,
      message: "Email de verificação enviado com sucesso!",
    });
  } catch (error) {
    console.error("Resend verification error:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao reenviar email de verificação" },
      { status: 500 },
    );
  }
}
