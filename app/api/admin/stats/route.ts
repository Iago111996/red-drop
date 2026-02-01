import { prisma } from "@/lib/prisma";
import { Decimal } from "@prisma/client/runtime/library";
import { NextResponse } from "next/server";

// GET /api/admin/stats - Estatísticas do dashboard admin
export async function GET() {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);

    const monthAgo = new Date(today);
    monthAgo.setMonth(monthAgo.getMonth() - 1);

    // Helper para somar totais (Decimal)
    const sumTotal = (orders: { total: Decimal }[]) =>
      orders.reduce((sum, order) => sum + Number(order.total), 0);

    // Pedidos de hoje
    const todayOrders = await prisma.order.findMany({
      where: {
        createdAt: { gte: today },
        paymentStatus: "paid",
      },
      select: { total: true },
    });

    const todaySales = sumTotal(todayOrders);

    // Pedidos da semana
    const weekOrders = await prisma.order.findMany({
      where: {
        createdAt: { gte: weekAgo },
        paymentStatus: "paid",
      },
      select: { total: true },
    });

    const weekSales = sumTotal(weekOrders);

    // Pedidos do mês
    const monthOrders = await prisma.order.findMany({
      where: {
        createdAt: { gte: monthAgo },
        paymentStatus: "paid",
      },
      select: { total: true },
    });

    const monthSales = sumTotal(monthOrders);

    // Contagens
    const LOW_STOCK_THRESHOLD = 10;

    const [totalProducts, totalCustomers, pendingOrders, lowStockProducts] =
      await Promise.all([
        prisma.product.count({ where: { isActive: true } }),
        // User usa userType (B2C/B2B), não "role"
        prisma.user.count({ where: { userType: { in: ["B2C", "B2B"] } } }),
        prisma.order.count({ where: { status: "pending" } }),
        // Product usa stockQuantity, não stock/lowStockThreshold
        prisma.product.count({
          where: {
            isActive: true,
            stockQuantity: { lte: LOW_STOCK_THRESHOLD },
          },
        }),
      ]);

    // Pedidos por estado
    const ordersByStatus = await prisma.order.groupBy({
      by: ["status"],
      _count: { status: true },
    });

    // Top produtos do mês - OrderItem usa subtotal, não total
    const topProducts = await prisma.orderItem.groupBy({
      by: ["productId"],
      where: {
        order: {
          createdAt: { gte: monthAgo },
          paymentStatus: "paid",
        },
      },
      _sum: { quantity: true, subtotal: true },
      orderBy: { _sum: { subtotal: "desc" } },
      take: 5,
    });

    const topProductIds = topProducts.map((p) => p.productId);
    // Product usa nameEs, não name; imageUrls não images
    const productDetails = await prisma.product.findMany({
      where: { id: { in: topProductIds } },
      select: { id: true, nameEs: true, slug: true, imageUrls: true },
    });

    const topProductsWithDetails = topProducts.map((p) => {
      const product = productDetails.find((pd) => pd.id === p.productId);
      return {
        productId: p.productId,
        totalQuantity: p._sum.quantity,
        totalRevenue: p._sum.subtotal ? Number(p._sum.subtotal) : 0,
        product: product
          ? {
              id: product.id,
              name: product.nameEs,
              slug: product.slug,
              image: product.imageUrls[0] || null,
            }
          : null,
      };
    });

    // Novos clientes do mês - usa userType, não role
    const newCustomersThisMonth = await prisma.user.count({
      where: {
        userType: { in: ["B2C", "B2B"] },
        createdAt: { gte: monthAgo },
      },
    });

    // Produtos sem stock (stockQuantity <= 0)
    const outOfStockProducts = await prisma.product.count({
      where: {
        isActive: true,
        stockQuantity: { lte: 0 },
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        sales: {
          today: todaySales,
          week: weekSales,
          month: monthSales,
        },
        orders: {
          today: todayOrders.length,
          week: weekOrders.length,
          month: monthOrders.length,
          byStatus: ordersByStatus,
        },
        counts: {
          products: totalProducts,
          customers: totalCustomers,
          pendingOrders,
          lowStockProducts,
          outOfStockProducts,
          newCustomersThisMonth,
        },
        topProducts: topProductsWithDetails,
      },
    });
  } catch (error) {
    console.error("Error fetching admin stats:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar estatísticas" },
      { status: 500 },
    );
  }
}
