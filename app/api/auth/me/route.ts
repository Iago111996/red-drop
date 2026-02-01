import { getSession, refreshAccessToken } from "@/lib/auth-service";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// GET /api/auth/me - Obter utilizador atual
export async function GET() {
  try {
    let session = await getSession();

    // Tentar refresh se não houver sessão válida
    if (!session) {
      const refreshed = await refreshAccessToken();
      if (refreshed) {
        session = await getSession();
      }
    }

    if (!session) {
      return NextResponse.json(
        { success: false, error: "Não autenticado" },
        { status: 401 },
      );
    }

    // Buscar utilizador atualizado da base de dados
    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      include: {
        loyaltyPoints: true,
        profile: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "Utilizador não encontrado" },
        { status: 404 },
      );
    }

    if (!user.isActive) {
      return NextResponse.json(
        { success: false, error: "Conta desativada" },
        { status: 401 },
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        user: {
          id: user.id,
          fullName: user.fullName,
          email: user.email,
          phone: user.phone,
          userType: user.userType,
          isActive: user.isActive,
          emailVerified: user.emailVerified,
          loyaltyPoints: user.loyaltyPoints?.pointsBalance ?? 0,
          loyaltyTier: user.loyaltyPoints?.tier ?? "BRONZE",
          profile: user.profile,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
        },
      },
    });
  } catch (error) {
    console.error("Error getting current user:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao obter utilizador" },
      { status: 500 },
    );
  }
}
