"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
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
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  Calendar,
  CheckCircle,
  ChevronRight,
  Clock,
  DollarSign,
  Eye,
  LayoutDashboard,
  LogOut,
  Package,
  RefreshCcw,
  Settings,
  ShoppingCart,
  Star,
  TrendingUp,
  Truck,
  Users,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

// Stats Cards
const stats = [
  {
    title: "Vendas Hoje",
    value: "€2,847",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
    color: "green",
  },
  {
    title: "Pedidos",
    value: "48",
    change: "+8.2%",
    trend: "up",
    icon: ShoppingCart,
    color: "blue",
  },
  {
    title: "Visitantes",
    value: "1,234",
    change: "-3.1%",
    trend: "down",
    icon: Eye,
    color: "purple",
  },
  {
    title: "Conversão",
    value: "3.89%",
    change: "+0.5%",
    trend: "up",
    icon: TrendingUp,
    color: "orange",
  },
];

const recentOrders = [
  {
    id: "GV-2024-001234",
    customer: "João Silva",
    email: "joao@email.com",
    total: 47.5,
    status: "processing",
    date: "2024-01-25T14:30:00",
    items: 3,
  },
  {
    id: "GV-2024-001233",
    customer: "Maria Santos",
    email: "maria@email.com",
    total: 89.9,
    status: "shipped",
    date: "2024-01-25T13:15:00",
    items: 5,
  },
  {
    id: "GV-2024-001232",
    customer: "Pedro Costa",
    email: "pedro@email.com",
    total: 35.0,
    status: "delivered",
    date: "2024-01-25T11:45:00",
    items: 2,
  },
  {
    id: "GV-2024-001231",
    customer: "Ana Ferreira",
    email: "ana@email.com",
    total: 124.5,
    status: "pending",
    date: "2024-01-25T10:20:00",
    items: 7,
  },
  {
    id: "GV-2024-001230",
    customer: "Carlos Rodrigues",
    email: "carlos@email.com",
    total: 56.8,
    status: "processing",
    date: "2024-01-25T09:00:00",
    items: 4,
  },
];

const topProducts = [
  { name: "Morangos Frescos Premium", sales: 156, revenue: 778.44, stock: 234 },
  { name: "Caixa Familiar 2kg", sales: 89, revenue: 1689.11, stock: 67 },
  { name: "Geleia Artesanal", sales: 67, revenue: 502.5, stock: 145 },
  { name: "Morangos Congelados 1kg", sales: 45, revenue: 584.55, stock: 89 },
  { name: "Licor de Morango", sales: 34, revenue: 849.66, stock: 56 },
];

const alerts = [
  {
    type: "warning",
    message: "Stock baixo: Morangos Premium (< 50 unidades)",
    time: "5 min",
  },
  {
    type: "info",
    message: 'Nova avaliação 5★ no produto "Caixa Familiar"',
    time: "15 min",
  },
  {
    type: "success",
    message: "Pedido GV-2024-001233 entregue com sucesso",
    time: "30 min",
  },
  {
    type: "error",
    message: "Pagamento rejeitado no pedido GV-2024-001229",
    time: "1h",
  },
];

const statusConfig: Record<
  string,
  {
    label: string;
    color: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  pending: {
    label: "Pendente",
    color: "bg-yellow-100 text-yellow-700",
    icon: Clock,
  },
  processing: {
    label: "Em Processamento",
    color: "bg-blue-100 text-blue-700",
    icon: RefreshCcw,
  },
  shipped: {
    label: "Enviado",
    color: "bg-purple-100 text-purple-700",
    icon: Truck,
  },
  delivered: {
    label: "Entregue",
    color: "bg-green-100 text-green-700",
    icon: CheckCircle,
  },
};

