import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET /api/admin/coupons/[id] - Obter cupão
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const coupon = await prisma.coupon.findUnique({
      where: { id },
    });

    if (!coupon) {
      return NextResponse.json(
        { success: false, error: "Cupão não encontrado" },
        { status: 404 },
      );
    }

    // Buscar utilizações recentes
    const recentUsage = await prisma.order.findMany({
      where: { couponId: coupon.id },
      select: {
        id: true,
        orderNumber: true,
        total: true,
        discount: true,
        createdAt: true,
        user: {
          select: { fullName: true, email: true },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 10,
    });

    return NextResponse.json({
      success: true,
      data: {
        ...coupon,
        recentUsage,
      },
    });
  } catch (error) {
    console.error("Error fetching coupon:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar cupão" },
      { status: 500 },
    );
  }
}

// PUT /api/admin/coupons/[id] - Atualizar cupão
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const existing = await prisma.coupon.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Cupão não encontrado" },
        { status: 404 },
      );
    }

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
    if (code && code.toUpperCase() !== existing.code) {
      const codeExists = await prisma.coupon.findFirst({
        where: { code: code.toUpperCase(), NOT: { id } },
      });

      if (codeExists) {
        return NextResponse.json(
          { success: false, error: "Já existe um cupão com este código" },
          { status: 409 },
        );
      }
    }

    const coupon = await prisma.coupon.update({
      where: { id },
      data: {
        ...(name !== undefined && { name }),
        ...(code !== undefined && { code: code.toUpperCase() }),
        ...(description !== undefined && { description }),
        ...(discountType !== undefined && { discountType }),
        ...(discountValue !== undefined && { discountValue }),
        ...(minPurchaseAmount !== undefined && { minPurchaseAmount }),
        ...(maxUses !== undefined && { maxUses }),
        ...(validFrom !== undefined && { validFrom: new Date(validFrom) }),
        ...(validUntil !== undefined && { validUntil: new Date(validUntil) }),
        ...(isActive !== undefined && { isActive }),
        ...(applicableCategories !== undefined && { applicableCategories }),
        ...(applicableUserTypes !== undefined && { applicableUserTypes }),
      },
    });

    return NextResponse.json({
      success: true,
      data: coupon,
    });
  } catch (error) {
    console.error("Error updating coupon:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao atualizar cupão" },
      { status: 500 },
    );
  }
}

// DELETE /api/admin/coupons/[id] - Eliminar cupão
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const coupon = await prisma.coupon.findUnique({
      where: { id },
    });

    if (!coupon) {
      return NextResponse.json(
        { success: false, error: "Cupão não encontrado" },
        { status: 404 },
      );
    }

    // Verificar se foi utilizado
    if (coupon.currentUses > 0) {
      // Desativar em vez de eliminar
      await prisma.coupon.update({
        where: { id },
        data: { isActive: false },
      });

      return NextResponse.json({
        success: true,
        message: "Cupão desativado (já foi utilizado)",
        deactivated: true,
      });
    }

    await prisma.coupon.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "Cupão eliminado com sucesso",
    });
  } catch (error) {
    console.error("Error deleting coupon:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao eliminar cupão" },
      { status: 500 },
    );
  }
}
