import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET /api/users/[id]/favorites - Listar favoritos
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const favorites = await prisma.favorite.findMany({
      where: { userId: id },
      include: {
        product: {
          select: {
            id: true,
            nameEs: true,
            nameGl: true,
            nameEn: true,
            slug: true,
            priceB2C: true,
            comparePrice: true,
            imageUrls: true,
            stockQuantity: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      success: true,
      data: favorites.map((f) => ({
        id: f.id,
        productId: f.productId,
        createdAt: f.createdAt,
        product: f.product,
      })),
    });
  } catch (error) {
    console.error("Error fetching favorites:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar favoritos" },
      { status: 500 },
    );
  }
}

// POST /api/users/[id]/favorites - Adicionar favorito
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { productId } = body;

    if (!productId) {
      return NextResponse.json(
        { success: false, error: "ID do produto é obrigatório" },
        { status: 400 },
      );
    }

    // Verificar se já existe
    const existing = await prisma.favorite.findUnique({
      where: {
        userId_productId: {
          userId: id,
          productId,
        },
      },
    });

    if (existing) {
      return NextResponse.json(
        { success: false, error: "Produto já está nos favoritos" },
        { status: 409 },
      );
    }

    const favorite = await prisma.favorite.create({
      data: {
        userId: id,
        productId,
      },
      include: {
        product: {
          select: {
            id: true,
            nameEs: true,
            nameGl: true,
            nameEn: true,
            slug: true,
            priceB2C: true,
            imageUrls: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: favorite,
    });
  } catch (error) {
    console.error("Error adding favorite:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao adicionar favorito" },
      { status: 500 },
    );
  }
}

// DELETE /api/users/[id]/favorites - Remover favorito
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("productId");

    if (!productId) {
      return NextResponse.json(
        { success: false, error: "ID do produto é obrigatório" },
        { status: 400 },
      );
    }

    await prisma.favorite.delete({
      where: {
        userId_productId: {
          userId: id,
          productId,
        },
      },
    });

    return NextResponse.json({
      success: true,
      message: "Favorito removido com sucesso",
    });
  } catch (error) {
    console.error("Error removing favorite:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao remover favorito" },
      { status: 500 },
    );
  }
}
