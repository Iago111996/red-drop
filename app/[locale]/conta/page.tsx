"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Link } from "@/i18n/routing";
import { useAuthStore } from "@/store";
import { motion } from "framer-motion";
import {
  Award,
  Bell,
  CalendarDays,
  ChevronRight,
  CreditCard,
  Gift,
  Heart,
  MapPin,
  Package,
  ShoppingBag,
  Star,
  TrendingUp,
  Truck,
} from "lucide-react";

// Dados mockados
const recentOrders = [
  {
    id: "GV-2024-001234",
    date: "2024-01-25",
    status: "delivered",
    total: 25.5,
    items: 3,
  },
  {
    id: "GV-2024-001198",
    date: "2024-01-18",
    status: "delivered",
    total: 18.0,
    items: 2,
  },
  {
    id: "GV-2024-001156",
    date: "2024-01-10",
    status: "delivered",
    total: 45.0,
    items: 5,
  },
];

const loyaltyData = {
  points: 1250,
  level: "Prata",
  nextLevel: "Ouro",
  pointsToNext: 750,
  benefits: [
    "5% desconto em todos os pedidos",
    "Entrega prioritária",
    "Ofertas exclusivas",
  ],
};

const upcomingDelivery = {
  orderId: "GV-2024-001256",
  date: "2024-01-28",
  slot: "9h-13h",
  items: ["Fresas Frescas 500g x2", "Geleia Artesanal 250g"],
};

const menuItems = [
  {
    href: "/conta/pedidos",
    icon: Package,
    label: "Os Meus Pedidos",
    badge: "3",
  },
  {
    href: "/conta/subscricoes",
    icon: CalendarDays,
    label: "Subscrições",
    badge: null,
  },
  { href: "/conta/favoritos", icon: Heart, label: "Favoritos", badge: "5" },
  { href: "/conta/enderecos", icon: MapPin, label: "Endereços", badge: null },
  {
    href: "/conta/pagamentos",
    icon: CreditCard,
    label: "Métodos de Pagamento",
    badge: null,
  },
  {
    href: "/conta/pontos",
    icon: Gift,
    label: "Pontos de Fidelidade",
    badge: null,
  },
  {
    href: "/conta/notificacoes",
    icon: Bell,
    label: "Notificações",
    badge: "2",
  },
  {
    href: "/conta/avaliacoes",
    icon: Star,
    label: "As Minhas Avaliações",
    badge: null,
  },
];

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

const statusLabels: Record<string, string> = {
  pending: "Pendente",
  processing: "Em preparação",
  shipped: "Enviado",
  delivered: "Entregue",
  cancelled: "Cancelado",
};

