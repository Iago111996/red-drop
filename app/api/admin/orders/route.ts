import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET /api/admin/orders - Listar todos os pedidos (Admin)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const status = searchParams.get("status");
    const paymentStatus = searchParams.get("paymentStatus");
    const orderType = searchParams.get("orderType");
    const search = searchParams.get("search");
    const dateFrom = searchParams.get("dateFrom");
    const dateTo = searchParams.get("dateTo");

    const skip = (page - 1) * limit;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: any = {};

    if (status && status !== "all") {
      where.status = status;
    }

    if (paymentStatus && paymentStatus !== "all") {
      where.paymentStatus = paymentStatus;
    }

    if (orderType && orderType !== "all") {
      where.orderType = orderType;
    }

    if (search) {
      where.OR = [
        { orderNumber: { contains: search, mode: "insensitive" } },
        { user: { fullName: { contains: search, mode: "insensitive" } } },
        { user: { email: { contains: search, mode: "insensitive" } } },
        { guestEmail: { contains: search, mode: "insensitive" } },
      ];
    }

    if (dateFrom || dateTo) {
      where.createdAt = {};
      if (dateFrom) {
        where.createdAt.gte = new Date(dateFrom);
      }
      if (dateTo) {
        where.createdAt.lte = new Date(dateTo);
      }
    }

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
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
                  nameGl: true,
                  nameEn: true,
                  slug: true,
                  imageUrls: true,
                  priceB2C: true,
                  priceB2B: true,
                },
              },
            },
          },
          shippingAddress: true,
          coupon: {
            select: {
              id: true,
              code: true,
              discountType: true,
              discountValue: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.order.count({ where }),
    ]);

    // Estatísticas rápidas
    const stats = await prisma.order.groupBy({
      by: ["status"],
      _count: { status: true },
    });

    const paymentStats = await prisma.order.groupBy({
      by: ["paymentStatus"],
      _count: { paymentStatus: true },
    });

    return NextResponse.json({
      success: true,
      data: orders,
      stats: {
        byStatus: stats,
        byPaymentStatus: paymentStats,
      },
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

// POST /api/admin/orders - Criar novo pedido (Admin)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      userId,
      guestEmail,
      guestPhone,
      orderType = "B2C",
      items,
      shippingAddressId,
      deliveryDate,
      deliveryTimeSlot,
      deliveryZone,
      couponId,
      notes,
      paymentMethod,
    } = body;

    // Validações básicas
    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { success: false, error: "Items do pedido são obrigatórios" },
        { status: 400 },
      );
    }

    if (!userId && !guestEmail) {
      return NextResponse.json(
        { success: false, error: "userId ou guestEmail é obrigatório" },
        { status: 400 },
      );
    }

    // Buscar produtos e calcular totais
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const productIds = items.map((item: any) => item.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
    });

    const productMap = new Map(products.map((p) => [p.id, p]));

    let subtotal = 0;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const orderItems = items.map((item: any) => {
      const product = productMap.get(item.productId);
      if (!product) {
        throw new Error(`Produto não encontrado: ${item.productId}`);
      }
      // Usar preço B2B ou B2C conforme o tipo de pedido
      const unitPrice =
        orderType === "B2B"
          ? Number(product.priceB2B)
          : Number(product.priceB2C);
      const itemSubtotal = unitPrice * item.quantity;
      subtotal += itemSubtotal;

      return {
        productId: item.productId,
        quantity: item.quantity,
        unitPrice,
        subtotal: itemSubtotal,
      };
    });

    // Calcular desconto se houver cupão
    let discount = 0;
    if (couponId) {
      const coupon = await prisma.coupon.findUnique({
        where: { id: couponId },
      });
      if (coupon && coupon.isActive) {
        if (coupon.discountType === "percentage") {
          discount = subtotal * (Number(coupon.discountValue) / 100);
        } else {
          discount = Number(coupon.discountValue);
        }
      }
    }

    // Calcular custo de envio (simplificado)
    const shippingCost = deliveryZone ? 5.0 : 0;

    const total = subtotal - discount + shippingCost;

    // Gerar número do pedido
    const orderCount = await prisma.order.count();
    const orderNumber = `ORD-${Date.now()}-${(orderCount + 1).toString().padStart(5, "0")}`;

    // Criar pedido
    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: userId || null,
        guestEmail: guestEmail || null,
        guestPhone: guestPhone || null,
        orderType,
        status: "pending",
        subtotal,
        shippingCost,
        discount,
        total,
        paymentStatus: "pending",
        paymentMethod: paymentMethod || null,
        shippingAddressId: shippingAddressId || null,
        deliveryDate: deliveryDate ? new Date(deliveryDate) : null,
        deliveryTimeSlot: deliveryTimeSlot || null,
        deliveryZone: deliveryZone || null,
        couponId: couponId || null,
        notes: notes || null,
        items: {
          create: orderItems,
        },
      },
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
                nameGl: true,
                nameEn: true,
                imageUrls: true,
              },
            },
          },
        },
        shippingAddress: true,
        coupon: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: order,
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
