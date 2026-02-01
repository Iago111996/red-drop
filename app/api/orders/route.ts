import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";
import { NextRequest, NextResponse } from "next/server";

// GET /api/orders - Listar pedidos do utilizador
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const status = searchParams.get("status");

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "ID do utilizador obrigatório" },
        { status: 400 },
      );
    }

    const skip = (page - 1) * limit;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: any = { userId };
    if (status) {
      where.status = status;
    }

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        include: {
          items: {
            include: {
              product: true,
            },
          },
          shippingAddress: true,
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.order.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: orders,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching orders:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar pedidos" },
      { status: 500 },
    );
  }
}

// POST /api/orders - Criar pedido
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      userId,
      guestEmail,
      guestPhone,
      items,
      shippingAddressId,
      deliveryZone,
      deliveryDate,
      deliveryTimeSlot,
      paymentMethod,
      couponCode,
      notes,
    } = body;

    // Validar items
    if (!items || items.length === 0) {
      return NextResponse.json(
        { success: false, error: "O carrinho está vazio" },
        { status: 400 },
      );
    }

    // Validar endereço e zona de entrega
    if (!shippingAddressId || !deliveryZone) {
      return NextResponse.json(
        {
          success: false,
          error: "Endereço e zona de entrega são obrigatórios",
        },
        { status: 400 },
      );
    }

    // Buscar produtos e calcular totais
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const productIds = items.map((item: any) => item.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
    });

    let subtotal = 0;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const orderItems = items.map((item: any) => {
      const product = products.find(
        (p: { id: string }) => p.id === item.productId,
      );
      if (!product) {
        throw new Error(`Produto ${item.productId} não encontrado`);
      }

      // Verificar stock
      if (product.stockQuantity < item.quantity) {
        throw new Error(`Stock insuficiente para o produto ${product.nameEs}`);
      }

      const unitPrice = Number(product.priceB2C);
      const itemSubtotal = unitPrice * item.quantity;
      subtotal += itemSubtotal;

      return {
        productId: item.productId,
        quantity: item.quantity,
        unitPrice,
        subtotal: itemSubtotal,
      };
    });

    // Buscar configuração da zona de entrega para calcular custos
    const zoneConfig = await prisma.deliveryZoneConfig.findUnique({
      where: { zoneCode: deliveryZone },
    });

    let shippingCost = 0;
    if (zoneConfig) {
      const threshold = Number(zoneConfig.freeShippingThreshold);
      shippingCost =
        subtotal >= threshold ? 0 : Number(zoneConfig.deliveryCost);
    }

    // Aplicar desconto do cupão (se existir)
    let discount = 0;
    let couponId: string | null = null;
    if (couponCode) {
      const coupon = await prisma.coupon.findUnique({
        where: { code: couponCode },
      });

      const now = new Date();
      if (
        coupon &&
        coupon.isActive &&
        coupon.validFrom <= now &&
        coupon.validUntil >= now
      ) {
        if (coupon.discountType === "percentage") {
          discount = subtotal * (Number(coupon.discountValue) / 100);
        } else if (coupon.discountType === "fixed") {
          discount = Number(coupon.discountValue);
        }

        couponId = coupon.id;

        // Atualizar uso do cupão
        await prisma.coupon.update({
          where: { id: coupon.id },
          data: { currentUses: { increment: 1 } },
        });
      }
    }

    const total = subtotal + shippingCost - discount;

    // Gerar número do pedido
    const orderCount = await prisma.order.count();
    const orderNumber = `GV-${new Date().getFullYear()}-${String(orderCount + 1).padStart(6, "0")}`;

    // Criar pedido
    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId,
        guestEmail,
        guestPhone,
        orderType: "one_time",
        status: "pending",
        paymentStatus: "pending",
        paymentMethod,
        subtotal,
        shippingCost,
        discount,
        total,
        shippingAddressId,
        deliveryZone,
        deliveryDate: deliveryDate ? new Date(deliveryDate) : null,
        deliveryTimeSlot,
        couponId,
        notes,
        items: {
          create: orderItems,
        },
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
        shippingAddress: true,
      },
    });

    // Atualizar stock dos produtos
    for (const item of orderItems) {
      await prisma.product.update({
        where: { id: item.productId },
        data: {
          stockQuantity: { decrement: item.quantity },
        },
      });
    }

    // Adicionar pontos de fidelidade
    const points = Math.floor(total);
    if (userId) {
      await prisma.loyaltyPoints.upsert({
        where: { userId },
        update: {
          pointsBalance: { increment: points },
          totalEarned: { increment: points },
        },
        create: {
          userId,
          pointsBalance: points,
          totalEarned: points,
          totalSpent: 0,
          tier: "BRONZE",
        },
      });

      // Registar transação de pontos
      await prisma.loyaltyTransaction.create({
        data: {
          userId,
          orderId: order.id,
          pointsChange: points,
          transactionType: "earned",
          description: `Pontos ganhos no pedido ${orderNumber}`,
        },
      });
    }

    // Criar sessão Stripe para pagamento (se for cartão)
    let paymentUrl = null;
    if (paymentMethod === "card") {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: orderItems.map(
          (item: {
            productId: string;
            unitPrice: number;
            quantity: number;
          }) => ({
            price_data: {
              currency: "eur",
              product_data: {
                name:
                  products.find((p: { id: string }) => p.id === item.productId)
                    ?.nameEs || "Produto",
              },
              unit_amount: Math.round(item.unitPrice * 100),
            },
            quantity: item.quantity,
          }),
        ),
        mode: "payment",
        success_url: `${process.env.NEXT_PUBLIC_APP_URL}/confirmacao?order=${order.id}`,
        cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout?cancelled=true`,
        metadata: {
          orderId: order.id,
        },
      });

      paymentUrl = session.url;

      // Criar registo de pagamento
      await prisma.payment.create({
        data: {
          orderId: order.id,
          stripePaymentId: session.id,
          amount: total,
          currency: "EUR",
          status: "pending",
          paymentMethod: "card",
        },
      });
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          order,
          paymentUrl,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao criar pedido" },
      { status: 500 },
    );
  }
}
