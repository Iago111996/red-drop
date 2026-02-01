import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET /api/admin/customers/[id] - Detalhes do cliente (admin)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const customer = await prisma.user.findUnique({
      where: { id },
      include: {
        profile: true,
        addresses: true,
        orders: {
          take: 10,
          orderBy: { createdAt: "desc" },
          select: {
            id: true,
            orderNumber: true,
            total: true,
            status: true,
            createdAt: true,
          },
        },
        reviews: {
          take: 10,
          orderBy: { createdAt: "desc" },
          include: {
            product: {
              select: {
                id: true,
                nameEs: true,
                slug: true,
              },
            },
          },
        },
        loyaltyPoints: true,
      },
    });

    if (!customer) {
      return NextResponse.json(
        { success: false, error: "Cliente não encontrado" },
        { status: 404 },
      );
    }

    // Calcular total gasto
    const totalSpent = await prisma.order.aggregate({
      where: {
        userId: id,
        status: { notIn: ["cancelled"] },
      },
      _sum: { total: true },
    });

    return NextResponse.json({
      success: true,
      data: {
        ...customer,
        name: customer.fullName,
        totalSpent: totalSpent._sum.total || 0,
        _count: {
          orders: customer.orders.length,
          reviews: customer.reviews.length,
          addresses: customer.addresses.length,
        },
      },
    });
  } catch (error) {
    console.error("Error fetching customer:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar cliente" },
      { status: 500 },
    );
  }
}

// PATCH /api/admin/customers/[id] - Atualizar cliente (admin)
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { isActive, userType } = body;

    const customer = await prisma.user.findUnique({
      where: { id },
    });

    if (!customer) {
      return NextResponse.json(
        { success: false, error: "Cliente não encontrado" },
        { status: 404 },
      );
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const updateData: any = {};

    if (isActive !== undefined) {
      updateData.isActive = isActive;
    }

    if (userType !== undefined) {
      updateData.userType = userType;
    }

    const updatedCustomer = await prisma.user.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        fullName: true,
        email: true,
        userType: true,
        isActive: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        ...updatedCustomer,
        name: updatedCustomer.fullName,
      },
    });
  } catch (error) {
    console.error("Error updating customer:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao atualizar cliente" },
      { status: 500 },
    );
  }
}