export default function AccountPage() {
  const user = useAuthStore((state) => state.user);

  // Se não autenticado, mostrar sugestão de login
  const displayUser = user || {
    firstName: "Utilizador",
    lastName: "Demo",
    email: "demo@gotavermelha.com",
    type: "B2C",
  };

  const initials = `${displayUser.firstName?.[0] || ""}${displayUser.lastName?.[0] || ""}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-red-500 text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-4">
            <Avatar className="w-20 h-20 border-4 border-white/30">
              <AvatarFallback className="bg-white text-red-600 text-2xl font-bold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-2xl font-bold">
                Olá, {displayUser.firstName}! 👋
              </h1>
              <p className="text-red-100">{displayUser.email}</p>
              <div className="flex items-center gap-2 mt-2">
                <Badge className="bg-white/20 text-white hover:bg-white/30">
                  {displayUser.type === "B2B"
                    ? "Conta Empresa"
                    : "Conta Particular"}
                </Badge>
                <Badge className="bg-yellow-500/80 text-white hover:bg-yellow-500">
                  <Award className="w-3 h-3 mr-1" />
                  {loyaltyData.level}
                </Badge>
              </div>
            </div>
            <Link href="/conta/perfil" className="ml-auto">
              <Button
                variant="outline"
                className="bg-white/10 border-white/30 text-white hover:bg-white/20"
              >
                Editar Perfil
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upcoming Delivery */}
            {upcomingDelivery && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Truck className="w-5 h-5 text-green-600" />
                          <h3 className="font-semibold text-green-800">
                            Próxima Entrega
                          </h3>
                        </div>
                        <p className="text-green-700 font-medium">
                          {new Date(upcomingDelivery.date).toLocaleDateString(
                            "pt-PT",
                            {
                              weekday: "long",
                              day: "numeric",
                              month: "long",
                            },
                          )}
                          {" • "}
                          {upcomingDelivery.slot}
                        </p>
                        <p className="text-sm text-green-600 mt-1">
                          {upcomingDelivery.items.join(", ")}
                        </p>
                      </div>
                      <Link href={`/conta/pedidos/${upcomingDelivery.orderId}`}>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-green-300 text-green-700 hover:bg-green-100"
                        >
                          Ver Pedido
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Loyalty Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="overflow-hidden">
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-6 text-white">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-yellow-100 text-sm">
                        Programa de Fidelidade
                      </p>
                      <h3 className="text-2xl font-bold flex items-center gap-2">
                        <Gift className="w-6 h-6" />
                        {loyaltyData.points.toLocaleString()} pontos
                      </h3>
                    </div>
                    <div className="text-right">
                      <Badge className="bg-white/20 text-white text-lg px-3 py-1">
                        {loyaltyData.level}
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Próximo nível: {loyaltyData.nextLevel}</span>
                      <span>{loyaltyData.pointsToNext} pontos restantes</span>
                    </div>
                    <Progress
                      value={
                        (loyaltyData.points /
                          (loyaltyData.points + loyaltyData.pointsToNext)) *
                        100
                      }
                      className="h-2 bg-white/30"
                    />
                  </div>
                </div>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600 mb-2">
                    Os seus benefícios:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {loyaltyData.benefits.map((benefit, i) => (
                      <Badge
                        key={i}
                        variant="outline"
                        className="bg-yellow-50 border-yellow-200 text-yellow-700"
                      >
                        {benefit}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recent Orders */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Package className="w-5 h-5 text-red-600" />
                    Pedidos Recentes
                  </CardTitle>
                  <Link href="/conta/pedidos">
                    <Button variant="ghost" size="sm" className="gap-1">
                      Ver todos
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentOrders.map((order) => (
                      <Link
                        key={order.id}
                        href={`/conta/pedidos/${order.id}`}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                            <ShoppingBag className="w-6 h-6 text-red-600" />
                          </div>
                          <div>
                            <p className="font-medium">{order.id}</p>
                            <p className="text-sm text-gray-500">
                              {new Date(order.date).toLocaleDateString("pt-PT")}{" "}
                              • {order.items} itens
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className={statusColors[order.status]}>
                            {statusLabels[order.status]}
                          </Badge>
                          <p className="font-semibold mt-1">
                            €{order.total.toFixed(2)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <Card className="text-center p-4">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Package className="w-6 h-6 text-red-600" />
                  </div>
                  <p className="text-2xl font-bold">23</p>
                  <p className="text-sm text-gray-500">Pedidos</p>
                </Card>
                <Card className="text-center p-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <TrendingUp className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="text-2xl font-bold">€458</p>
                  <p className="text-sm text-gray-500">Total Gasto</p>
                </Card>
                <Card className="text-center p-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Gift className="w-6 h-6 text-yellow-600" />
                  </div>
                  <p className="text-2xl font-bold">€35</p>
                  <p className="text-sm text-gray-500">Poupado</p>
                </Card>
                <Card className="text-center p-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Star className="w-6 h-6 text-purple-600" />
                  </div>
                  <p className="text-2xl font-bold">8</p>
                  <p className="text-sm text-gray-500">Avaliações</p>
                </Card>
              </div>
            </motion.div>
          </div>

          {/* Sidebar Menu */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="sticky top-24">
                <CardContent className="p-4">
                  <nav className="space-y-1">
                    {menuItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-100 transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-red-100 transition-colors">
                            <item.icon className="w-5 h-5 text-gray-600 group-hover:text-red-600 transition-colors" />
                          </div>
                          <span className="font-medium">{item.label}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {item.badge && (
                            <Badge className="bg-red-100 text-red-600">
                              {item.badge}
                            </Badge>
                          )}
                          <ChevronRight className="w-4 h-4 text-gray-400" />
                        </div>
                      </Link>
                    ))}
                  </nav>
                </CardContent>
              </Card>
            </motion.div>

            {/* Help Card */}
            <Card className="mt-6 bg-gradient-to-br from-red-50 to-orange-50 border-red-100">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-3">🍓</div>
                <h3 className="font-semibold mb-2">Precisa de ajuda?</h3>
                <p className="text-sm text-gray-600 mb-4">
                  A nossa equipa está disponível para o ajudar
                </p>
                <Button
                  variant="outline"
                  className="w-full border-red-200 text-red-600 hover:bg-red-50"
                >
                  Contactar Suporte
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
