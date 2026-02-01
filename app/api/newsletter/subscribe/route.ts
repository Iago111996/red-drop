import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// POST /api/newsletter/subscribe - Subscrever newsletter
// Nota: Não existe modelo NewsletterSubscriber no schema.
// Usar UserProfile.marketingConsent para utilizadores registados,
// ou armazenar em Settings como JSON para subscrições anónimas.
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, fullName } = body;

    // Validar email
    if (!email) {
      return NextResponse.json(
        { success: false, error: "Email obrigatório" },
        { status: 400 },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Email inválido" },
        { status: 400 },
      );
    }

    // Verificar se é um utilizador registado
    const existingUser = await prisma.user.findUnique({
      where: { email },
      include: { profile: true },
    });

    if (existingUser) {
      // Atualizar marketingConsent no perfil
      if (existingUser.profile) {
        if (existingUser.profile.marketingConsent) {
          return NextResponse.json(
            { success: false, error: "Este email já está subscrito" },
            { status: 400 },
          );
        }

        await prisma.userProfile.update({
          where: { userId: existingUser.id },
          data: { marketingConsent: true },
        });
      } else {
        // Criar perfil com marketingConsent
        await prisma.userProfile.create({
          data: {
            userId: existingUser.id,
            marketingConsent: true,
          },
        });
      }

      return NextResponse.json({
        success: true,
        message: "Subscrição ativada com sucesso!",
      });
    }

    // Para emails não registados, armazenar em Settings
    const settingsKey = "newsletter_subscribers";
    const settings = await prisma.settings.findUnique({
      where: { key: settingsKey },
    });

    let subscribers: Array<{
      email: string;
      fullName?: string;
      subscribedAt: string;
      isActive: boolean;
    }> = [];

    if (settings) {
      subscribers = settings.value as typeof subscribers;
      const existingSubscriber = subscribers.find((s) => s.email === email);

      if (existingSubscriber) {
        if (existingSubscriber.isActive) {
          return NextResponse.json(
            { success: false, error: "Este email já está subscrito" },
            { status: 400 },
          );
        } else {
          // Reativar subscrição
          existingSubscriber.isActive = true;
          await prisma.settings.update({
            where: { key: settingsKey },
            data: { value: subscribers },
          });

          return NextResponse.json({
            success: true,
            message: "Subscrição reativada com sucesso!",
          });
        }
      }

      // Adicionar novo subscriber
      subscribers.push({
        email,
        fullName,
        subscribedAt: new Date().toISOString(),
        isActive: true,
      });

      await prisma.settings.update({
        where: { key: settingsKey },
        data: { value: subscribers },
      });
    } else {
      // Criar settings com primeiro subscriber
      await prisma.settings.create({
        data: {
          key: settingsKey,
          value: [
            {
              email,
              fullName,
              subscribedAt: new Date().toISOString(),
              isActive: true,
            },
          ],
        },
      });
    }

    // TODO: Enviar email de boas-vindas

    return NextResponse.json({
      success: true,
      message: "Subscrição realizada com sucesso! Obrigado!",
    });
  } catch (error) {
    console.error("Error subscribing to newsletter:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao subscrever" },
      { status: 500 },
    );
  }
}

// DELETE /api/newsletter/subscribe - Cancelar subscrição
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get("email");

    if (!email) {
      return NextResponse.json(
        { success: false, error: "Email obrigatório" },
        { status: 400 },
      );
    }

    // Verificar se é um utilizador registado
    const existingUser = await prisma.user.findUnique({
      where: { email },
      include: { profile: true },
    });

    if (existingUser?.profile) {
      await prisma.userProfile.update({
        where: { userId: existingUser.id },
        data: { marketingConsent: false },
      });

      return NextResponse.json({
        success: true,
        message: "Subscrição cancelada com sucesso",
      });
    }

    // Verificar em Settings
    const settingsKey = "newsletter_subscribers";
    const settings = await prisma.settings.findUnique({
      where: { key: settingsKey },
    });

    if (settings) {
      const subscribers = settings.value as Array<{
        email: string;
        isActive: boolean;
      }>;
      const subscriber = subscribers.find((s) => s.email === email);

      if (subscriber) {
        subscriber.isActive = false;
        await prisma.settings.update({
          where: { key: settingsKey },
          data: { value: subscribers },
        });

        return NextResponse.json({
          success: true,
          message: "Subscrição cancelada com sucesso",
        });
      }
    }

    return NextResponse.json(
      { success: false, error: "Subscrição não encontrada" },
      { status: 404 },
    );
  } catch (error) {
    console.error("Error unsubscribing from newsletter:", error);
    return NextResponse.json(
      { success: false, error: "Erro ao cancelar subscrição" },
      { status: 500 },
    );
  }
}
