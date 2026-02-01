import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET /api/subscriptions - Listar subscrições do utilizador
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "ID do utilizador obrigatório" },
        { status: 400 },
      );
    }

    const subscriptions = await prisma.subscription.findMany({
      where: { userId },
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
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      success: true,
      data: subscriptions,
    });
  } catch (error) {
    console.error("Error fetching subscriptions:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar subscrições" },
      { status: 500 },
    );
  }
}

// POST /api/subscriptions - Criar subscrição
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      userId,
      items, // Array de { productId, quantity }
      frequency,
      addressId,
      deliveryDay,
      deliveryTimeSlot,
      startDate,
    } = body;

    // Validar campos obrigatórios
    if (!userId || !items || items.length === 0) {
      return NextResponse.json(
        { success: false, error: "Utilizador e items são obrigatórios" },
        { status: 400 },
      );
    }

    if (!addressId || !deliveryDay || !deliveryTimeSlot) {
      return NextResponse.json(
        {
          success: false,
          error: "Endereço, dia e horário de entrega são obrigatórios",
        },
        { status: 400 },
      );
    }

    // Buscar zona de entrega do endereço
    const address = await prisma.address.findUnique({
      where: { id: addressId },
    });

    if (!address) {
      return NextResponse.json(
        { success: false, error: "Endereço não encontrado" },
        { status: 404 },
      );
    }

    // Calcular próxima entrega baseada na frequência
    const start = new Date(startDate || new Date());
    const nextDeliveryDate = new Date(start);

    switch (frequency) {
      case "weekly":
        nextDeliveryDate.setDate(nextDeliveryDate.getDate() + 7);
        break;
      case "biweekly":
        nextDeliveryDate.setDate(nextDeliveryDate.getDate() + 14);
        break;
      case "monthly":
        nextDeliveryDate.setMonth(nextDeliveryDate.getMonth() + 1);
        break;
    }

    // Gerar número da subscrição
    const subscriptionCount = await prisma.subscription.count();
    const subscriptionNumber = `SUB-${new Date().getFullYear()}-${String(subscriptionCount + 1).padStart(6, "0")}`;

    const subscription = await prisma.subscription.create({
      data: {
        userId,
        subscriptionNumber,
        status: "active",
        frequency,
        deliveryDay,
        deliveryTimeSlot,
        addressId,
        nextDeliveryDate,
        startDate: start,
        discountPercentage: 10, // 10% desconto padrão para subscrições
        items: {
          create: items.map(
            (item: { productId: string; quantity: number }) => ({
              productId: item.productId,
              quantity: item.quantity || 1,
            }),
          ),
        },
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

    return NextResponse.json(
      {
        success: true,
        data: subscription,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error creating subscription:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao criar subscrição" },
      { status: 500 },
    );
  }
}
