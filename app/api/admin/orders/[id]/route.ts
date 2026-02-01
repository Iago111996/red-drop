import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET /api/admin/orders/[id] - Obter pedido por ID com detalhes
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            phone: true,
            userType: true,
          },
        },
        items: {
          include: {
            product: {
              select: {
                id: true,
                nameEs: true,
                priceB2C: true,
                imageUrls: true,
                stockQuantity: true,
              },
            },
          },
        },
        shippingAddress: true,
        coupon: true,
      },
    });

    if (!order) {
      return NextResponse.json(
        { success: false, error: "Pedido não encontrado" },
        { status: 404 },
      );
    }

    // Formatar resposta
    const formattedOrder = {
      ...order,
      items: order.items.map((item) => ({
        id: item.id,
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        subtotal: item.subtotal,
        product: item.product
          ? {
              id: item.product.id,
              name: item.product.nameEs,
              price: item.product.priceB2C,
              images: item.product.imageUrls,
              stockQuantity: item.product.stockQuantity,
            }
          : null,
      })),
      customer: order.user
        ? {
            id: order.user.id,
            name: order.user.fullName,
            email: order.user.email,
            phone: order.user.phone,
            userType: order.user.userType,
          }
        : {
            email: order.guestEmail,
            phone: order.guestPhone,
          },
    };

    return NextResponse.json({
      success: true,
      data: formattedOrder,
    });
  } catch (error) {
    console.error("Error fetching order:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar pedido" },
      { status: 500 },
    );
  }
}

// PATCH /api/admin/orders/[id] - Atualizar status do pedido
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const {
      status,
      paymentStatus,
      notes,
      deliveryDate,
      deliveryTimeSlot,
      deliveryZone,
    } = body;

    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        items: true,
      },
    });

    if (!order) {
      return NextResponse.json(
        { success: false, error: "Pedido não encontrado" },
        { status: 404 },
      );
    }

    // Validar transição de status
    const validTransitions: Record<string, string[]> = {
      pending: ["processing", "cancelled"],
      processing: ["shipped", "cancelled"],
      shipped: ["delivered", "cancelled"],
      delivered: [],
      cancelled: [],
    };

    if (status && !validTransitions[order.status]?.includes(status)) {
      return NextResponse.json(
        {
          success: false,
          error: `Não é possível mudar de ${order.status} para ${status}`,
        },
        { status: 400 },
      );
    }

    const updateData: Record<string, unknown> = {
      updatedAt: new Date(),
    };

    if (status) {
      updateData.status = status;

      // Restaurar stock se cancelado
      if (status === "cancelled") {
        for (const item of order.items) {
          await prisma.product.update({
            where: { id: item.productId },
            data: {
              stockQuantity: { increment: item.quantity },
            },
          });
        }
      }
    }

    if (paymentStatus !== undefined) {
      updateData.paymentStatus = paymentStatus;
    }

    if (notes !== undefined) {
      updateData.notes = notes;
    }

    if (deliveryDate !== undefined) {
      updateData.deliveryDate = deliveryDate ? new Date(deliveryDate) : null;
    }

    if (deliveryTimeSlot !== undefined) {
      updateData.deliveryTimeSlot = deliveryTimeSlot;
    }

    if (deliveryZone !== undefined) {
      updateData.deliveryZone = deliveryZone;
    }

    const updatedOrder = await prisma.order.update({
      where: { id },
      data: updateData,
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
            product: {
              select: {
                id: true,
                nameEs: true,
                imageUrls: true,
              },
            },
          },
        },
        shippingAddress: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: updatedOrder,
    });
  } catch (error) {
    console.error("Error updating order:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao atualizar pedido" },
      { status: 500 },
    );
  }
}

// DELETE /api/admin/orders/[id] - Cancelar pedido
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        items: true,
      },
    });

    if (!order) {
      return NextResponse.json(
        { success: false, error: "Pedido não encontrado" },
        { status: 404 },
      );
    }

    // Verificar se o pedido pode ser cancelado
    if (["delivered", "cancelled"].includes(order.status)) {
      return NextResponse.json(
        {
          success: false,
          error: `Não é possível cancelar um pedido com status ${order.status}`,
        },
        { status: 400 },
      );
    }

    // Restaurar stock dos produtos
    for (const item of order.items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: {
          stockQuantity: { increment: item.quantity },
        },
      });
    }

    // Atualizar status para cancelado
    const cancelledOrder = await prisma.order.update({
      where: { id },
      data: {
        status: "cancelled",
        updatedAt: new Date(),
      },
    });

    return NextResponse.json({
      success: true,
      data: cancelledOrder,
      message: "Pedido cancelado com sucesso",
    });
  } catch (error) {
    console.error("Error cancelling order:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao cancelar pedido" },
      { status: 500 },
    );
  }
}
