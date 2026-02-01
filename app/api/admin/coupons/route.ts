import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET /api/admin/coupons - Listar cupões
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const active = searchParams.get("active");
    const skip = (page - 1) * limit;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: any = {};

    if (active === "true") {
      const now = new Date();
      where.isActive = true;
      where.validFrom = { lte: now };
      where.validUntil = { gte: now };
    } else if (active === "false") {
      where.isActive = false;
    }

    const [coupons, total] = await Promise.all([
      prisma.coupon.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.coupon.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: coupons,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching coupons:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar cupões" },
      { status: 500 },
    );
  }
}

// POST /api/admin/coupons - Criar cupão
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      code,
      description,
      discountType,
      discountValue,
      minPurchaseAmount,
      maxUses,
      validFrom,
      validUntil,
      isActive,
      applicableCategories,
      applicableUserTypes,
    } = body;

    // Verificar código único
    const existing = await prisma.coupon.findUnique({
      where: { code: code.toUpperCase() },
    });

    if (existing) {
      return NextResponse.json(
        { success: false, error: "Já existe um cupão com este código" },
        { status: 409 },
      );
    }

    const coupon = await prisma.coupon.create({
      data: {
        name,
        code: code.toUpperCase(),
        description,
        discountType,
        discountValue,
        minPurchaseAmount,
        maxUses,
        currentUses: 0,
        validFrom: new Date(validFrom),
        validUntil: new Date(validUntil),
        isActive: isActive ?? true,
        applicableCategories: applicableCategories ?? [],
        applicableUserTypes: applicableUserTypes ?? [],
      },
    });

    return NextResponse.json({
      success: true,
      data: coupon,
    });
  } catch (error) {
    console.error("Error creating coupon:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao criar cupão" },
      { status: 500 },
    );
  }
}
