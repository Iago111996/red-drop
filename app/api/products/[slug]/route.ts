import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET /api/products/[slug] - Obter produto por slug
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await params;

    const product = await prisma.product.findUnique({
      where: { slug },
      include: {
        reviews: {
          where: { isApproved: true },
          include: {
            user: {
              select: {
                id: true,
                fullName: true,
              },
            },
          },
          orderBy: { createdAt: "desc" },
          take: 10,
        },
      },
    });

    if (!product) {
      return NextResponse.json(
        { success: false, error: "Produto não encontrado" },
        { status: 404 },
      );
    }

    // Calcular média de avaliações
    const avgRating =
      product.reviews.length > 0
        ? product.reviews.reduce(
            (sum: number, r: { rating: number }) => sum + r.rating,
            0,
          ) / product.reviews.length
        : 0;

    // Buscar produtos relacionados (mesma categoria enum)
    const relatedProducts = await prisma.product.findMany({
      where: {
        category: product.category,
        id: { not: product.id },
        isActive: true,
      },
      select: {
        id: true,
        slug: true,
        nameEs: true,
        nameGl: true,
        nameEn: true,
        priceB2C: true,
        priceB2B: true,
        comparePrice: true,
        imageUrls: true,
      },
      take: 4,
    });

    return NextResponse.json({
      success: true,
      data: {
        ...product,
        avgRating,
        reviewCount: product.reviews.length,
        relatedProducts,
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

// PUT /api/products/[slug] - Atualizar produto (Admin)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await params;
    const body = await request.json();

    const product = await prisma.product.findUnique({
      where: { slug },
    });

    if (!product) {
      return NextResponse.json(
        { success: false, error: "Produto não encontrado" },
        { status: 404 },
      );
    }

    // Se o slug mudou, verificar se já existe
    if (body.slug && body.slug !== slug) {
      const existingProduct = await prisma.product.findUnique({
        where: { slug: body.slug },
      });

      if (existingProduct) {
        return NextResponse.json(
          { success: false, error: "Já existe um produto com este slug" },
          { status: 400 },
        );
      }
    }

    // Extrair apenas os campos válidos do schema
    const {
      sku,
      slug: newSlug,
      nameEs,
      nameGl,
      nameEn,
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

    const updatedProduct = await prisma.product.update({
      where: { slug },
      data: {
        ...(sku !== undefined && { sku }),
        ...(newSlug !== undefined && { slug: newSlug }),
        ...(nameEs !== undefined && { nameEs }),
        ...(nameGl !== undefined && { nameGl }),
        ...(nameEn !== undefined && { nameEn }),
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
      data: updatedProduct,
    });
  } catch (error) {
    console.error("Error updating product:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao atualizar produto" },
      { status: 500 },
    );
  }
}

// DELETE /api/products/[slug] - Eliminar produto (Admin)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await params;

    const product = await prisma.product.findUnique({
      where: { slug },
    });

    if (!product) {
      return NextResponse.json(
        { success: false, error: "Produto não encontrado" },
        { status: 404 },
      );
    }

    // Soft delete - apenas desativar
    await prisma.product.update({
      where: { slug },
      data: {
        isActive: false,
      },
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
