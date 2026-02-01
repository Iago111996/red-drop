import { checkRateLimit, registerUser } from "@/lib/auth-service";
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
    <h1 style="margin: 0; font-size: 24px;">Bem-vindo à Gota Vermelha!</h1>
    <p style="margin: 10px 0 0; opacity: 0.9;">Verifique o seu email para começar</p>
  </div>

  <p>Olá ${name},</p>
  <p>Obrigado por se registar na Gota Vermelha! Para completar o seu registo e começar a fazer pedidos, por favor verifique o seu email clicando no botão abaixo:</p>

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
    Se não criou uma conta na Gota Vermelha, pode ignorar este email.
  </p>
</body>
</html>
  `;
}

// POST /api/auth/register - Registar novo utilizador
export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);

    // Rate limiting
    const rateLimit = await checkRateLimit(ip, "register");
    if (!rateLimit.allowed) {
      const retryAfter = Math.ceil(
        (rateLimit.resetAt.getTime() - Date.now()) / 1000,
      );
      return NextResponse.json(
        {
          success: false,
          error:
            "Demasiadas tentativas de registo. Por favor, aguarde antes de tentar novamente.",
          retryAfter,
        },
        {
          status: 429,
          headers: {
            "Retry-After": retryAfter.toString(),
            "X-RateLimit-Remaining": "0",
          },
        },
      );
    }

    const body = await request.json();
    const { fullName, email, password, phone } = body;

    // Validar campos obrigatórios
    if (!fullName || !email || !password) {
      return NextResponse.json(
        { success: false, error: "Nome, email e password são obrigatórios" },
        { status: 400 },
      );
    }

    // Executar registo com todas as validações
    const result = await registerUser({ fullName, email, password, phone });

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 400 },
      );
    }

    // Enviar email de verificação
    if (result.verificationToken && result.user) {
      const baseUrl =
        process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
      const verificationUrl = `${baseUrl}/auth/verify-email?token=${result.verificationToken}`;

      try {
        await sendEmail({
          to: result.user.email,
          subject: "Verifique o seu email - Gota Vermelha",
          html: getVerificationEmailHtml(result.user.fullName, verificationUrl),
        });
      } catch (emailError) {
        console.error("Error sending verification email:", emailError);
        // Não falhar o registo se o email não for enviado
      }
    }

    // Resposta com dados do utilizador
    return NextResponse.json(
      {
        success: true,
        data: {
          user: result.user,
          message:
            "Conta criada com sucesso! Verifique o seu email para ativar a sua conta.",
        },
      },
      {
        status: 201,
        headers: {
          "X-RateLimit-Remaining": rateLimit.remaining.toString(),
        },
      },
    );
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json(
      { success: false, error: "Erro interno do servidor" },
      { status: 500 },
    );
  }
}
