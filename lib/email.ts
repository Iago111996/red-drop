import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM_EMAIL = "Gota Vermelha <noreply@gotavermelha.com>";

export interface SendEmailParams {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
}

export async function sendEmail({ to, subject, html, text }: SendEmailParams) {
  try {
    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to,
      subject,
      html,
      text,
    });

    if (error) {
      console.error("Error sending email:", error);
      throw error;
    }

    return data;
  } catch (error) {
    console.error("Failed to send email:", error);
    throw error;
  }
}

// Templates de email
export function getOrderConfirmationEmail(order: {
  orderNumber: string;
  customerName: string;
  items: { name: string; quantity: number; price: number }[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  shippingAddress: string;
}) {
  const itemsHtml = order.items
    .map(
      (item) => `
      <tr>
        <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.name}</td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center;">${item.quantity}</td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">${item.price.toFixed(2)}€</td>
      </tr>
    `,
    )
    .join("");

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Confirmação de Pedido - Gota Vermelha</title>
</head>
<body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="text-align: center; margin-bottom: 30px;">
    <img src="https://gotavermelha.com/logo.png" alt="Gota Vermelha" style="height: 60px;">
  </div>
  
  <div style="background: linear-gradient(135deg, #DC2626 0%, #B91C1C 100%); color: white; padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px;">
    <h1 style="margin: 0; font-size: 24px;">🍓 Pedido Confirmado!</h1>
    <p style="margin: 10px 0 0; opacity: 0.9;">Pedido #${order.orderNumber}</p>
  </div>

  <p>Olá ${order.customerName},</p>
  <p>Muito obrigado pelo seu pedido! Estamos a preparar os seus morangos frescos com todo o cuidado.</p>

  <div style="background: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
    <h2 style="margin-top: 0; color: #DC2626; font-size: 18px;">📦 Resumo do Pedido</h2>
    <table style="width: 100%; border-collapse: collapse;">
      <thead>
        <tr style="background: #DC2626; color: white;">
          <th style="padding: 10px; text-align: left;">Produto</th>
          <th style="padding: 10px; text-align: center;">Qtd</th>
          <th style="padding: 10px; text-align: right;">Preço</th>
        </tr>
      </thead>
      <tbody>
        ${itemsHtml}
      </tbody>
    </table>
    
    <div style="margin-top: 20px; padding-top: 15px; border-top: 2px solid #DC2626;">
      <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
        <span>Subtotal:</span>
        <span>${order.subtotal.toFixed(2)}€</span>
      </div>
      <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
        <span>Portes:</span>
        <span>${order.shipping.toFixed(2)}€</span>
      </div>
      ${
        order.discount > 0
          ? `
      <div style="display: flex; justify-content: space-between; margin-bottom: 5px; color: #16A34A;">
        <span>Desconto:</span>
        <span>-${order.discount.toFixed(2)}€</span>
      </div>
      `
          : ""
      }
      <div style="display: flex; justify-content: space-between; font-size: 18px; font-weight: bold; margin-top: 10px; padding-top: 10px; border-top: 1px solid #ddd;">
        <span>Total:</span>
        <span style="color: #DC2626;">${order.total.toFixed(2)}€</span>
      </div>
    </div>
  </div>

  <div style="background: #FEF2F2; padding: 20px; border-radius: 8px; margin: 20px 0;">
    <h3 style="margin-top: 0; color: #DC2626;">📍 Morada de Entrega</h3>
    <p style="margin: 0;">${order.shippingAddress}</p>
  </div>

  <p>Receberá uma notificação quando o seu pedido for enviado, com o código de rastreamento.</p>
  
  <p>Se tiver alguma questão, não hesite em contactar-nos:</p>
  <ul>
    <li>Email: <a href="mailto:info@gotavermelha.com" style="color: #DC2626;">info@gotavermelha.com</a></li>
    <li>Telefone: +34 612 345 678</li>
  </ul>

  <div style="text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #eee; color: #666; font-size: 14px;">
    <p>Obrigado por escolher a Gota Vermelha! 🍓</p>
    <p>
      <a href="https://gotavermelha.com" style="color: #DC2626; margin: 0 10px;">Website</a> |
      <a href="https://instagram.com/gotavermelha" style="color: #DC2626; margin: 0 10px;">Instagram</a> |
      <a href="https://facebook.com/gotavermelha" style="color: #DC2626; margin: 0 10px;">Facebook</a>
    </p>
  </div>
</body>
</html>
  `;
}

export function getShippingNotificationEmail(order: {
  orderNumber: string;
  customerName: string;
  trackingNumber: string;
  trackingUrl: string;
  estimatedDelivery: string;
}) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Pedido Enviado - Gota Vermelha</title>
</head>
<body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="text-align: center; margin-bottom: 30px;">
    <img src="https://gotavermelha.com/logo.png" alt="Gota Vermelha" style="height: 60px;">
  </div>
  
  <div style="background: linear-gradient(135deg, #16A34A 0%, #15803D 100%); color: white; padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px;">
    <h1 style="margin: 0; font-size: 24px;">📦 O seu pedido está a caminho!</h1>
    <p style="margin: 10px 0 0; opacity: 0.9;">Pedido #${order.orderNumber}</p>
  </div>

  <p>Olá ${order.customerName},</p>
  <p>Boas notícias! O seu pedido foi enviado e está a caminho da sua morada.</p>

  <div style="background: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center;">
    <h3 style="margin-top: 0; color: #333;">🚚 Código de Rastreamento</h3>
    <p style="font-size: 24px; font-weight: bold; color: #DC2626; letter-spacing: 2px;">${order.trackingNumber}</p>
    <a href="${order.trackingUrl}" style="display: inline-block; background: #DC2626; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; margin-top: 10px;">Rastrear Encomenda</a>
  </div>

  <div style="background: #FEF2F2; padding: 15px; border-radius: 8px; text-align: center;">
    <p style="margin: 0;">📅 <strong>Entrega prevista:</strong> ${order.estimatedDelivery}</p>
  </div>

  <p style="margin-top: 30px;">Se tiver alguma questão sobre a entrega, contacte-nos:</p>
  <ul>
    <li>Email: <a href="mailto:info@gotavermelha.com" style="color: #DC2626;">info@gotavermelha.com</a></li>
    <li>Telefone: +34 612 345 678</li>
  </ul>

  <div style="text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #eee; color: #666; font-size: 14px;">
    <p>Obrigado por escolher a Gota Vermelha! 🍓</p>
  </div>
</body>
</html>
  `;
}

export function getWelcomeEmail(customerName: string) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Bem-vindo à Gota Vermelha!</title>
</head>
<body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="text-align: center; margin-bottom: 30px;">
    <img src="https://gotavermelha.com/logo.png" alt="Gota Vermelha" style="height: 60px;">
  </div>
  
  <div style="background: linear-gradient(135deg, #DC2626 0%, #B91C1C 100%); color: white; padding: 40px 30px; border-radius: 12px; text-align: center; margin-bottom: 30px;">
    <h1 style="margin: 0; font-size: 28px;">🍓 Bem-vindo à Família<br>Gota Vermelha!</h1>
  </div>

  <p>Olá ${customerName},</p>
  <p>É com grande alegria que lhe damos as boas-vindas à Gota Vermelha, a sua nova fonte de morangos frescos da Galícia!</p>

  <div style="background: #FEF2F2; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center;">
    <h3 style="color: #DC2626; margin-top: 0;">🎁 Oferta de Boas-Vindas</h3>
    <p style="font-size: 20px; margin: 10px 0;">Use o código</p>
    <p style="font-size: 32px; font-weight: bold; color: #DC2626; letter-spacing: 3px; margin: 10px 0;">BEMVINDO10</p>
    <p>para obter <strong>10% de desconto</strong> na sua primeira compra!</p>
  </div>

  <h3 style="color: #DC2626;">O que oferecemos:</h3>
  <ul>
    <li>🍓 Morangos frescos colhidos diariamente</li>
    <li>🚚 Entrega rápida em 24-48h</li>
    <li>⭐ Programa de fidelidade com recompensas</li>
    <li>🎁 Ofertas exclusivas para membros</li>
  </ul>

  <div style="text-align: center; margin: 30px 0;">
    <a href="https://gotavermelha.com/produtos" style="display: inline-block; background: #DC2626; color: white; padding: 15px 40px; text-decoration: none; border-radius: 8px; font-size: 18px;">Explorar Produtos</a>
  </div>

  <div style="text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #eee; color: #666; font-size: 14px;">
    <p>Obrigado por se juntar a nós! 🍓</p>
    <p>
      <a href="https://gotavermelha.com" style="color: #DC2626; margin: 0 10px;">Website</a> |
      <a href="https://instagram.com/gotavermelha" style="color: #DC2626; margin: 0 10px;">Instagram</a> |
      <a href="https://facebook.com/gotavermelha" style="color: #DC2626; margin: 0 10px;">Facebook</a>
    </p>
  </div>
</body>
</html>
  `;
}
