import { checkRateLimit, loginUser } from "@/lib/auth-service";
import { getClientIp } from "@/lib/rate-limit";
import { NextRequest, NextResponse } from "next/server";

// POST /api/auth/login - Login de utilizador
export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);

    // Rate limiting
    const rateLimit = await checkRateLimit(ip, "login");
    if (!rateLimit.allowed) {
      const retryAfter = Math.ceil(
        (rateLimit.resetAt.getTime() - Date.now()) / 1000,
      );
      return NextResponse.json(
        {
          success: false,
          error:
            "Demasiadas tentativas de login. Por favor, aguarde antes de tentar novamente.",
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
    const { email, password } = body;

    // Validar campos obrigatórios
    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: "Email e password são obrigatórios" },
        { status: 400 },
      );
    }

    // Executar login com todas as verificações
    const result = await loginUser(email, password, ip);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 401 },
      );
    }

    // Resposta com dados do utilizador (tokens são setados como cookies automaticamente)
    return NextResponse.json(
      {
        success: true,
        data: {
          user: result.user,
        },
      },
      {
        headers: {
          "X-RateLimit-Remaining": rateLimit.remaining.toString(),
        },
      },
    );
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { success: false, error: "Erro interno do servidor" },
      { status: 500 },
    );
  }
}
