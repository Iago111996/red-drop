import { logoutUser } from "@/lib/auth-service";
import { NextResponse } from "next/server";

// POST /api/auth/logout - Terminar sessão
export async function POST() {
  try {
    await logoutUser();

    return NextResponse.json({
      success: true,
      message: "Sessão terminada com sucesso",
    });
  } catch (error) {
    console.error("Error logging out:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao terminar sessão" },
      { status: 500 },
    );
  }
}
