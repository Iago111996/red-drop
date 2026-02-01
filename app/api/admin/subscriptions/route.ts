import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET /api/admin/subscriptions - Listar subscrições
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const status = searchParams.get("status");
    const skip = (page - 1) * limit;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: any = {};

    if (status) {
      where.status = status;
    }

    const [subscriptions, total, stats] = await Promise.all([
      prisma.subscription.findMany({
        where,
        include: {
          user: {
            select: {
              id: true,
              fullName: true,
              email: true,
            },
          },
          items: {
            include: {
              product: {
                select: {
                  id: true,
                  nameEs: true,
                  imageUrls: true,
                  priceB2C: true,
                },
              },
            },
          },
        },
        orderBy: { nextDeliveryDate: "asc" },
        skip,
        take: limit,
      }),
      prisma.subscription.count({ where }),
      prisma.subscription.groupBy({
        by: ["status"],
        _count: true,
      }),
    ]);

    // Calcular receita mensal recorrente
    const activeSubscriptions = await prisma.subscription.findMany({
      where: { status: "active" },
      include: {
        items: {
          include: {
            product: { select: { priceB2C: true } },
          },
        },
      },
    });

    const mrr = activeSubscriptions.reduce((sum: number, sub) => {
      const monthlyMultiplier =
        sub.frequency === "weekly" ? 4 : sub.frequency === "biweekly" ? 2 : 1;
      const subscriptionTotal = sub.items.reduce((itemSum, item) => {
        return itemSum + Number(item.product.priceB2C) * item.quantity;
      }, 0);
      return sum + subscriptionTotal * monthlyMultiplier;
    }, 0);

    return NextResponse.json({
      success: true,
      data: subscriptions,
      stats: {
        byStatus: stats,
        mrr,
        total: await prisma.subscription.count(),
      },
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching subscriptions:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar subscrições" },
      { status: 500 },
    );
  }
}
