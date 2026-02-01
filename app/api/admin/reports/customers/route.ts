import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET /api/admin/reports/customers - Relatório de clientes
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const period = searchParams.get("period") || "month";

    let dateFilter: Date;
    const now = new Date();

    switch (period) {
      case "week":
        dateFilter = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case "month":
        dateFilter = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case "year":
        dateFilter = new Date(now.getFullYear(), 0, 1);
        break;
      default:
        dateFilter = new Date(now.getFullYear(), now.getMonth(), 1);
    }

    // Total de clientes (B2C e B2B, excluindo ADMIN)
    const totalCustomers = await prisma.user.count({
      where: { userType: { in: ["B2C", "B2B"] } },
    });

    // Novos clientes no período
    const newCustomers = await prisma.user.count({
      where: {
        userType: { in: ["B2C", "B2B"] },
        createdAt: { gte: dateFilter },
      },
    });

    // Clientes por tipo (B2C vs B2B)
    const byUserType = await prisma.user.groupBy({
      by: ["userType"],
      where: { userType: { in: ["B2C", "B2B"] } },
      _count: true,
    });

    // Top clientes por gastos
    const topCustomersRaw = await prisma.order.findMany({
      where: {
        status: { notIn: ["cancelled"] },
        user: {
          userType: { in: ["B2C", "B2B"] },
        },
      },
      select: {
        total: true,
        userId: true,
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            userType: true,
            createdAt: true,
          },
        },
      },
    });

    // Agregar por utilizador
    const customerMap = new Map<
      string,
      {
        id: string;
        name: string;
        email: string;
        userType: string;
        createdAt: Date;
        totalSpent: number;
        orderCount: number;
      }
    >();

    topCustomersRaw.forEach((order) => {
      const userId = order.userId;
      const existing = customerMap.get(userId);
      if (existing) {
        existing.totalSpent += Number(order.total);
        existing.orderCount += 1;
      } else {
        customerMap.set(userId, {
          id: order.user.id,
          name: order.user.fullName,
          email: order.user.email,
          userType: order.user.userType,
          createdAt: order.user.createdAt,
          totalSpent: Number(order.total),
          orderCount: 1,
        });
      }
    });

    const topCustomersWithTotal = Array.from(customerMap.values())
      .sort((a, b) => b.totalSpent - a.totalSpent)
      .slice(0, 10);

    // Clientes ativos (com pedido no período)
    const activeCustomers = await prisma.user.count({
      where: {
        userType: { in: ["B2C", "B2B"] },
        orders: {
          some: {
            createdAt: { gte: dateFilter },
          },
        },
      },
    });

    // Taxa de retenção (clientes com mais de um pedido)
    const repeatCustomers = await prisma.user.count({
      where: {
        userType: { in: ["B2C", "B2B"] },
        orders: {
          some: {},
        },
      },
    });

    const customersWithMultipleOrders = await prisma.$queryRaw<
      { count: bigint }[]
    >`
      SELECT COUNT(*) as count FROM (
        SELECT u.id
        FROM "User" u
        JOIN "Order" o ON o."userId" = u.id
        WHERE u."userType" IN ('B2C', 'B2B')
        GROUP BY u.id
        HAVING COUNT(o.id) > 1
      ) as subquery
    `;

    const retentionRate =
      repeatCustomers > 0
        ? (
            (Number(customersWithMultipleOrders[0]?.count || 0) /
              repeatCustomers) *
            100
          ).toFixed(1)
        : "0";

    // Novos registos por dia
    const dailyRegistrations = await prisma.$queryRaw`
      SELECT DATE("createdAt") as date, COUNT(*)::int as count
      FROM "User"
      WHERE "userType" IN ('B2C', 'B2B')
        AND "createdAt" >= ${dateFilter}
      GROUP BY DATE("createdAt")
      ORDER BY date ASC
    `;

    return NextResponse.json({
      success: true,
      data: {
        summary: {
          totalCustomers,
          newCustomers,
          activeCustomers,
          retentionRate: parseFloat(retentionRate),
        },
        byUserType,
        topCustomers: topCustomersWithTotal,
        dailyRegistrations,
      },
    });
  } catch (error) {
    console.error("Error generating customer report:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao gerar relatório de clientes" },
      { status: 500 },
    );
  }
}
