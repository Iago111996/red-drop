"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Download,
  Eye,
  Filter,
  Package,
  RotateCcw,
  Search,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
import { useState } from "react";

// Dados mockados
const orders = [
  {
    id: "GV-2024-001256",
    date: "2024-01-26",
    status: "processing",
    total: 32.5,
    items: [
      { name: "Fresas Frescas 500g", quantity: 2, price: 7.5 },
      { name: "Geleia Artesanal 250g", quantity: 1, price: 5.0 },
      { name: "Fresas Congeladas 500g", quantity: 2, price: 5.5 },
    ],
    deliveryDate: "2024-01-28",
    deliverySlot: "9h-13h",
    paymentMethod: "Cartão de Crédito",
  },
  {
    id: "GV-2024-001234",
    date: "2024-01-25",
    status: "shipped",
    total: 25.5,
    items: [
      { name: "Fresas Frescas 1kg", quantity: 1, price: 14.0 },
      { name: "Geleia Premium 400g", quantity: 1, price: 7.5 },
      { name: "Fresas Frescas 250g", quantity: 1, price: 4.0 },
    ],
    deliveryDate: "2024-01-27",
    deliverySlot: "15h-19h",
    paymentMethod: "Bizum",
    trackingNumber: "MRW123456789",
  },
  {
    id: "GV-2024-001198",
    date: "2024-01-18",
    status: "delivered",
    total: 18.0,
    items: [
      { name: "Fresas Frescas 500g", quantity: 2, price: 7.5 },
      { name: "Fresas Frescas 250g", quantity: 1, price: 3.0 },
    ],
    deliveryDate: "2024-01-20",
    deliverySlot: "9h-13h",
    paymentMethod: "Cartão de Crédito",
  },
  {
    id: "GV-2024-001156",
    date: "2024-01-10",
    status: "delivered",
    total: 45.0,
    items: [
      { name: "Pack Família", quantity: 1, price: 25.0 },
      { name: "Fresas Frescas 1kg", quantity: 1, price: 14.0 },
      { name: "Geleia Artesanal 250g", quantity: 1, price: 5.0 },
    ],
    deliveryDate: "2024-01-12",
    deliverySlot: "15h-19h",
    paymentMethod: "PayPal",
  },
  {
    id: "GV-2024-001089",
    date: "2024-01-05",
    status: "cancelled",
    total: 12.0,
    items: [
      { name: "Fresas Frescas 500g", quantity: 1, price: 7.5 },
      { name: "Fresas Frescas 250g", quantity: 1, price: 4.0 },
    ],
    cancelReason: "Pedido cancelado pelo cliente",
  },
];

const statusConfig: Record<
  string,
  { color: string; icon: typeof Clock; label: string }
> = {
  pending: {
    color: "bg-yellow-100 text-yellow-800",
    icon: Clock,
    label: "Pendente",
  },
  processing: {
    color: "bg-blue-100 text-blue-800",
    icon: Package,
    label: "Em preparação",
  },
  shipped: {
    color: "bg-purple-100 text-purple-800",
    icon: Truck,
    label: "Enviado",
  },
  delivered: {
    color: "bg-green-100 text-green-800",
    icon: Check,
    label: "Entregue",
  },
  cancelled: { color: "bg-red-100 text-red-800", icon: X, label: "Cancelado" },
};

