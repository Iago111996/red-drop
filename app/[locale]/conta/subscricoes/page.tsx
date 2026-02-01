"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Calendar,
  CalendarDays,
  Check,
  ChevronRight,
  CreditCard,
  Edit,
  Pause,
  Play,
  Plus,
  RefreshCw,
  Truck,
  X,
} from "lucide-react";
import { useState } from "react";

// Dados mockados
const subscriptions = [
  {
    id: "SUB-001",
    plan: "Familia",
    status: "active",
    products: [
      { name: "Fresas Frescas 500g", quantity: 2 },
      { name: "Geleia Artesanal 250g", quantity: 1 },
    ],
    frequency: "weekly",
    nextDelivery: "2024-01-29",
    deliverySlot: "Manhã (9h-13h)",
    price: 20.0,
    discount: 15,
    paymentMethod: "**** 4242",
    address: "Rua Principal, 123 - Pontevedra",
    deliveriesCount: 12,
    startDate: "2023-10-15",
  },
  {
    id: "SUB-002",
    plan: "Individual",
    status: "paused",
    products: [{ name: "Fresas Frescas 250g", quantity: 1 }],
    frequency: "biweekly",
    nextDelivery: null,
    deliverySlot: "Tarde (15h-19h)",
    price: 4.0,
    discount: 10,
    paymentMethod: "**** 1234",
    address: "Rua Principal, 123 - Pontevedra",
    deliveriesCount: 5,
    startDate: "2023-11-20",
    pausedUntil: "2024-02-01",
  },
];

const availablePlans = [
  {
    id: "individual",
    name: "Individual",
    description: "Perfeito para uma pessoa",
    basePrice: 4.0,
    discount: 10,
    products: "250g frescos",
    frequency: "Semanal",
    popular: false,
  },
  {
    id: "pareja",
    name: "Casal",
    description: "Ideal para duas pessoas",
    basePrice: 10.0,
    discount: 12,
    products: "500g frescos + 250g congelados",
    frequency: "Semanal",
    popular: true,
  },
  {
    id: "familia",
    name: "Família",
    description: "Para toda a família",
    basePrice: 20.0,
    discount: 15,
    products: "1kg frescos + 500g congelados + geleia",
    frequency: "Semanal",
    popular: false,
  },
];

const frequencyLabels: Record<string, string> = {
  weekly: "Semanal",
  biweekly: "Quinzenal",
  monthly: "Mensal",
};

const statusConfig: Record<
  string,
  { color: string; icon: typeof Play; label: string }
> = {
  active: { color: "bg-green-100 text-green-800", icon: Play, label: "Ativa" },
  paused: {
    color: "bg-yellow-100 text-yellow-800",
    icon: Pause,
    label: "Pausada",
  },
  cancelled: { color: "bg-red-100 text-red-800", icon: X, label: "Cancelada" },
};

