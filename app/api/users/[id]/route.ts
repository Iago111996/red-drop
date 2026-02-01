import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET /api/users/[id] - Obter perfil do utilizador
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        fullName: true,
        email: true,
        phone: true,
        userType: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
        profile: true,
        loyaltyPoints: {
          select: {
            pointsBalance: true,
            totalEarned: true,
            totalSpent: true,
            tier: true,
          },
        },
        _count: {
          select: {
            orders: true,
            reviews: true,
            addresses: true,
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "Utilizador não encontrado" },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error("Error fetching user:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar utilizador" },
      { status: 500 },
    );
  }
}

// PATCH /api/users/[id] - Atualizar perfil
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const user = await prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "Utilizador não encontrado" },
        { status: 404 },
      );
    }

    const { fullName, phone } = body;

    const updatedUser = await prisma.user.update({
      where: { id },
      data: {
        ...(fullName && { fullName }),
        ...(phone && { phone }),
        updatedAt: new Date(),
      },
      select: {
        id: true,
        fullName: true,
        email: true,
        phone: true,
        userType: true,
        isActive: true,
        loyaltyPoints: {
          select: {
            pointsBalance: true,
            tier: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: updatedUser,
    });
  } catch (error) {
    console.error("Error updating user:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao atualizar utilizador" },
      { status: 500 },
    );
  }
}
