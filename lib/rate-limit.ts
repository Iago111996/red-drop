import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, resetRateLimit } from "./auth-service";

// Tipos de ação para rate limiting
export type RateLimitAction =
  | "login"
  | "register"
  | "passwordReset"
  | "emailVerify";

// Helper para obter o IP do request
export function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");

  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }

  if (realIp) {
    return realIp;
  }

  return "unknown";
}

// Middleware de rate limiting
export async function withRateLimit(
  request: NextRequest,
  action: RateLimitAction,
  handler: () => Promise<NextResponse>,
): Promise<NextResponse> {
  const ip = getClientIp(request);

  const rateLimit = await checkRateLimit(ip, action);

  if (!rateLimit.allowed) {
    const retryAfter = Math.ceil(
      (rateLimit.resetAt.getTime() - Date.now()) / 1000,
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Demasiadas tentativas. Por favor, aguarde antes de tentar novamente.",
        retryAfter,
        resetAt: rateLimit.resetAt.toISOString(),
      },
      {
        status: 429,
        headers: {
          "Retry-After": retryAfter.toString(),
          "X-RateLimit-Remaining": "0",
          "X-RateLimit-Reset": rateLimit.resetAt.toISOString(),
        },
      },
    );
  }

  const response = await handler();

  // Adicionar headers de rate limit à resposta
  response.headers.set("X-RateLimit-Remaining", rateLimit.remaining.toString());
  response.headers.set("X-RateLimit-Reset", rateLimit.resetAt.toISOString());

  return response;
}

// Função para resetar rate limit após sucesso (opcional)
export async function clearRateLimitOnSuccess(
  request: NextRequest,
  action: RateLimitAction,
): Promise<void> {
  const ip = getClientIp(request);
  await resetRateLimit(ip, action);
}
