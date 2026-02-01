import { prisma } from "@/lib/prisma";
import { ProductCategory, ProductUnit } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

// GET /api/admin/products - Listar produtos (admin)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const search = searchParams.get("search");
    const category = searchParams.get("category") as ProductCategory | null;
    const status = searchParams.get("status");
    const sort = searchParams.get("sort") || "createdAt";
    const order = searchParams.get("order") || "desc";

    const skip = (page - 1) * limit;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: any = {};

    // Pesquisa por nome (multilíngue) ou SKU
    if (search) {
      where.OR = [
        { nameEs: { contains: search, mode: "insensitive" } },
        { nameGl: { contains: search, mode: "insensitive" } },
        { nameEn: { contains: search, mode: "insensitive" } },
        { sku: { contains: search, mode: "insensitive" } },
      ];
    }

    // Filtro por categoria (enum)
    if (category && Object.values(ProductCategory).includes(category)) {
      where.category = category;
    }

    // Filtro por status
    if (status) {
      switch (status) {
        case "active":
          where.isActive = true;
          where.stockQuantity = { gt: 0 };
          break;
        case "inactive":
          where.isActive = false;
          break;
        case "out_of_stock":
          where.stockQuantity = { lte: 0 };
          break;
        case "low_stock":
          where.stockQuantity = { gt: 0, lte: 10 };
          break;
        case "featured":
          where.isFeatured = true;
          break;
      }
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const orderBy: any = {};
    orderBy[sort] = order;

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        select: {
          id: true,
          sku: true,
          nameEs: true,
          nameGl: true,
          nameEn: true,
          slug: true,
          descriptionEs: true,
          descriptionGl: true,
          descriptionEn: true,
          category: true,
          priceB2C: true,
          priceB2B: true,
          comparePrice: true,
          unit: true,
          weight: true,
          stockQuantity: true,
          isActive: true,
          isFeatured: true,
          imageUrls: true,
          nutritionInfo: true,
          createdAt: true,
          updatedAt: true,
          _count: {
            select: {
              orderItems: true,
              reviews: true,
            },
          },
        },
        orderBy,
        skip,
        take: limit,
      }),
      prisma.product.count({ where }),
    ]);

    // Retornar os valores do enum de categorias para filtros no frontend
    const categories = Object.values(ProductCategory);

    return NextResponse.json({
      success: true,
      data: products,
      categories,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching admin products:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar produtos" },
      { status: 500 },
    );
  }
}

// POST /api/admin/products - Criar produto (admin)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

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

    // Validar campos obrigatórios
    if (!sku || !nameEs || !slug || !priceB2C) {
      return NextResponse.json(
        {
          success: false,
          error: "Campos obrigatórios em falta: sku, nameEs, slug, priceB2C",
        },
        { status: 400 },
      );
    }

    // Validar categoria (enum)
    if (category && !Object.values(ProductCategory).includes(category)) {
      return NextResponse.json(
        {
          success: false,
          error: `Categoria inválida. Valores permitidos: ${Object.values(ProductCategory).join(", ")}`,
        },
        { status: 400 },
      );
    }

    // Validar unidade (enum)
    if (unit && !Object.values(ProductUnit).includes(unit)) {
      return NextResponse.json(
        {
          success: false,
          error: `Unidade inválida. Valores permitidos: ${Object.values(ProductUnit).join(", ")}`,
        },
        { status: 400 },
      );
    }

    // Verificar slug único
    const existingSlug = await prisma.product.findUnique({
      where: { slug },
    });

    if (existingSlug) {
      return NextResponse.json(
        { success: false, error: "Já existe um produto com este slug" },
        { status: 409 },
      );
    }

    // Verificar SKU único
    const existingSku = await prisma.product.findUnique({
      where: { sku },
    });

    if (existingSku) {
      return NextResponse.json(
        { success: false, error: "Já existe um produto com este SKU" },
        { status: 409 },
      );
    }

    const product = await prisma.product.create({
      data: {
        sku,
        nameEs,
        nameGl: nameGl || nameEs,
        nameEn: nameEn || nameEs,
        slug,
        descriptionEs: descriptionEs || null,
        descriptionGl: descriptionGl || descriptionEs || null,
        descriptionEn: descriptionEn || descriptionEs || null,
        category: category || ProductCategory.other,
        priceB2C,
        priceB2B: priceB2B || priceB2C,
        comparePrice: comparePrice || null,
        unit: unit || ProductUnit.unit,
        weight: weight || null,
        stockQuantity: stockQuantity ?? 0,
        isActive: isActive ?? true,
        isFeatured: isFeatured ?? false,
        imageUrls: imageUrls || [],
        nutritionInfo: nutritionInfo || null,
      },
    });

    return NextResponse.json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao criar produto" },
      { status: 500 },
    );
  }
}

// DELETE /api/admin/products - Eliminar múltiplos produtos
export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json();
    const { ids } = body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json(
        { success: false, error: "IDs dos produtos são obrigatórios" },
        { status: 400 },
      );
    }

    // Verificar se algum produto tem pedidos
    const productsWithOrders = await prisma.orderItem.findMany({
      where: { productId: { in: ids } },
      select: { productId: true },
    });

    const productIdsWithOrders = [
      ...new Set(productsWithOrders.map((p) => p.productId)),
    ];

    if (productIdsWithOrders.length > 0) {
      // Soft delete - desativar em vez de eliminar
      await prisma.product.updateMany({
        where: { id: { in: productIdsWithOrders } },
        data: { isActive: false },
      });

      // Eliminar os que não têm pedidos
      const toDelete = ids.filter(
        (id: string) => !productIdsWithOrders.includes(id),
      );
      if (toDelete.length > 0) {
        await prisma.product.deleteMany({
          where: { id: { in: toDelete } },
        });
      }

      return NextResponse.json({
        success: true,
        message: `${toDelete.length} produtos eliminados, ${productIdsWithOrders.length} desativados (têm pedidos associados)`,
        deleted: toDelete.length,
        deactivated: productIdsWithOrders.length,
      });
    }

    await prisma.product.deleteMany({
      where: { id: { in: ids } },
    });

    return NextResponse.json({
      success: true,
      message: `${ids.length} produtos eliminados com sucesso`,
      deleted: ids.length,
    });
  } catch (error) {
    console.error("Error deleting products:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao eliminar produtos" },
      { status: 500 },
    );
  }
}
