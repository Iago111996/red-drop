import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// POST /api/coupons/validate - Validar cupão
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { code, subtotal, userId } = body;

    if (!code) {
      return NextResponse.json(
        { success: false, error: "Código do cupão obrigatório" },
        { status: 400 },
      );
    }

    const coupon = await prisma.coupon.findUnique({
      where: { code: code.toUpperCase() },
    });

    if (!coupon) {
      return NextResponse.json(
        { success: false, error: "Cupão não encontrado" },
        { status: 404 },
      );
    }

    // Verificar se está ativo
    if (!coupon.isActive) {
      return NextResponse.json(
        { success: false, error: "Este cupão não está ativo" },
        { status: 400 },
      );
    }

    const now = new Date();

    // Verificar data de início (validFrom)
    if (now < coupon.validFrom) {
      return NextResponse.json(
        { success: false, error: "Este cupão ainda não está ativo" },
        { status: 400 },
      );
    }

    // Verificar data de validade (validUntil)
    if (now > coupon.validUntil) {
      return NextResponse.json(
        { success: false, error: "Este cupão expirou" },
        { status: 400 },
      );
    }

    // Verificar limite de uso (maxUses e currentUses)
    if (coupon.maxUses && coupon.currentUses >= coupon.maxUses) {
      return NextResponse.json(
        { success: false, error: "Este cupão atingiu o limite de utilizações" },
        { status: 400 },
      );
    }

    // Verificar valor mínimo (minPurchaseAmount)
    const minPurchase = Number(coupon.minPurchaseAmount);
    if (minPurchase > 0 && subtotal < minPurchase) {
      return NextResponse.json(
        {
          success: false,
          error: `Valor mínimo de €${minPurchase.toFixed(2)} necessário`,
        },
        { status: 400 },
      );
    }

    // Verificar uso por utilizador se userId fornecido
    if (userId && coupon.maxUsesPerUser) {
      const userUsageCount = await prisma.order.count({
        where: {
          userId,
          couponId: coupon.id,
        },
      });

      if (userUsageCount >= coupon.maxUsesPerUser) {
        return NextResponse.json(
          {
            success: false,
            error: "Já utilizou este cupão o número máximo de vezes",
          },
          { status: 400 },
        );
      }
    }

    // Calcular desconto
    const discountValue = Number(coupon.discountValue);
    let discount = 0;

    if (coupon.discountType === "percentage") {
      discount = subtotal * (discountValue / 100);
    } else if (coupon.discountType === "fixed") {
      discount = discountValue;
    } else if (coupon.discountType === "free_shipping") {
      // O desconto de envio será aplicado no checkout
      discount = 0;
    }

    return NextResponse.json({
      success: true,
      data: {
        id: coupon.id,
        code: coupon.code,
        name: coupon.name,
        discountType: coupon.discountType,
        discountValue: discountValue,
        discount,
        description: coupon.description,
        applicableCategories: coupon.applicableCategories,
      },
    });
  } catch (error) {
    console.error("Error validating coupon:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao validar cupão" },
      { status: 500 },
    );
  }
}
