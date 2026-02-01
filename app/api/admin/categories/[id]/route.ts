import { prisma } from "@/lib/prisma";
import { ProductCategory } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

// Metadata das categorias baseadas no enum
const categoryMeta: Record<
  ProductCategory,
  { name: string; slug: string; description: string; image: string }
> = {
  fresh: {
    name: "Frescos",
    slug: "frescos",
    description: "Morangos frescos colhidos diariamente",
    image: "🍓",
  },
  frozen: {
    name: "Congelados",
    slug: "congelados",
    description: "Morangos congelados para conservar",
    image: "❄️",
  },
  jam: {
    name: "Compotas",
    slug: "compotas",
    description: "Compotas e geleias artesanais",
    image: "🫙",
  },
  pack: {
    name: "Packs",
    slug: "packs",
    description: "Packs e ofertas especiais",
    image: "📦",
  },
  other: {
    name: "Outros",
    slug: "outros",
    description: "Outros produtos",
    image: "🎁",
  },
};

const validCategories = Object.keys(categoryMeta) as ProductCategory[];

// GET /api/admin/categories/[id] - Obter categoria
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    if (!validCategories.includes(id as ProductCategory)) {
      return NextResponse.json(
        { success: false, error: "Categoria não encontrada" },
        { status: 404 },
      );
    }

    const meta = categoryMeta[id as ProductCategory];

    // Buscar produtos desta categoria
    const products = await prisma.product.findMany({
      where: { category: id as ProductCategory },
      select: {
        id: true,
        nameEs: true,
        priceB2C: true,
        imageUrls: true,
        isActive: true,
      },
      take: 10,
    });

    const count = await prisma.product.count({
      where: { category: id as ProductCategory },
    });

    return NextResponse.json({
      success: true,
      data: {
        id,
        ...meta,
        isActive: true,
        products: products.map((p) => ({
          id: p.id,
          name: p.nameEs,
          price: p.priceB2C,
          images: p.imageUrls,
          isActive: p.isActive,
        })),
        _count: { products: count },
      },
    });
  } catch (error) {
    console.error("Error fetching category:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar categoria" },
      { status: 500 },
    );
  }
}

// PUT /api/admin/categories/[id] - Atualizar categoria (não aplicável para enums)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  if (!validCategories.includes(id as ProductCategory)) {
    return NextResponse.json(
      { success: false, error: "Categoria não encontrada" },
      { status: 404 },
    );
  }

  return NextResponse.json(
    {
      success: false,
      error:
        "Categorias são definidas como enum no sistema e não podem ser modificadas.",
    },
    { status: 400 },
  );
}

// DELETE /api/admin/categories/[id] - Eliminar categoria (não aplicável para enums)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  if (!validCategories.includes(id as ProductCategory)) {
    return NextResponse.json(
      { success: false, error: "Categoria não encontrada" },
      { status: 404 },
    );
  }

  return NextResponse.json(
    {
      success: false,
      error:
        "Categorias são definidas como enum no sistema e não podem ser eliminadas.",
    },
    { status: 400 },
  );
}
