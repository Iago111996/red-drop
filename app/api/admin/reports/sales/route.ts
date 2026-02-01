import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET /api/admin/reports/sales - Relatório de vendas
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const period = searchParams.get("period") || "month";
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let dateFilter: any = {};
    const now = new Date();

    if (startDate && endDate) {
      dateFilter = {
        createdAt: {
          gte: new Date(startDate),
          lte: new Date(endDate),
        },
      };
    } else {
      switch (period) {
        case "today":
          const todayStart = new Date(now.setHours(0, 0, 0, 0));
          dateFilter = { createdAt: { gte: todayStart } };
          break;
        case "week":
          const weekStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          dateFilter = { createdAt: { gte: weekStart } };
          break;
        case "month":
          const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
          dateFilter = { createdAt: { gte: monthStart } };
          break;
        case "year":
          const yearStart = new Date(now.getFullYear(), 0, 1);
          dateFilter = { createdAt: { gte: yearStart } };
          break;
      }
    }

    // Vendas totais
    const salesTotal = await prisma.order.aggregate({
      where: {
        ...dateFilter,
        status: { notIn: ["cancelled"] },
        paymentStatus: "paid",
      },
      _sum: { total: true },
      _count: true,
      _avg: { total: true },
    });

    // Vendas por status
    const salesByStatus = await prisma.order.groupBy({
      by: ["status"],
      where: dateFilter,
      _count: true,
      _sum: { total: true },
    });

    // Top produtos (usando subtotal em vez de total)
    const topProducts = await prisma.orderItem.groupBy({
      by: ["productId"],
      where: {
        order: dateFilter,
      },
      _sum: {
        quantity: true,
        subtotal: true,
      },
      orderBy: {
        _sum: { subtotal: "desc" },
      },
      take: 10,
    });

    const productIds = topProducts.map((p) => p.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
      select: {
        id: true,
        nameEs: true,
        nameGl: true,
        nameEn: true,
        imageUrls: true,
      },
    });

    const topProductsWithDetails = topProducts.map((p) => {
      const product = products.find((prod) => prod.id === p.productId);
      return {
        ...p,
        product: product
          ? {
              id: product.id,
              name: product.nameEs,
              images: product.imageUrls,
            }
          : null,
      };
    });

    // Top categorias (category é enum, não tabela separada)
    const topCategoriesRaw = await prisma.orderItem.groupBy({
      by: ["productId"],
      where: {
        order: {
          ...dateFilter,
          status: { notIn: ["CANCELLED"] },
        },
      },
      _sum: {
        quantity: true,
        subtotal: true,
      },
    });

    // Buscar produtos para obter categorias
    const categoryProductIds = topCategoriesRaw.map((p) => p.productId);
    const categoryProducts = await prisma.product.findMany({
      where: { id: { in: categoryProductIds } },
      select: { id: true, category: true },
    });

    // Agregar por categoria
    const categoryMap = new Map<
      string,
      { orderCount: number; revenue: number }
    >();
    topCategoriesRaw.forEach((item) => {
      const product = categoryProducts.find((p) => p.id === item.productId);
      if (product) {
        const category = product.category;
        const existing = categoryMap.get(category) || {
          orderCount: 0,
          revenue: 0,
        };
        categoryMap.set(category, {
          orderCount: existing.orderCount + (item._sum.quantity || 0),
          revenue: existing.revenue + Number(item._sum.subtotal || 0),
        });
      }
    });

    const topCategories = Array.from(categoryMap.entries())
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);

    // Vendas por dia (últimos 30 dias)
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const dailySales = await prisma.$queryRaw`
      SELECT DATE("createdAt") as date, SUM(total) as revenue, COUNT(*) as orders
      FROM "Order"
      WHERE "createdAt" >= ${thirtyDaysAgo}
        AND status NOT IN ('CANCELLED')
        AND "paymentStatus" = 'PAID'
      GROUP BY DATE("createdAt")
      ORDER BY date ASC
    `;

    // Comparação com período anterior
    let comparison = null;
    if (dateFilter.createdAt?.gte) {
      const periodLength = now.getTime() - dateFilter.createdAt.gte.getTime();
      const previousStart = new Date(
        dateFilter.createdAt.gte.getTime() - periodLength,
      );
      const previousEnd = dateFilter.createdAt.gte;

      const previousSales = await prisma.order.aggregate({
        where: {
          createdAt: {
            gte: previousStart,
            lt: previousEnd,
          },
          status: { notIn: ["cancelled"] },
          paymentStatus: "paid",
        },
        _sum: { total: true },
        _count: true,
      });

      const currentTotal = Number(salesTotal._sum.total || 0);
      const previousTotal = Number(previousSales._sum.total || 0);
      const percentageChange =
        previousTotal > 0
          ? ((currentTotal - previousTotal) / previousTotal) * 100
          : 0;

      comparison = {
        previousTotal,
        previousCount: previousSales._count,
        percentageChange: Math.round(percentageChange * 100) / 100,
      };
    }

    return NextResponse.json({
      success: true,
      data: {
        summary: {
          totalRevenue: Number(salesTotal._sum.total || 0),
          totalOrders: salesTotal._count,
          averageOrderValue: Number(salesTotal._avg.total || 0),
        },
        comparison,
        byStatus: salesByStatus,
        topProducts: topProductsWithDetails,
        topCategories,
        dailySales,
      },
    });
  } catch (error) {
    console.error("Error generating sales report:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao gerar relatório de vendas" },
      { status: 500 },
    );
  }
}
