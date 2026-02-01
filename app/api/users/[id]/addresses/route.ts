import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET /api/users/[id]/addresses - Listar moradas do utilizador
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const addresses = await prisma.address.findMany({
      where: { userId: id },
      orderBy: { isDefault: "desc" },
    });

    return NextResponse.json({
      success: true,
      data: addresses,
    });
  } catch (error) {
    console.error("Error fetching addresses:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar moradas" },
      { status: 500 },
    );
  }
}

// POST /api/users/[id]/addresses - Adicionar morada
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const {
      addressType,
      name,
      street,
      number,
      floorDoor,
      city,
      province,
      postalCode,
      country,
      isDefault,
    } = body;

    // Se for default, remover default das outras do mesmo tipo
    if (isDefault) {
      await prisma.address.updateMany({
        where: { userId: id, addressType },
        data: { isDefault: false },
      });
    }

    const address = await prisma.address.create({
      data: {
        userId: id,
        addressType: addressType || "shipping",
        name,
        street,
        number,
        floorDoor,
        city,
        province,
        postalCode,
        country: country || "España",
        isDefault: isDefault || false,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: address,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error creating address:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao criar morada" },
      { status: 500 },
    );
  }
}
