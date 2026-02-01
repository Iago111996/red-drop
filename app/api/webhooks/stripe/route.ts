import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get("stripe-signature")!;

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err) {
      console.error("Webhook signature verification failed:", err);
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const orderId = session.metadata?.orderId;

        if (orderId) {
          // Atualizar estado do pedido
          await prisma.order.update({
            where: { id: orderId },
            data: {
              paymentStatus: "paid",
              status: "confirmed",
            },
          });

          // Atualizar registo de pagamento
          await prisma.payment.updateMany({
            where: {
              orderId,
              stripePaymentId: session.id,
            },
            data: {
              status: "paid",
              stripePaymentId: session.payment_intent as string,
            },
          });

          // TODO: Enviar email de confirmação
          console.log(`Order ${orderId} payment completed`);
        }
        break;
      }

      case "checkout.session.expired": {
        const session = event.data.object as Stripe.Checkout.Session;
        const orderId = session.metadata?.orderId;

        if (orderId) {
          await prisma.order.update({
            where: { id: orderId },
            data: {
              paymentStatus: "failed",
              status: "cancelled",
            },
          });

          // Atualizar registo de pagamento
          await prisma.payment.updateMany({
            where: {
              orderId,
              stripePaymentId: session.id,
            },
            data: {
              status: "failed",
            },
          });

          // Restaurar stock
          const order = await prisma.order.findUnique({
            where: { id: orderId },
            include: { items: true },
          });

          if (order) {
            for (const item of order.items) {
              await prisma.product.update({
                where: { id: item.productId },
                data: {
                  stockQuantity: { increment: item.quantity },
                },
              });
            }
          }

          console.log(`Order ${orderId} payment expired`);
        }
        break;
      }

      case "payment_intent.payment_failed": {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;

        // Atualizar pagamento como falhado
        await prisma.payment.updateMany({
          where: { stripePaymentId: paymentIntent.id },
          data: { status: "failed" },
        });

        console.log(`Payment failed: ${paymentIntent.id}`);
        break;
      }

      case "charge.refunded": {
        const charge = event.data.object as Stripe.Charge;
        const paymentIntentId = charge.payment_intent as string;

        // Buscar pagamento pelo stripePaymentId
        const payment = await prisma.payment.findFirst({
          where: { stripePaymentId: paymentIntentId },
        });

        if (payment) {
          // Atualizar estado do pagamento
          await prisma.payment.update({
            where: { id: payment.id },
            data: { status: "refunded" },
          });

          // Atualizar estado do pedido
          await prisma.order.update({
            where: { id: payment.orderId },
            data: { paymentStatus: "refunded" },
          });

          console.log(`Order ${payment.orderId} refunded`);
        }
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 500 },
    );
  }
}
