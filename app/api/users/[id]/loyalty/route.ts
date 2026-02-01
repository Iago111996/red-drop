import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET /api/users/[id]/loyalty - Obter histórico de pontos
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const skip = (page - 1) * limit;

    // Buscar LoyaltyPoints do utilizador
    const loyaltyPoints = await prisma.loyaltyPoints.findUnique({
      where: { userId: id },
      select: {
        id: true,
        pointsBalance: true,
        totalEarned: true,
        totalSpent: true,
        tier: true,
      },
    });

    if (!loyaltyPoints) {
      return NextResponse.json(
        {
          success: false,
          error: "Utilizador não encontrado ou sem programa de fidelidade",
        },
        { status: 404 },
      );
    }

    // Buscar transações via userId
    const [transactions, total] = await Promise.all([
      prisma.loyaltyTransaction.findMany({
        where: { userId: id },
        select: {
          id: true,
          pointsChange: true,
          transactionType: true,
          description: true,
          orderId: true,
          createdAt: true,
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.loyaltyTransaction.count({ where: { userId: id } }),
    ]);

    // Calcular próximo nível
    const levels = [
      { name: "bronze", minPoints: 0, maxPoints: 499, discount: 0 },
      { name: "silver", minPoints: 500, maxPoints: 1499, discount: 5 },
      { name: "gold", minPoints: 1500, maxPoints: 2999, discount: 10 },
      { name: "platinum", minPoints: 3000, maxPoints: Infinity, discount: 15 },
    ];

    const currentLevelInfo =
      levels.find((l) => l.name === loyaltyPoints.tier.toLowerCase()) ||
      levels[0];
    const nextLevel = levels.find(
      (l) => l.minPoints > currentLevelInfo.minPoints,
    );

    return NextResponse.json({
      success: true,
      data: {
        pointsBalance: loyaltyPoints.pointsBalance,
        totalEarned: loyaltyPoints.totalEarned,
        totalSpent: loyaltyPoints.totalSpent,
        tier: loyaltyPoints.tier,
        currentDiscount: currentLevelInfo.discount,
        nextLevel: nextLevel
          ? {
              name: nextLevel.name,
              pointsNeeded: nextLevel.minPoints - loyaltyPoints.pointsBalance,
              discount: nextLevel.discount,
            }
          : null,
        transactions,
      },
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching loyalty info:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar informações de fidelidade" },
      { status: 500 },
    );
  }
}
