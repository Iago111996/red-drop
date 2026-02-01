"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Link } from "@/i18n/routing";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import {
  CalendarCheck,
  Check,
  Download,
  Home,
  Mail,
  Package,
  PartyPopper,
  Share2,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useEffect, useState } from "react";

// Simular dados do pedido
const orderData = {
  orderNumber: "GV-2024-001234",
  date: new Date().toLocaleDateString("pt-PT", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }),
  email: "cliente@exemplo.com",
  estimatedDelivery: "26-28 Janeiro 2024",
  items: [
    { name: "Fresas Frescas 500g", quantity: 2, price: 7.5 },
    { name: "Geleia Artesanal 250g", quantity: 1, price: 5.0 },
  ],
  subtotal: 20.0,
  shipping: 0,
  discount: 2.0,
  total: 18.0,
  paymentMethod: "Cartão de Crédito",
  address: {
    name: "João Silva",
    street: "Rua Principal, 123",
    city: "Pontevedra",
    postalCode: "36001",
  },
};

export default function OrderConfirmedPage() {
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    // Trigger confetti on page load
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ["#ef4444", "#22c55e", "#f59e0b"],
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ["#ef4444", "#22c55e", "#f59e0b"],
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Success Header */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
                delay: 0.2,
              }}
            >
              <Check className="w-12 h-12 text-white" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-2">
                <PartyPopper className="w-8 h-8 text-yellow-500" />
                Pedido Confirmado!
                <PartyPopper className="w-8 h-8 text-yellow-500 scale-x-[-1]" />
              </h1>
              <p className="text-gray-600 text-lg">
                Obrigado pela sua compra! O seu pedido foi recebido com sucesso.
              </p>
            </motion.div>
          </motion.div>

          {/* Order Number Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white mb-6 overflow-hidden">
              <CardContent className="p-6 relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

                <div className="relative">
                  <p className="text-red-100 mb-1">Número do Pedido</p>
                  <p className="text-3xl font-bold font-mono">
                    {orderData.orderNumber}
                  </p>
                  <p className="text-red-100 mt-3 text-sm">
                    Realizado em {orderData.date}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Email Notification */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mb-6"
          >
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Mail className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-blue-900">
                    Enviámos um email de confirmação para:
                  </p>
                  <p className="text-blue-700">{orderData.email}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Delivery Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mb-6"
          >
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <CalendarCheck className="w-5 h-5 text-green-600" />
                  Entrega Estimada
                </h3>

                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    {[
                      "Pedido Recebido",
                      "Em Preparação",
                      "Em Trânsito",
                      "Entregue",
                    ].map((step, index) => (
                      <div
                        key={step}
                        className="flex flex-col items-center relative z-10"
                      >
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            index === 0
                              ? "bg-green-500 text-white"
                              : "bg-gray-200 text-gray-400"
                          }`}
                        >
                          {index === 0 && <Check className="w-5 h-5" />}
                          {index === 1 && <Package className="w-5 h-5" />}
                          {index === 2 && <Truck className="w-5 h-5" />}
                          {index === 3 && <Home className="w-5 h-5" />}
                        </div>
                        <span className="text-xs mt-2 text-center text-gray-500 w-20">
                          {step}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="absolute top-5 left-5 right-5 h-0.5 bg-gray-200">
                    <div className="h-full bg-green-500 w-0" />
                  </div>
                </div>

                <div className="mt-6 p-4 bg-gray-50 rounded-xl text-center">
                  <p className="text-sm text-gray-500">
                    Data prevista de entrega
                  </p>
                  <p className="text-xl font-bold text-gray-900">
                    {orderData.estimatedDelivery}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Order Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mb-6"
          >
            <Card>
              <CardContent className="p-6">
                <button
                  onClick={() => setShowDetails(!showDetails)}
                  className="w-full flex items-center justify-between font-semibold text-lg"
                >
                  <span>Detalhes do Pedido</span>
                  <motion.span
                    animate={{ rotate: showDetails ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    ▼
                  </motion.span>
                </button>

                {showDetails && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 space-y-4"
                  >
                    {/* Products */}
                    <div>
                      <h4 className="font-medium mb-3">Produtos</h4>
                      {orderData.items.map((item, index) => (
                        <div
                          key={index}
                          className="flex justify-between py-2 border-b"
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">🍓</span>
                            <div>
                              <p className="font-medium">{item.name}</p>
                              <p className="text-sm text-gray-500">
                                Qtd: {item.quantity}
                              </p>
                            </div>
                          </div>
                          <p className="font-medium">
                            €{(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      ))}
                    </div>

                    <Separator />

                    {/* Totals */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-gray-600">
                        <span>Subtotal</span>
                        <span>€{orderData.subtotal.toFixed(2)}</span>
                      </div>
                      {orderData.discount > 0 && (
                        <div className="flex justify-between text-green-600">
                          <span>Desconto</span>
                          <span>-€{orderData.discount.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-gray-600">
                        <span>Envio</span>
                        {orderData.shipping === 0 ? (
                          <span className="text-green-600">Grátis</span>
                        ) : (
                          <span>€{orderData.shipping.toFixed(2)}</span>
                        )}
                      </div>
                      <Separator />
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total</span>
                        <span className="text-red-600">
                          €{orderData.total.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    <Separator />

                    {/* Address */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium mb-2">
                          Endereço de Entrega
                        </h4>
                        <p className="text-gray-600 text-sm">
                          {orderData.address.name}
                          <br />
                          {orderData.address.street}
                          <br />
                          {orderData.address.postalCode}{" "}
                          {orderData.address.city}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">
                          Método de Pagamento
                        </h4>
                        <p className="text-gray-600 text-sm">
                          {orderData.paymentMethod}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="gap-2">
                <Download className="w-4 h-4" />
                Download Fatura
              </Button>
              <Button variant="outline" className="gap-2">
                <Share2 className="w-4 h-4" />
                Partilhar
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link href="/conta/pedidos">
                <Button variant="outline" className="w-full gap-2">
                  <Package className="w-4 h-4" />
                  Ver Meus Pedidos
                </Button>
              </Link>
              <Link href="/shop/produtos">
                <Button className="w-full bg-red-600 hover:bg-red-700 gap-2">
                  <ShoppingBag className="w-4 h-4" />
                  Continuar Comprando
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Help Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-8 text-center"
          >
            <p className="text-gray-500 mb-2">
              Alguma dúvida sobre o seu pedido?
            </p>
            <p className="text-gray-700">
              Contacte-nos em{" "}
              <a
                href="mailto:suporte@gotavermelha.com"
                className="text-red-600 hover:underline"
              >
                suporte@gotavermelha.com
              </a>{" "}
              ou ligue para{" "}
              <a
                href="tel:+34600000000"
                className="text-red-600 hover:underline"
              >
                +34 600 000 000
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
