import { refreshAccessToken } from "@/lib/auth-service";
import { NextResponse } from "next/server";

// POST /api/auth/refresh - Renovar access token usando refresh token
export async function POST() {
  try {
    const tokens = await refreshAccessToken();

    if (!tokens) {
      return NextResponse.json(
        {
          success: false,
          error: "Sessão expirada. Por favor, faça login novamente.",
        },
        { status: 401 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Token renovado com sucesso",
    });
  } catch (error) {
    console.error("Refresh token error:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao renovar sessão" },
      { status: 500 },
    );
  }
}
