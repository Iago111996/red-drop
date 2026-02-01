import { prisma } from "@/lib/prisma";
import { Decimal } from "@prisma/client/runtime/library";
import { NextRequest, NextResponse } from "next/server";

// GET /api/admin/customers - Listar todos os clientes (Admin)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const search = searchParams.get("search");
    const userType = searchParams.get("userType");
    const sort = searchParams.get("sort") || "createdAt";
    const order = searchParams.get("order") || "desc";

    const skip = (page - 1) * limit;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: any = {};

    if (search) {
      where.OR = [
        { fullName: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
        { phone: { contains: search } },
      ];
    }

    if (userType && userType !== "all") {
      where.userType = userType;
    }

    const [customers, total] = await Promise.all([
      prisma.user.findMany({
        where,
        select: {
          id: true,
          fullName: true,
          email: true,
          phone: true,
          userType: true,
          isActive: true,
          createdAt: true,
          orders: {
            where: { paymentStatus: "paid" },
            select: { total: true },
          },
        },
        orderBy: { [sort]: order },
        skip,
        take: limit,
      }),
      prisma.user.count({ where }),
    ]);

    // Calcular total gasto por cliente
    const customersWithStats = customers.map((customer) => ({
      ...customer,
      name: customer.fullName,
      totalOrders: customer.orders.length,
      totalSpent: customer.orders.reduce(
        (sum: number, order: { total: Decimal }) => sum + Number(order.total),
        0,
      ),
    }));

    // Estatísticas
    const stats = {
      total,
      byType: await prisma.user.groupBy({
        by: ["userType"],
        _count: { userType: true },
      }),
    };

    return NextResponse.json({
      success: true,
      data: customersWithStats,
      stats,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching customers:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar clientes" },
      { status: 500 },
    );
  }
}
