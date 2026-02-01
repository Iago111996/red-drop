import { NextRequest, NextResponse } from "next/server";

// ============================================================================
// STUB: Newsletter API Routes
// O modelo newsletterSubscriber não existe no schema Prisma.
// Estes endpoints retornam dados mock enquanto a funcionalidade não for implementada.
// ============================================================================

// GET /api/admin/newsletter - Listar subscritores (STUB)
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "50");

  // Dados mock - lista vazia por enquanto
  const mockSubscribers: {
    id: string;
    email: string;
    isActive: boolean;
    createdAt: string;
  }[] = [];

  return NextResponse.json({
    success: true,
    data: mockSubscribers,
    message: "Funcionalidade de newsletter ainda não implementada",
    stats: {
      total: 0,
      active: 0,
    },
    pagination: {
      page,
      limit,
      total: 0,
      pages: 0,
    },
  });
}

// POST /api/admin/newsletter - Enviar newsletter (STUB)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { subject, content, testEmail } = body;

    if (!subject || !content) {
      return NextResponse.json(
        { success: false, error: "Assunto e conteúdo são obrigatórios" },
        { status: 400 },
      );
    }

    // Stub response - não envia realmente emails
    return NextResponse.json({
      success: true,
      data: {
        subject,
        testEmail: testEmail || null,
        sentAt: new Date().toISOString(),
      },
      message: testEmail
        ? "Email de teste simulado (funcionalidade não implementada)"
        : "Newsletter simulada (funcionalidade não implementada)",
      stats: {
        sent: 0,
        errors: 0,
        total: 0,
      },
    });
  } catch (error) {
    console.error("Error in newsletter POST:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao processar pedido de newsletter" },
      { status: 500 },
    );
  }
}

// DELETE /api/admin/newsletter - Remover subscritor (STUB)
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const subscriberId = searchParams.get("id");

    if (!subscriberId) {
      return NextResponse.json(
        { success: false, error: "ID do subscritor é obrigatório" },
        { status: 400 },
      );
    }

    // Stub response - não remove realmente nada
    return NextResponse.json({
      success: true,
      data: { id: subscriberId },
      message:
        "Subscritor removido (simulado - funcionalidade não implementada)",
    });
  } catch (error) {
    console.error("Error in newsletter DELETE:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao remover subscritor" },
      { status: 500 },
    );
  }
}
