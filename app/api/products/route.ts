import { prisma } from "@/lib/prisma";
import { ProductCategory, ProductUnit } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

// GET /api/products - Listar produtos
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const sort = searchParams.get("sort") || "createdAt";
    const order = searchParams.get("order") || "desc";
    const featured = searchParams.get("featured");

    const skip = (page - 1) * limit;

    // Construir filtros
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: any = {
      isActive: true,
    };

    // category é um enum, filtrar pelo valor diretamente
    if (
      category &&
      Object.values(ProductCategory).includes(category as ProductCategory)
    ) {
      where.category = category as ProductCategory;
    }

    if (search) {
      where.OR = [
        { nameEs: { contains: search, mode: "insensitive" } },
        { nameGl: { contains: search, mode: "insensitive" } },
        { nameEn: { contains: search, mode: "insensitive" } },
        { descriptionEs: { contains: search, mode: "insensitive" } },
        { descriptionGl: { contains: search, mode: "insensitive" } },
        { descriptionEn: { contains: search, mode: "insensitive" } },
        { sku: { contains: search, mode: "insensitive" } },
      ];
    }

    if (featured === "true") {
      where.isFeatured = true;
    }

    // Buscar produtos
    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        select: {
          id: true,
          sku: true,
          slug: true,
          nameEs: true,
          nameGl: true,
          nameEn: true,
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
        },
        orderBy: {
          [sort]: order,
        },
        skip,
        take: limit,
      }),
      prisma.product.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: products,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar produtos" },
      { status: 500 },
    );
  }
}

// POST /api/products - Criar produto (Admin)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      sku,
      slug,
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

    // Verificar se o slug já existe
    const existingProduct = await prisma.product.findUnique({
      where: { slug },
    });

    if (existingProduct) {
      return NextResponse.json(
        { success: false, error: "Já existe um produto com este slug" },
        { status: 400 },
      );
    }

    // Verificar se o SKU já existe
    const existingSku = await prisma.product.findUnique({
      where: { sku },
    });

    if (existingSku) {
      return NextResponse.json(
        { success: false, error: "Já existe um produto com este SKU" },
        { status: 400 },
      );
    }

    // Criar produto
    const product = await prisma.product.create({
      data: {
        sku,
        slug,
        nameEs,
        nameGl,
        nameEn,
        descriptionEs,
        descriptionGl,
        descriptionEn,
        category: category as ProductCategory,
        priceB2C,
        priceB2B,
        comparePrice,
        unit: unit as ProductUnit,
        weight,
        stockQuantity: stockQuantity || 0,
        isActive: isActive ?? true,
        isFeatured: isFeatured ?? false,
        imageUrls: imageUrls || [],
        nutritionInfo,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: product,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao criar produto" },
      { status: 500 },
    );
  }
}
