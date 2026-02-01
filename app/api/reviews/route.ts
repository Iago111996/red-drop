import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// POST /api/reviews - Criar avaliação
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, productId, orderId, rating, title, comment, images } = body;

    // Validar campos obrigatórios (orderId é obrigatório no schema)
    if (!userId || !productId || !orderId || !rating) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Campos obrigatórios em falta (userId, productId, orderId, rating)",
        },
        { status: 400 },
      );
    }

    // Verificar se já existe avaliação do utilizador para este produto/pedido
    const existingReview = await prisma.review.findUnique({
      where: {
        userId_productId_orderId: {
          userId,
          productId,
          orderId,
        },
      },
    });

    if (existingReview) {
      return NextResponse.json(
        { success: false, error: "Já avaliou este produto neste pedido" },
        { status: 400 },
      );
    }

    // Verificar se utilizador comprou e recebeu o produto
    const order = await prisma.order.findFirst({
      where: {
        id: orderId,
        userId,
        status: "delivered",
        items: {
          some: { productId },
        },
      },
    });

    if (!order) {
      return NextResponse.json(
        {
          success: false,
          error: "Precisa comprar e receber o produto para avaliar",
        },
        { status: 400 },
      );
    }

    const review = await prisma.review.create({
      data: {
        userId,
        productId,
        orderId,
        rating,
        title,
        comment,
        images: images || [],
        isApproved: false, // Requer aprovação manual
      },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
          },
        },
        product: {
          select: {
            id: true,
            nameEs: true,
            nameGl: true,
            nameEn: true,
            slug: true,
          },
        },
      },
    });

    // Adicionar pontos de fidelidade por avaliação
    const loyaltyPoints = await prisma.loyaltyPoints.findUnique({
      where: { userId },
    });

    if (loyaltyPoints) {
      await prisma.loyaltyPoints.update({
        where: { userId },
        data: {
          pointsBalance: { increment: 50 },
          totalEarned: { increment: 50 },
        },
      });

      // Registar transação de pontos
      await prisma.loyaltyTransaction.create({
        data: {
          userId,
          pointsChange: 50,
          transactionType: "earned",
          description: "Pontos por avaliação de produto",
        },
      });
    }

    return NextResponse.json(
      {
        success: true,
        data: review,
        message: "Avaliação submetida! Será publicada após aprovação.",
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error creating review:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao criar avaliação" },
      { status: 500 },
    );
  }
}

// GET /api/reviews - Listar avaliações
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("productId");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");

    const skip = (page - 1) * limit;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: any = {
      isApproved: true,
    };

    if (productId) {
      where.productId = productId;
    }

    const [reviews, total] = await Promise.all([
      prisma.review.findMany({
        where,
        include: {
          user: {
            select: {
              id: true,
              fullName: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.review.count({ where }),
    ]);

    // Calcular estatísticas
    const stats = await prisma.review.aggregate({
      where,
      _avg: { rating: true },
      _count: { rating: true },
    });

    const ratingDistribution = await prisma.review.groupBy({
      by: ["rating"],
      where,
      _count: { rating: true },
    });

    return NextResponse.json({
      success: true,
      data: reviews,
      stats: {
        avgRating: stats._avg.rating || 0,
        totalReviews: stats._count.rating,
        distribution: ratingDistribution,
      },
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar avaliações" },
      { status: 500 },
    );
  }
}