export default function OrdersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch = order.id
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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
            <span className="text-gray-900">Os Meus Pedidos</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Package className="w-6 h-6 text-red-600" />
                Os Meus Pedidos
              </h1>
              <p className="text-gray-500">{orders.length} pedidos no total</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Buscar por número do pedido..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filtrar por estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os estados</SelectItem>
              <SelectItem value="pending">Pendente</SelectItem>
              <SelectItem value="processing">Em preparação</SelectItem>
              <SelectItem value="shipped">Enviado</SelectItem>
              <SelectItem value="delivered">Entregue</SelectItem>
              <SelectItem value="cancelled">Cancelado</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.length === 0 ? (
            <Card className="p-12 text-center">
              <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Nenhum pedido encontrado
              </h3>
              <p className="text-gray-500 mb-4">
                Tente ajustar os filtros ou fazer uma nova busca
              </p>
              <Link href="/shop/produtos">
                <Button className="bg-red-600 hover:bg-red-700">
                  Ver Produtos
                </Button>
              </Link>
            </Card>
          ) : (
            filteredOrders.map((order, index) => {
              const status = statusConfig[order.status];
              const StatusIcon = status.icon;
              const isExpanded = expandedOrder === order.id;

              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card
                    className={cn(
                      "overflow-hidden transition-shadow",
                      isExpanded && "shadow-lg",
                    )}
                  >
                    {/* Order Header */}
                    <div
                      className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
                      onClick={() =>
                        setExpandedOrder(isExpanded ? null : order.id)
                      }
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                            <StatusIcon className="w-6 h-6 text-red-600" />
                          </div>
                          <div>
                            <p className="font-semibold text-lg">{order.id}</p>
                            <p className="text-sm text-gray-500">
                              {new Date(order.date).toLocaleDateString(
                                "pt-PT",
                                {
                                  day: "numeric",
                                  month: "long",
                                  year: "numeric",
                                },
                              )}
                              {" • "}
                              {order.items.length} itens
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <Badge className={status.color}>{status.label}</Badge>
                          <p className="text-xl font-bold">
                            €{order.total.toFixed(2)}
                          </p>
                          <ChevronRight
                            className={cn(
                              "w-5 h-5 text-gray-400 transition-transform",
                              isExpanded && "rotate-90",
                            )}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Order Details (Expanded) */}
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="border-t bg-gray-50"
                      >
                        <div className="p-6 space-y-6">
                          {/* Progress Timeline */}
                          {order.status !== "cancelled" && (
                            <div className="flex items-center justify-between">
                              {[
                                "pending",
                                "processing",
                                "shipped",
                                "delivered",
                              ].map((step, i) => {
                                const stepStatus = statusConfig[step];
                                const StepIcon = stepStatus.icon;
                                const isCompleted =
                                  [
                                    "pending",
                                    "processing",
                                    "shipped",
                                    "delivered",
                                  ].indexOf(order.status) >= i;
                                const isCurrent = order.status === step;

                                return (
                                  <div
                                    key={step}
                                    className="flex flex-col items-center relative"
                                  >
                                    <div
                                      className={cn(
                                        "w-10 h-10 rounded-full flex items-center justify-center z-10",
                                        isCompleted
                                          ? "bg-green-500 text-white"
                                          : "bg-gray-200 text-gray-400",
                                        isCurrent && "ring-4 ring-green-100",
                                      )}
                                    >
                                      {isCompleted ? (
                                        <Check className="w-5 h-5" />
                                      ) : (
                                        <StepIcon className="w-5 h-5" />
                                      )}
                                    </div>
                                    <span
                                      className={cn(
                                        "text-xs mt-2",
                                        isCompleted
                                          ? "text-green-600 font-medium"
                                          : "text-gray-400",
                                      )}
                                    >
                                      {stepStatus.label}
                                    </span>
                                    {i < 3 && (
                                      <div
                                        className={cn(
                                          "absolute top-5 left-full w-full h-0.5 -translate-y-1/2",
                                          isCompleted
                                            ? "bg-green-500"
                                            : "bg-gray-200",
                                        )}
                                        style={{ width: "100%", left: "50%" }}
                                      />
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          {/* Items */}
                          <div>
                            <h4 className="font-semibold mb-3">Produtos</h4>
                            <div className="space-y-2">
                              {order.items.map((item, i) => (
                                <div
                                  key={i}
                                  className="flex items-center justify-between py-2 border-b last:border-0"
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
                                  <p className="font-semibold">
                                    €{(item.price * item.quantity).toFixed(2)}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Delivery Info */}
                          {order.deliveryDate && (
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm text-gray-500">
                                  Data de Entrega
                                </p>
                                <p className="font-medium flex items-center gap-2">
                                  <Calendar className="w-4 h-4 text-gray-400" />
                                  {new Date(
                                    order.deliveryDate,
                                  ).toLocaleDateString("pt-PT")}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Horário</p>
                                <p className="font-medium flex items-center gap-2">
                                  <Clock className="w-4 h-4 text-gray-400" />
                                  {order.deliverySlot}
                                </p>
                              </div>
                            </div>
                          )}

                          {/* Tracking */}
                          {order.trackingNumber && (
                            <div className="p-4 bg-blue-50 rounded-xl">
                              <p className="text-sm text-blue-600 font-medium mb-1">
                                Número de Rastreio
                              </p>
                              <p className="font-mono text-blue-800">
                                {order.trackingNumber}
                              </p>
                            </div>
                          )}

                          {/* Cancel Reason */}
                          {order.cancelReason && (
                            <div className="p-4 bg-red-50 rounded-xl">
                              <p className="text-sm text-red-600 font-medium mb-1">
                                Motivo do Cancelamento
                              </p>
                              <p className="text-red-800">
                                {order.cancelReason}
                              </p>
                            </div>
                          )}

                          {/* Actions */}
                          <div className="flex flex-wrap gap-3">
                            <Button
                              variant="outline"
                              size="sm"
                              className="gap-2"
                            >
                              <Eye className="w-4 h-4" />
                              Ver Detalhes
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="gap-2"
                            >
                              <Download className="w-4 h-4" />
                              Download Fatura
                            </Button>
                            {order.status === "delivered" && (
                              <Button
                                variant="outline"
                                size="sm"
                                className="gap-2"
                              >
                                <RotateCcw className="w-4 h-4" />
                                Repetir Pedido
                              </Button>
                            )}
                            {order.status === "delivered" && (
                              <Link href={`/conta/pedidos/${order.id}/avaliar`}>
                                <Button
                                  size="sm"
                                  className="gap-2 bg-yellow-500 hover:bg-yellow-600"
                                >
                                  ⭐ Avaliar Pedido
                                </Button>
                              </Link>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </Card>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
