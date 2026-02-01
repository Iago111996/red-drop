import {
  checkRateLimit,
  createPasswordResetToken,
  resetPassword,
  verifyPasswordResetToken,
} from "@/lib/auth-service";
import { sendEmail } from "@/lib/email";
import { prisma } from "@/lib/prisma";
import { getClientIp } from "@/lib/rate-limit";
import { NextRequest, NextResponse } from "next/server";

// Template de email de reset de password
function getPasswordResetEmailHtml(name: string, resetUrl: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Redefinir Password - Gota Vermelha</title>
</head>
<body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="text-align: center; margin-bottom: 30px;">
    <span style="font-size: 48px;">🍓</span>
  </div>
  
  <div style="background: linear-gradient(135deg, #DC2626 0%, #B91C1C 100%); color: white; padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px;">
    <h1 style="margin: 0; font-size: 24px;">🔐 Redefinir Password</h1>
    <p style="margin: 10px 0 0; opacity: 0.9;">Recebemos um pedido para redefinir a sua password</p>
  </div>

  <p>Olá ${name},</p>
  <p>Recebemos um pedido para redefinir a password da sua conta. Se foi você que fez este pedido, clique no botão abaixo:</p>

  <div style="text-align: center; margin: 30px 0;">
    <a href="${resetUrl}" style="display: inline-block; background: linear-gradient(135deg, #DC2626 0%, #B91C1C 100%); color: white; text-decoration: none; padding: 15px 40px; border-radius: 8px; font-weight: bold; font-size: 16px;">
      Redefinir Password
    </a>
  </div>

  <p style="color: #666; font-size: 14px;">Ou copie e cole este link no seu navegador:</p>
  <p style="background: #f5f5f5; padding: 10px; border-radius: 4px; word-break: break-all; font-size: 12px;">${resetUrl}</p>

  <div style="background: #FEF3C7; border: 1px solid #F59E0B; padding: 15px; border-radius: 8px; margin: 20px 0;">
    <p style="margin: 0; color: #92400E; font-size: 14px;">
      <strong>⚠️ Importante:</strong> Este link expira em 1 hora por motivos de segurança.
    </p>
  </div>

  <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
  
  <p style="color: #999; font-size: 12px; text-align: center;">
    Se não solicitou a redefinição da password, pode ignorar este email com segurança. A sua password permanecerá inalterada.
  </p>
</body>
</html>
  `;
}

// POST /api/auth/forgot-password - Solicitar reset de password
export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);

    // Rate limiting
    const rateLimit = await checkRateLimit(ip, "passwordReset");
    if (!rateLimit.allowed) {
      const retryAfter = Math.ceil(
        (rateLimit.resetAt.getTime() - Date.now()) / 1000,
      );
      return NextResponse.json(
        {
          success: false,
          error:
            "Demasiados pedidos de redefinição. Por favor, aguarde antes de tentar novamente.",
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

    // Criar token de reset (mesmo que o email não exista, retornamos sucesso por segurança)
    const result = await createPasswordResetToken(email);

    // Se temos um token, enviar email
    if (result.token && result.userId) {
      const user = await prisma.user.findUnique({
        where: { id: result.userId },
        select: { fullName: true },
      });

      const baseUrl =
        process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
      const resetUrl = `${baseUrl}/auth/reset-password?token=${result.token}`;

      try {
        await sendEmail({
          to: email,
          subject: "Redefinir Password - Gota Vermelha",
          html: getPasswordResetEmailHtml(
            user?.fullName || "Utilizador",
            resetUrl,
          ),
        });
      } catch (emailError) {
        console.error("Error sending password reset email:", emailError);
        // Não revelar erro de email ao utilizador
      }
    }

    // Sempre retornar sucesso (não revelar se o email existe ou não)
    return NextResponse.json({
      success: true,
      message:
        "Se o email estiver registado, receberá instruções para redefinir a password.",
    });
  } catch (error) {
    console.error("Forgot password error:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao processar pedido" },
      { status: 500 },
    );
  }
}

// GET /api/auth/forgot-password - Verificar se token é válido
export async function GET(request: NextRequest) {
  try {
    const token = request.nextUrl.searchParams.get("token");

    if (!token) {
      return NextResponse.json(
        { success: false, error: "Token é obrigatório" },
        { status: 400 },
      );
    }

    const result = await verifyPasswordResetToken(token);

    if (!result.valid) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 400 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Token válido",
    });
  } catch (error) {
    console.error("Verify reset token error:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao verificar token" },
      { status: 500 },
    );
  }
}

// PUT /api/auth/forgot-password - Redefinir password com token
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { token, password } = body;

    if (!token || !password) {
      return NextResponse.json(
        { success: false, error: "Token e nova password são obrigatórios" },
        { status: 400 },
      );
    }

    const result = await resetPassword(token, password);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 400 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Password redefinida com sucesso! Pode agora fazer login.",
    });
  } catch (error) {
    console.error("Reset password error:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao redefinir password" },
      { status: 500 },
    );
  }
}
