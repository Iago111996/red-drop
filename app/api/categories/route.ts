import { prisma } from "@/lib/prisma";
import { ProductCategory } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

// GET /api/categories - Listar categorias (enum-based)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const withProducts = searchParams.get("withProducts") === "true";
    const locale = searchParams.get("locale") || "es";

    // ProductCategory é um enum, não uma tabela
    const categoryValues = Object.values(ProductCategory);

    // Construir dados das categorias com contagem de produtos
    const categoriesData = await Promise.all(
      categoryValues.map(async (category) => {
        const productCount = await prisma.product.count({
          where: { category, isActive: true },
        });

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let products: any[] = [];
        if (withProducts) {
          products = await prisma.product.findMany({
            where: { category, isActive: true },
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
              isFeatured: true,
            },
            take: 8,
          });
        }

        // Mapear nomes para cada idioma
        const categoryNames: Record<ProductCategory, Record<string, string>> = {
          fresh: { es: "Frescos", gl: "Frescos", en: "Fresh" },
          frozen: { es: "Congelados", gl: "Conxelados", en: "Frozen" },
          jam: { es: "Mermeladas", gl: "Marmeladas", en: "Jams" },
          pack: { es: "Packs", gl: "Packs", en: "Packs" },
          other: { es: "Otros", gl: "Outros", en: "Other" },
        };

        return {
          id: category,
          slug: category,
          name: categoryNames[category][locale] || categoryNames[category].es,
          productCount,
          ...(withProducts && { products }),
        };
      }),
    );

    return NextResponse.json({
      success: true,
      data: categoriesData,
    });
  } catch (error) {
    console.error("Error fetching categories:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar categorias" },
      { status: 500 },
    );
  }
}
