import { prisma } from "@/lib/prisma";
import { ProductCategory, ProductUnit } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

// GET /api/admin/products/[id] - Obter produto por ID com reviews e estatísticas
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        reviews: {
          take: 10,
          orderBy: { createdAt: "desc" },
          include: {
            user: {
              select: {
                id: true,
                fullName: true,
              },
            },
          },
        },
        _count: {
          select: {
            orderItems: true,
            reviews: true,
          },
        },
      },
    });

    if (!product) {
      return NextResponse.json(
        { success: false, error: "Produto não encontrado" },
        { status: 404 },
      );
    }

    // Estatísticas de vendas (usando subtotal em vez de total)
    const salesStats = await prisma.orderItem.aggregate({
      where: { productId: id },
      _sum: {
        quantity: true,
        subtotal: true,
      },
    });

    // Calcular média de rating
    const avgRating = await prisma.review.aggregate({
      where: { productId: id },
      _avg: {
        rating: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        ...product,
        salesStats: {
          totalSold: salesStats._sum.quantity || 0,
          totalRevenue: salesStats._sum.subtotal || 0,
        },
        averageRating: avgRating._avg.rating || 0,
      },
    });
  } catch (error) {
    console.error("Error fetching product:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar produto" },
      { status: 500 },
    );
  }
}

// PUT /api/admin/products/[id] - Atualizar produto
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const existingProduct = await prisma.product.findUnique({
      where: { id },
    });

    if (!existingProduct) {
      return NextResponse.json(
        { success: false, error: "Produto não encontrado" },
        { status: 404 },
      );
    }

    const {
      sku,
      nameEs,
      nameGl,
      nameEn,
      slug,
      descriptionEs,
      descriptionGl,
      descriptionEn,
      category,
      priceB2C,
      priceB2B,
      comparePrice,
      unit,
      weight,
      stockQuantity,
      isActive,
      isFeatured,
      imageUrls,
      nutritionInfo,
    } = body;

    // Verificar slug único (excluindo o próprio produto)
    if (slug && slug !== existingProduct.slug) {
      const existingSlug = await prisma.product.findFirst({
        where: { slug, NOT: { id } },
      });

      if (existingSlug) {
        return NextResponse.json(
          { success: false, error: "Já existe um produto com este slug" },
          { status: 409 },
        );
      }
    }

    // Verificar SKU único
    if (sku && sku !== existingProduct.sku) {
      const existingSku = await prisma.product.findFirst({
        where: { sku, NOT: { id } },
      });

      if (existingSku) {
        return NextResponse.json(
          { success: false, error: "Já existe um produto com este SKU" },
          { status: 409 },
        );
      }
    }

    // Validar categoria
    if (category && !Object.values(ProductCategory).includes(category)) {
      return NextResponse.json(
        { success: false, error: "Categoria inválida" },
        { status: 400 },
      );
    }

    // Validar unit
    if (unit && !Object.values(ProductUnit).includes(unit)) {
      return NextResponse.json(
        { success: false, error: "Unidade inválida" },
        { status: 400 },
      );
    }

    const product = await prisma.product.update({
      where: { id },
      data: {
        ...(sku !== undefined && { sku }),
        ...(nameEs !== undefined && { nameEs }),
        ...(nameGl !== undefined && { nameGl }),
        ...(nameEn !== undefined && { nameEn }),
        ...(slug !== undefined && { slug }),
        ...(descriptionEs !== undefined && { descriptionEs }),
        ...(descriptionGl !== undefined && { descriptionGl }),
        ...(descriptionEn !== undefined && { descriptionEn }),
        ...(category !== undefined && { category }),
        ...(priceB2C !== undefined && { priceB2C }),
        ...(priceB2B !== undefined && { priceB2B }),
        ...(comparePrice !== undefined && { comparePrice }),
        ...(unit !== undefined && { unit }),
        ...(weight !== undefined && { weight }),
        ...(stockQuantity !== undefined && { stockQuantity }),
        ...(isActive !== undefined && { isActive }),
        ...(isFeatured !== undefined && { isFeatured }),
        ...(imageUrls !== undefined && { imageUrls }),
        ...(nutritionInfo !== undefined && { nutritionInfo }),
      },
    });

    return NextResponse.json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.error("Error updating product:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao atualizar produto" },
      { status: 500 },
    );
  }
}

// DELETE /api/admin/products/[id] - Eliminar produto
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        _count: {
          select: { orderItems: true },
        },
      },
    });

    if (!product) {
      return NextResponse.json(
        { success: false, error: "Produto não encontrado" },
        { status: 404 },
      );
    }

    // Se tem pedidos, apenas desativar (não eliminar para manter histórico)
    if (product._count.orderItems > 0) {
      await prisma.product.update({
        where: { id },
        data: { isActive: false },
      });

      return NextResponse.json({
        success: true,
        message: "Produto desativado (tem pedidos associados)",
        deactivated: true,
      });
    }

    // Eliminar avaliações primeiro (se existirem)
    await prisma.review.deleteMany({
      where: { productId: id },
    });

    // Eliminar itens de subscrição (se existirem)
    await prisma.subscriptionItem.deleteMany({
      where: { productId: id },
    });

    // Eliminar produto
    await prisma.product.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "Produto eliminado com sucesso",
    });
  } catch (error) {
    console.error("Error deleting product:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao eliminar produto" },
      { status: 500 },
    );
  }
}
