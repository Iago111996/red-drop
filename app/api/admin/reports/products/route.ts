import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET /api/admin/reports/products - Relatório de produtos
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

    // Total de produtos
    const totalProducts = await prisma.product.count();
    const activeProducts = await prisma.product.count({
      where: { isActive: true },
    });
    const outOfStock = await prisma.product.count({
      where: { stockQuantity: { lte: 0 } },
    });
    const lowStock = await prisma.product.count({
      where: {
        stockQuantity: { gt: 0, lte: 10 },
        isActive: true,
      },
    });

    // Produtos mais vendidos (usando subtotal em vez de total)
    const topSelling = await prisma.orderItem.groupBy({
      by: ["productId"],
      where: {
        order: {
          createdAt: { gte: dateFilter },
          status: { notIn: ["cancelled"] },
        },
      },
      _sum: {
        quantity: true,
        subtotal: true,
      },
      orderBy: {
        _sum: { quantity: "desc" },
      },
      take: 10,
    });

    const topSellingIds = topSelling.map((p) => p.productId);
    const topSellingProducts = await prisma.product.findMany({
      where: { id: { in: topSellingIds } },
      select: {
        id: true,
        nameEs: true,
        nameGl: true,
        nameEn: true,
        imageUrls: true,
        priceB2C: true,
        priceB2B: true,
        category: true,
      },
    });

    const topSellingWithDetails = topSelling.map((item) => {
      const product = topSellingProducts.find((p) => p.id === item.productId);
      return {
        ...item,
        product: product
          ? {
              id: product.id,
              name: product.nameEs,
              images: product.imageUrls,
              price: Number(product.priceB2C),
              category: product.category,
            }
          : null,
      };
    });

    // Produtos com melhor avaliação
    const topRated = await prisma.product.findMany({
      where: {
        isActive: true,
      },
      select: {
        id: true,
        nameEs: true,
        nameGl: true,
        nameEn: true,
        imageUrls: true,
        category: true,
        reviews: {
          select: {
            rating: true,
          },
        },
      },
      take: 20,
    });

    // Calcular média de rating e filtrar produtos com reviews
    const topRatedWithRating = topRated
      .map((product) => {
        const reviewCount = product.reviews.length;
        const avgRating =
          reviewCount > 0
            ? product.reviews.reduce((sum, r) => sum + r.rating, 0) /
              reviewCount
            : 0;
        return {
          id: product.id,
          name: product.nameEs,
          images: product.imageUrls,
          rating: Math.round(avgRating * 10) / 10,
          reviewCount,
          category: product.category,
        };
      })
      .filter((p) => p.reviewCount > 0)
      .sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
      .slice(0, 10);

    // Produtos mais favoritados
    const topFavorited = await prisma.favorite.groupBy({
      by: ["productId"],
      _count: true,
      orderBy: {
        _count: { productId: "desc" },
      },
      take: 10,
    });

    const topFavoritedIds = topFavorited.map((f) => f.productId);
    const topFavoritedProducts = await prisma.product.findMany({
      where: { id: { in: topFavoritedIds } },
      select: {
        id: true,
        nameEs: true,
        imageUrls: true,
        priceB2C: true,
      },
    });

    const topFavoritedWithDetails = topFavorited.map((item) => {
      const product = topFavoritedProducts.find((p) => p.id === item.productId);
      return {
        productId: item.productId,
        favoriteCount: item._count,
        product: product
          ? {
              id: product.id,
              name: product.nameEs,
              images: product.imageUrls,
              price: Number(product.priceB2C),
            }
          : null,
      };
    });

    // Vendas por categoria (category é enum no Product)
    const salesByCategoryRaw = await prisma.orderItem.groupBy({
      by: ["productId"],
      where: {
        order: {
          createdAt: { gte: dateFilter },
          status: { notIn: ["cancelled"] },
        },
      },
      _sum: {
        quantity: true,
        subtotal: true,
      },
    });

    const categoryProductIds = salesByCategoryRaw.map((p) => p.productId);
    const categoryProducts = await prisma.product.findMany({
      where: { id: { in: categoryProductIds } },
      select: { id: true, category: true },
    });

    const categoryMap = new Map<
      string,
      { totalQuantity: number; totalRevenue: number }
    >();
    salesByCategoryRaw.forEach((item) => {
      const product = categoryProducts.find((p) => p.id === item.productId);
      if (product) {
        const category = product.category;
        const existing = categoryMap.get(category) || {
          totalQuantity: 0,
          totalRevenue: 0,
        };
        categoryMap.set(category, {
          totalQuantity: existing.totalQuantity + (item._sum.quantity || 0),
          totalRevenue: existing.totalRevenue + Number(item._sum.subtotal || 0),
        });
      }
    });

    const salesByCategory = Array.from(categoryMap.entries())
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.totalRevenue - a.totalRevenue);

    // Produtos sem vendas no período
    const productsWithSales = await prisma.orderItem.findMany({
      where: {
        order: {
          createdAt: { gte: dateFilter },
        },
      },
      select: { productId: true },
      distinct: ["productId"],
    });

    const productIdsWithSales = productsWithSales.map((p) => p.productId);
    const productsWithoutSales = await prisma.product.count({
      where: {
        id: { notIn: productIdsWithSales },
        isActive: true,
      },
    });

    // Valor total de inventário
    const inventoryValue = await prisma.product.aggregate({
      where: { isActive: true },
      _sum: {
        stockQuantity: true,
      },
    });

    // Calcular valor do inventário usando priceB2C
    const inventoryTotalValue = await prisma.$queryRaw<{ total: number }[]>`
      SELECT SUM("stockQuantity" * "priceB2C")::float as total
      FROM "Product"
      WHERE "isActive" = true
    `;

    return NextResponse.json({
      success: true,
      data: {
        summary: {
          totalProducts,
          activeProducts,
          outOfStock,
          lowStock,
          productsWithoutSales,
          totalStock: inventoryValue._sum.stockQuantity || 0,
          inventoryValue: inventoryTotalValue[0]?.total || 0,
        },
        topSelling: topSellingWithDetails,
        topRated: topRatedWithRating,
        topFavorited: topFavoritedWithDetails,
        salesByCategory,
      },
    });
  } catch (error) {
    console.error("Error generating product report:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao gerar relatório de produtos" },
      { status: 500 },
    );
  }
}