export default function AdminDashboardPage() {
  const t = useTranslations("admin");
  const [dateRange, setDateRange] = useState("today");

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Bar */}
      <div className="bg-white border-b sticky top-0 z-50">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold text-red-600">🍓 Gota Vermelha</h1>
            <Badge variant="outline">Admin</Badge>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 text-white text-xs rounded-full flex items-center justify-center">
                4
              </span>
            </Button>
            <Button variant="ghost" size="icon">
              <Settings className="w-5 h-5" />
            </Button>
            <div className="h-8 w-8 bg-red-100 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-red-600">A</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r min-h-[calc(100vh-73px)] sticky top-[73px] hidden lg:block">
          <nav className="p-4 space-y-1">
            <Link href="/admin">
              <Button
                variant="secondary"
                className="w-full justify-start gap-2 bg-red-50 text-red-600"
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Button>
            </Link>
            <Link href="/admin/pedidos">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <ShoppingCart className="w-4 h-4" />
                Pedidos
                <Badge className="ml-auto bg-red-600">12</Badge>
              </Button>
            </Link>
            <Link href="/admin/produtos">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <Package className="w-4 h-4" />
                Produtos
              </Button>
            </Link>
            <Link href="/admin/clientes">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <Users className="w-4 h-4" />
                Clientes
              </Button>
            </Link>
            <Link href="/admin/relatorios">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <TrendingUp className="w-4 h-4" />
                Relatórios
              </Button>
            </Link>
            <Link href="/admin/configuracoes">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <Settings className="w-4 h-4" />
                Configurações
              </Button>
            </Link>
          </nav>
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
            <Button
              variant="ghost"
              className="w-full justify-start gap-2 text-gray-500"
            >
              <LogOut className="w-4 h-4" />
              Terminar sessão
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-500">Visão geral do seu negócio</p>
            </div>
            <div className="flex items-center gap-3">
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-40">
                  <Calendar className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Hoje</SelectItem>
                  <SelectItem value="yesterday">Ontem</SelectItem>
                  <SelectItem value="7days">Últimos 7 dias</SelectItem>
                  <SelectItem value="30days">Últimos 30 dias</SelectItem>
                  <SelectItem value="90days">Últimos 90 dias</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <RefreshCcw className="w-4 h-4 mr-2" />
                Atualizar
              </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={cn(
                          "w-10 h-10 rounded-lg flex items-center justify-center",
                          stat.color === "green" && "bg-green-100",
                          stat.color === "blue" && "bg-blue-100",
                          stat.color === "purple" && "bg-purple-100",
                          stat.color === "orange" && "bg-orange-100",
                        )}
                      >
                        <stat.icon
                          className={cn(
                            "w-5 h-5",
                            stat.color === "green" && "text-green-600",
                            stat.color === "blue" && "text-blue-600",
                            stat.color === "purple" && "text-purple-600",
                            stat.color === "orange" && "text-orange-600",
                          )}
                        />
                      </div>
                      <Badge
                        variant="outline"
                        className={cn(
                          stat.trend === "up"
                            ? "text-green-600 border-green-200"
                            : "text-red-600 border-red-200",
                        )}
                      >
                        {stat.trend === "up" ? (
                          <ArrowUpRight className="w-3 h-3 mr-1" />
                        ) : (
                          <ArrowDownRight className="w-3 h-3 mr-1" />
                        )}
                        {stat.change}
                      </Badge>
                    </div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-gray-500">{stat.title}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recent Orders */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Pedidos Recentes</CardTitle>
                  <Link href="/admin/pedidos">
                    <Button variant="ghost" size="sm">
                      Ver todos
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentOrders.map((order) => {
                      const status = statusConfig[order.status];
                      const StatusIcon = status.icon;
                      return (
                        <div
                          key={order.id}
                          className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center border">
                              <ShoppingCart className="w-5 h-5 text-gray-400" />
                            </div>
                            <div>
                              <p className="font-medium">{order.id}</p>
                              <p className="text-sm text-gray-500">
                                {order.customer} · {order.items} itens
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="font-bold">
                                €{order.total.toFixed(2)}
                              </p>
                              <p className="text-xs text-gray-500">
                                {new Date(order.date).toLocaleTimeString(
                                  "pt-PT",
                                  {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  },
                                )}
                              </p>
                            </div>
                            <Badge className={status.color}>
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {status.label}
                            </Badge>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="w-5 h-5" />
                    Alertas
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {alerts.map((alert, index) => (
                      <div
                        key={index}
                        className={cn(
                          "p-3 rounded-lg text-sm",
                          alert.type === "warning" &&
                            "bg-yellow-50 border border-yellow-200",
                          alert.type === "info" &&
                            "bg-blue-50 border border-blue-200",
                          alert.type === "success" &&
                            "bg-green-50 border border-green-200",
                          alert.type === "error" &&
                            "bg-red-50 border border-red-200",
                        )}
                      >
                        <div className="flex items-start gap-2">
                          {alert.type === "warning" && (
                            <AlertCircle className="w-4 h-4 text-yellow-600 mt-0.5" />
                          )}
                          {alert.type === "info" && (
                            <Star className="w-4 h-4 text-blue-600 mt-0.5" />
                          )}
                          {alert.type === "success" && (
                            <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                          )}
                          {alert.type === "error" && (
                            <AlertCircle className="w-4 h-4 text-red-600 mt-0.5" />
                          )}
                          <div className="flex-1">
                            <p
                              className={cn(
                                alert.type === "warning" && "text-yellow-800",
                                alert.type === "info" && "text-blue-800",
                                alert.type === "success" && "text-green-800",
                                alert.type === "error" && "text-red-800",
                              )}
                            >
                              {alert.message}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {alert.time}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Top Products */}
              <Card>
                <CardHeader>
                  <CardTitle>Top Produtos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topProducts.slice(0, 4).map((product, index) => (
                      <div
                        key={product.name}
                        className="flex items-center gap-3"
                      >
                        <span className="text-lg font-bold text-gray-300">
                          #{index + 1}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">
                            {product.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {product.sales} vendas
                          </p>
                        </div>
                        <p className="font-bold text-sm">
                          €{product.revenue.toFixed(0)}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card>
                <CardHeader>
                  <CardTitle>Inventário</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Stock Total</span>
                        <span className="font-medium">1,234 un</span>
                      </div>
                      <Progress value={75} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Stock Baixo</span>
                        <span className="font-medium text-yellow-600">
                          3 produtos
                        </span>
                      </div>
                      <Progress value={15} className="h-2 bg-yellow-100" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Sem Stock</span>
                        <span className="font-medium text-red-600">
                          1 produto
                        </span>
                      </div>
                      <Progress value={5} className="h-2 bg-red-100" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
