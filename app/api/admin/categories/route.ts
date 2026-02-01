import { prisma } from "@/lib/prisma";
import { ProductCategory } from "@prisma/client";
import { NextResponse } from "next/server";

// Categorias baseadas no enum ProductCategory do schema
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

// GET /api/admin/categories - Listar categorias (admin)
export async function GET() {
  try {
    // Contar produtos por categoria
    const productCounts = await prisma.product.groupBy({
      by: ["category"],
      _count: { id: true },
    });

    const categories = Object.entries(categoryMeta).map(([id, meta]) => ({
      id,
      ...meta,
      isActive: true,
      _count: {
        products:
          productCounts.find((pc) => pc.category === id)?._count.id || 0,
      },
    }));

    return NextResponse.json({
      success: true,
      data: categories,
    });
  } catch (error) {
    console.error("Error fetching categories:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar categorias" },
      { status: 500 },
    );
  }
}

// POST /api/admin/categories - Criar categoria (não aplicável para enums)
export async function POST() {
  return NextResponse.json(
    {
      success: false,
      error:
        "Categorias são definidas como enum no sistema. Contacte o administrador para adicionar novas categorias.",
    },
    { status: 400 },
  );
}
