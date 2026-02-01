import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET /api/subscriptions/[id] - Obter subscrição por ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const subscription = await prisma.subscription.findUnique({
      where: { id },
      include: {
        items: {
          include: {
            product: true,
          },
        },
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            phone: true,
          },
        },
      },
    });

    if (!subscription) {
      return NextResponse.json(
        { success: false, error: "Subscrição não encontrada" },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      data: subscription,
    });
  } catch (error) {
    console.error("Error fetching subscription:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar subscrição" },
      { status: 500 },
    );
  }
}

// PATCH /api/subscriptions/[id] - Atualizar subscrição
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const subscription = await prisma.subscription.findUnique({
      where: { id },
    });

    if (!subscription) {
      return NextResponse.json(
        { success: false, error: "Subscrição não encontrada" },
        { status: 404 },
      );
    }

    const {
      status,
      frequency,
      addressId,
      deliveryDay,
      deliveryTimeSlot,
      nextDeliveryDate,
      items,
    } = body;

    // Atualizar subscrição
    await prisma.subscription.update({
      where: { id },
      data: {
        ...(status && { status }),
        ...(frequency && { frequency }),
        ...(addressId && { addressId }),
        ...(deliveryDay && { deliveryDay }),
        ...(deliveryTimeSlot && { deliveryTimeSlot }),
        ...(nextDeliveryDate && {
          nextDeliveryDate: new Date(nextDeliveryDate),
        }),
        ...(status === "paused" && { pausedAt: new Date() }),
        ...(status === "active" &&
          subscription.status === "paused" && { pausedAt: null }),
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
          },
        },
      },
    });

    // Atualizar items se fornecidos
    if (items && Array.isArray(items)) {
      // Remover items existentes
      await prisma.subscriptionItem.deleteMany({
        where: { subscriptionId: id },
      });

      // Criar novos items
      await prisma.subscriptionItem.createMany({
        data: items.map((item: { productId: string; quantity: number }) => ({
          subscriptionId: id,
          productId: item.productId,
          quantity: item.quantity || 1,
        })),
      });
    }

    // Buscar subscrição atualizada com items
    const finalSubscription = await prisma.subscription.findUnique({
      where: { id },
      include: {
        items: {
          include: {
            product: true,
          },
        },
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: finalSubscription,
    });
  } catch (error) {
    console.error("Error updating subscription:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao atualizar subscrição" },
      { status: 500 },
    );
  }
}

// DELETE /api/subscriptions/[id] - Cancelar subscrição
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const subscription = await prisma.subscription.findUnique({
      where: { id },
    });

    if (!subscription) {
      return NextResponse.json(
        { success: false, error: "Subscrição não encontrada" },
        { status: 404 },
      );
    }

    // Soft delete - apenas mudar status para cancelled
    await prisma.subscription.update({
      where: { id },
      data: {
        status: "cancelled",
        endDate: new Date(),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Subscrição cancelada com sucesso",
    });
  } catch (error) {
    console.error("Error cancelling subscription:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao cancelar subscrição" },
      { status: 500 },
    );
  }
}
