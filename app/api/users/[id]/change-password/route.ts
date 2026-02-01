import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

// POST /api/users/[id]/change-password - Alterar palavra-passe
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { currentPassword, newPassword } = body;

    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        {
          success: false,
          error: "Palavra-passe atual e nova são obrigatórias",
        },
        { status: 400 },
      );
    }

    if (newPassword.length < 8) {
      return NextResponse.json(
        {
          success: false,
          error: "A nova palavra-passe deve ter pelo menos 8 caracteres",
        },
        { status: 400 },
      );
    }

    const user = await prisma.user.findUnique({
      where: { id },
      select: { id: true, passwordHash: true },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "Utilizador não encontrado" },
        { status: 404 },
      );
    }

    // Verificar palavra-passe atual
    const isValidPassword = await bcrypt.compare(
      currentPassword,
      user.passwordHash,
    );
    if (!isValidPassword) {
      return NextResponse.json(
        { success: false, error: "Palavra-passe atual incorreta" },
        { status: 401 },
      );
    }

    // Hash da nova palavra-passe
    const hashedPassword = await bcrypt.hash(newPassword, 12);

    // Atualizar palavra-passe
    await prisma.user.update({
      where: { id },
      data: {
        passwordHash: hashedPassword,
        updatedAt: new Date(),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Palavra-passe alterada com sucesso",
    });
  } catch (error) {
    console.error("Error changing password:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao alterar palavra-passe" },
      { status: 500 },
    );
  }
}
