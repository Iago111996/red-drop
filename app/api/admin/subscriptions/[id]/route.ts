import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// PATCH /api/admin/subscriptions/[id] - Atualizar subscrição
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { status, nextDeliveryDate, frequency, deliveryDay, deliveryZone } =
      body;

    const subscription = await prisma.subscription.findUnique({
      where: { id },
    });

    if (!subscription) {
      return NextResponse.json(
        { success: false, error: "Subscrição não encontrada" },
        { status: 404 },
      );
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const updateData: any = {};

    if (status) {
      updateData.status = status;
    }

    if (nextDeliveryDate) {
      updateData.nextDeliveryDate = new Date(nextDeliveryDate);
    }

    if (frequency) {
      updateData.frequency = frequency;
    }

    if (deliveryDay !== undefined) {
      updateData.deliveryDay = deliveryDay;
    }

    if (deliveryZone) {
      updateData.deliveryZone = deliveryZone;
    }

    const updated = await prisma.subscription.update({
      where: { id },
      data: updateData,
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
          },
        },
        items: {
          include: {
            product: {
              select: {
                id: true,
                nameEs: true,
                priceB2C: true,
              },
            },
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    console.error("Error updating subscription:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao atualizar subscrição" },
      { status: 500 },
    );
  }
}

// GET /api/admin/subscriptions/[id] - Detalhes da subscrição
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const subscription = await prisma.subscription.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            phone: true,
          },
        },
        items: {
          include: {
            product: true,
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

    // Buscar pedidos relacionados (baseado nos produtos da subscrição)
    const productIds = subscription.items.map((item) => item.productId);

    const relatedOrders = await prisma.order.findMany({
      where: {
        userId: subscription.userId,
        items: {
          some: {
            productId: { in: productIds },
          },
        },
      },
      select: {
        id: true,
        orderNumber: true,
        total: true,
        status: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
      take: 10,
    });

    return NextResponse.json({
      success: true,
      data: {
        ...subscription,
        relatedOrders,
      },
    });
  } catch (error) {
    console.error("Error fetching subscription:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar subscrição" },
      { status: 500 },
    );
  }
}