export default function SubscriptionsPage() {
  const [showNewPlan, setShowNewPlan] = useState(false);

  const activeSubscriptions = subscriptions.filter(
    (s) => s.status !== "cancelled",
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/conta" className="hover:text-red-600">
              A Minha Conta
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Subscrições</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <CalendarDays className="w-6 h-6 text-red-600" />
                As Minhas Subscrições
              </h1>
              <p className="text-gray-500">
                Receba morangos frescos automaticamente
              </p>
            </div>
            <Button
              onClick={() => setShowNewPlan(!showNewPlan)}
              className="bg-red-600 hover:bg-red-700 gap-2"
            >
              <Plus className="w-4 h-4" />
              Nova Subscrição
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Benefits Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
            <CardContent className="p-6">
              <div className="flex flex-wrap items-center justify-center gap-8">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Check className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="font-medium">Até 15% desconto</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Truck className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="font-medium">Entrega grátis</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <RefreshCw className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="font-medium">Flexibilidade total</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <X className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="font-medium">Cancelar quando quiser</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* New Plan Selection */}
        {showNewPlan && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-8"
          >
            <h2 className="text-xl font-bold mb-4">Escolha o seu plano</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {availablePlans.map((plan) => (
                <Card
                  key={plan.id}
                  className={cn(
                    "relative overflow-hidden cursor-pointer hover:shadow-lg transition-shadow",
                    plan.popular && "ring-2 ring-red-600",
                  )}
                >
                  {plan.popular && (
                    <Badge className="absolute top-4 right-4 bg-red-600">
                      Mais popular
                    </Badge>
                  )}
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                    <p className="text-gray-500 text-sm mb-4">
                      {plan.description}
                    </p>

                    <div className="mb-4">
                      <span className="text-3xl font-bold text-red-600">
                        €
                        {(plan.basePrice * (1 - plan.discount / 100)).toFixed(
                          2,
                        )}
                      </span>
                      <span className="text-gray-400 line-through ml-2">
                        €{plan.basePrice.toFixed(2)}
                      </span>
                      <span className="text-sm text-gray-500">/semana</span>
                    </div>

                    <Badge className="bg-green-100 text-green-700 mb-4">
                      {plan.discount}% desconto
                    </Badge>

                    <p className="text-sm text-gray-600 mb-4">
                      <strong>Inclui:</strong> {plan.products}
                    </p>

                    <Button className="w-full bg-red-600 hover:bg-red-700">
                      Selecionar
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {/* Active Subscriptions */}
        {activeSubscriptions.length > 0 ? (
          <div className="space-y-6">
            {subscriptions.map((subscription, index) => {
              const status = statusConfig[subscription.status];
              const StatusIcon = status.icon;

              return (
                <motion.div
                  key={subscription.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden">
                    <CardHeader className="bg-gradient-to-r from-red-50 to-orange-50 border-b">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center text-3xl">
                            🍓
                          </div>
                          <div>
                            <CardTitle className="flex items-center gap-2">
                              Plano {subscription.plan}
                              <Badge className={status.color}>
                                <StatusIcon className="w-3 h-3 mr-1" />
                                {status.label}
                              </Badge>
                            </CardTitle>
                            <p className="text-sm text-gray-500">
                              ID: {subscription.id} • Desde{" "}
                              {new Date(
                                subscription.startDate,
                              ).toLocaleDateString("pt-PT")}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-red-600">
                            €
                            {(
                              subscription.price *
                              (1 - subscription.discount / 100)
                            ).toFixed(2)}
                            <span className="text-sm font-normal text-gray-500">
                              /
                              {frequencyLabels[
                                subscription.frequency
                              ].toLowerCase()}
                            </span>
                          </p>
                          <Badge className="bg-green-100 text-green-700">
                            {subscription.discount}% desconto
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Products */}
                        <div>
                          <p className="text-sm text-gray-500 mb-2">Produtos</p>
                          <div className="space-y-1">
                            {subscription.products.map((product, i) => (
                              <p key={i} className="text-sm">
                                {product.name}{" "}
                                <span className="text-gray-500">
                                  x{product.quantity}
                                </span>
                              </p>
                            ))}
                          </div>
                        </div>

                        {/* Next Delivery */}
                        <div>
                          <p className="text-sm text-gray-500 mb-2">
                            Próxima Entrega
                          </p>
                          {subscription.nextDelivery ? (
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-gray-400" />
                              <span>
                                {new Date(
                                  subscription.nextDelivery,
                                ).toLocaleDateString("pt-PT", {
                                  weekday: "short",
                                  day: "numeric",
                                  month: "short",
                                })}
                              </span>
                            </div>
                          ) : (
                            <span className="text-yellow-600">Pausada</span>
                          )}
                          <p className="text-sm text-gray-500">
                            {subscription.deliverySlot}
                          </p>
                        </div>

                        {/* Frequency */}
                        <div>
                          <p className="text-sm text-gray-500 mb-2">
                            Frequência
                          </p>
                          <div className="flex items-center gap-2">
                            <RefreshCw className="w-4 h-4 text-gray-400" />
                            <span>
                              {frequencyLabels[subscription.frequency]}
                            </span>
                          </div>
                          <p className="text-sm text-gray-500">
                            {subscription.deliveriesCount} entregas realizadas
                          </p>
                        </div>

                        {/* Payment */}
                        <div>
                          <p className="text-sm text-gray-500 mb-2">
                            Pagamento
                          </p>
                          <div className="flex items-center gap-2">
                            <CreditCard className="w-4 h-4 text-gray-400" />
                            <span>{subscription.paymentMethod}</span>
                          </div>
                        </div>
                      </div>

                      {/* Paused Notice */}
                      {subscription.status === "paused" &&
                        subscription.pausedUntil && (
                          <div className="mt-4 p-4 bg-yellow-50 rounded-xl flex items-center gap-3">
                            <AlertTriangle className="w-5 h-5 text-yellow-600" />
                            <div>
                              <p className="font-medium text-yellow-800">
                                Subscrição pausada
                              </p>
                              <p className="text-sm text-yellow-600">
                                Retoma automática em{" "}
                                {new Date(
                                  subscription.pausedUntil,
                                ).toLocaleDateString("pt-PT")}
                              </p>
                            </div>
                          </div>
                        )}

                      {/* Actions */}
                      <div className="mt-6 flex flex-wrap items-center gap-3 pt-6 border-t">
                        {subscription.status === "active" ? (
                          <Button variant="outline" size="sm" className="gap-2">
                            <Pause className="w-4 h-4" />
                            Pausar
                          </Button>
                        ) : subscription.status === "paused" ? (
                          <Button
                            size="sm"
                            className="gap-2 bg-green-600 hover:bg-green-700"
                          >
                            <Play className="w-4 h-4" />
                            Retomar
                          </Button>
                        ) : null}

                        <Button variant="outline" size="sm" className="gap-2">
                          <Edit className="w-4 h-4" />
                          Editar
                        </Button>

                        <Button variant="outline" size="sm" className="gap-2">
                          <Calendar className="w-4 h-4" />
                          Adiar Entrega
                        </Button>

                        <Button
                          variant="ghost"
                          size="sm"
                          className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 ml-auto"
                        >
                          <X className="w-4 h-4" />
                          Cancelar Subscrição
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CalendarDays className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Ainda não tem subscrições
            </h3>
            <p className="text-gray-500 mb-6">
              Subscreva e receba morangos frescos automaticamente com desconto
            </p>
            <Button
              onClick={() => setShowNewPlan(true)}
              className="bg-red-600 hover:bg-red-700"
            >
              Ver Planos
            </Button>
          </Card>
        )}

        {/* FAQ Section */}
        <div className="mt-12">
          <h2 className="text-xl font-bold mb-6">Perguntas Frequentes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                q: "Posso pausar a minha subscrição?",
                a: "Sim! Pode pausar a sua subscrição a qualquer momento por até 4 semanas.",
              },
              {
                q: "Posso alterar os produtos?",
                a: "Claro! Pode personalizar os produtos incluídos na sua subscrição quando quiser.",
              },
              {
                q: "Existe compromisso de permanência?",
                a: "Não, pode cancelar a qualquer momento sem taxas ou penalizações.",
              },
              {
                q: "Quando sou cobrado?",
                a: "A cobrança é feita automaticamente antes de cada entrega, conforme a frequência escolhida.",
              },
            ].map((faq, i) => (
              <Card key={i} className="p-4">
                <p className="font-medium mb-2">{faq.q}</p>
                <p className="text-sm text-gray-600">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
