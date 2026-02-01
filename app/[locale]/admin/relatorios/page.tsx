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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  BarChart3,
  Bell,
  Calendar,
  Download,
  Euro,
  LayoutDashboard,
  LineChart,
  MapPin,
  Package,
  PieChart,
  Repeat,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

// Dados mockados para relatórios
const salesData = {
  today: { value: 2847, change: 12.5 },
  week: { value: 18450, change: 8.2 },
  month: { value: 67890, change: -2.3 },
  year: { value: 458720, change: 15.7 },
};

const topProducts = [
  { name: "Morangos Frescos Premium", sales: 156, revenue: 778.44, growth: 12 },
  { name: "Caixa Familiar 2kg", sales: 89, revenue: 1689.11, growth: 8 },
  {
    name: "Geleia de Morango Artesanal",
    sales: 67,
    revenue: 502.5,
    growth: -3,
  },
  { name: "Licor de Morango Premium", sales: 45, revenue: 1124.55, growth: 23 },
  { name: "Pack Degustação", sales: 34, revenue: 1190.0, growth: 5 },
];

const topRegions = [
  {
    name: "Santiago de Compostela",
    orders: 234,
    revenue: 8456,
    percentage: 35,
  },
  { name: "A Coruña", orders: 189, revenue: 6234, percentage: 28 },
  { name: "Vigo", orders: 156, revenue: 5123, percentage: 22 },
  { name: "Ourense", orders: 67, revenue: 2345, percentage: 10 },
  { name: "Lugo", orders: 45, revenue: 1567, percentage: 5 },
];

const customerMetrics = {
  newCustomers: { value: 127, change: 18 },
  returningCustomers: { value: 456, change: 5 },
  avgOrderValue: { value: 42.5, change: 7.2 },
  customerLifetimeValue: { value: 234.8, change: 12.4 },
};

const orderMetrics = {
  total: 234,
  pending: 12,
  processing: 8,
  shipped: 23,
  delivered: 189,
  cancelled: 2,
};

export default function AdminReportsPage() {
  const t = useTranslations("admin");
  const [dateRange, setDateRange] = useState("month");
  const [activeTab, setActiveTab] = useState("overview");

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
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r min-h-[calc(100vh-73px)] sticky top-[73px] hidden lg:block">
          <nav className="p-4 space-y-1">
            <Link href="/admin">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Button>
            </Link>
            <Link href="/admin/pedidos">
              <Button variant="ghost" className="w-full justify-start gap-2">
                <ShoppingCart className="w-4 h-4" />
                Pedidos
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
              <Button
                variant="secondary"
                className="w-full justify-start gap-2 bg-red-50 text-red-600"
              >
                <BarChart3 className="w-4 h-4" />
                Relatórios
              </Button>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Relatórios</h1>
              <p className="text-gray-500">Análise de vendas e desempenho</p>
            </div>
            <div className="flex items-center gap-3">
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-48">
                  <Calendar className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Hoje</SelectItem>
                  <SelectItem value="week">Esta semana</SelectItem>
                  <SelectItem value="month">Este mês</SelectItem>
                  <SelectItem value="quarter">Este trimestre</SelectItem>
                  <SelectItem value="year">Este ano</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Exportar
              </Button>
            </div>
          </div>

          {/* Tabs */}
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="space-y-6"
          >
            <TabsList>
              <TabsTrigger value="overview" className="gap-2">
                <BarChart3 className="w-4 h-4" />
                Visão Geral
              </TabsTrigger>
              <TabsTrigger value="sales" className="gap-2">
                <LineChart className="w-4 h-4" />
                Vendas
              </TabsTrigger>
              <TabsTrigger value="products" className="gap-2">
                <Package className="w-4 h-4" />
                Produtos
              </TabsTrigger>
              <TabsTrigger value="customers" className="gap-2">
                <Users className="w-4 h-4" />
                Clientes
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview">
              {/* Sales Summary */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-500">Hoje</span>
                      <Badge
                        className={cn(
                          "text-xs",
                          salesData.today.change >= 0
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700",
                        )}
                      >
                        {salesData.today.change >= 0 ? "+" : ""}
                        {salesData.today.change}%
                      </Badge>
                    </div>
                    <p className="text-2xl font-bold">
                      €{salesData.today.value.toLocaleString()}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-500">Semana</span>
                      <Badge
                        className={cn(
                          "text-xs",
                          salesData.week.change >= 0
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700",
                        )}
                      >
                        {salesData.week.change >= 0 ? "+" : ""}
                        {salesData.week.change}%
                      </Badge>
                    </div>
                    <p className="text-2xl font-bold">
                      €{salesData.week.value.toLocaleString()}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-500">Mês</span>
                      <Badge
                        className={cn(
                          "text-xs",
                          salesData.month.change >= 0
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700",
                        )}
                      >
                        {salesData.month.change >= 0 ? "+" : ""}
                        {salesData.month.change}%
                      </Badge>
                    </div>
                    <p className="text-2xl font-bold">
                      €{salesData.month.value.toLocaleString()}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-500">Ano</span>
                      <Badge
                        className={cn(
                          "text-xs",
                          salesData.year.change >= 0
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700",
                        )}
                      >
                        {salesData.year.change >= 0 ? "+" : ""}
                        {salesData.year.change}%
                      </Badge>
                    </div>
                    <p className="text-2xl font-bold">
                      €{salesData.year.value.toLocaleString()}
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                {/* Sales Chart Placeholder */}
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <LineChart className="w-5 h-5" />
                      Evolução de Vendas
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 bg-gradient-to-br from-red-50 to-white rounded-lg flex items-center justify-center">
                      <div className="text-center text-gray-400">
                        <LineChart className="w-16 h-16 mx-auto mb-2 opacity-50" />
                        <p>Gráfico de vendas</p>
                        <p className="text-sm">
                          (Integrar com biblioteca de gráficos)
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Order Status */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ShoppingBag className="w-5 h-5" />
                      Estado dos Pedidos
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Pendentes</span>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">
                          {orderMetrics.pending}
                        </span>
                        <Badge className="bg-yellow-100 text-yellow-700 text-xs">
                          {Math.round(
                            (orderMetrics.pending / orderMetrics.total) * 100,
                          )}
                          %
                        </Badge>
                      </div>
                    </div>
                    <Progress
                      value={(orderMetrics.pending / orderMetrics.total) * 100}
                      className="h-2"
                    />

                    <div className="flex items-center justify-between">
                      <span className="text-sm">Em processamento</span>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">
                          {orderMetrics.processing}
                        </span>
                        <Badge className="bg-blue-100 text-blue-700 text-xs">
                          {Math.round(
                            (orderMetrics.processing / orderMetrics.total) *
                              100,
                          )}
                          %
                        </Badge>
                      </div>
                    </div>
                    <Progress
                      value={
                        (orderMetrics.processing / orderMetrics.total) * 100
                      }
                      className="h-2 [&>div]:bg-blue-500"
                    />

                    <div className="flex items-center justify-between">
                      <span className="text-sm">Enviados</span>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">
                          {orderMetrics.shipped}
                        </span>
                        <Badge className="bg-purple-100 text-purple-700 text-xs">
                          {Math.round(
                            (orderMetrics.shipped / orderMetrics.total) * 100,
                          )}
                          %
                        </Badge>
                      </div>
                    </div>
                    <Progress
                      value={(orderMetrics.shipped / orderMetrics.total) * 100}
                      className="h-2 [&>div]:bg-purple-500"
                    />

                    <div className="flex items-center justify-between">
                      <span className="text-sm">Entregues</span>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">
                          {orderMetrics.delivered}
                        </span>
                        <Badge className="bg-green-100 text-green-700 text-xs">
                          {Math.round(
                            (orderMetrics.delivered / orderMetrics.total) * 100,
                          )}
                          %
                        </Badge>
                      </div>
                    </div>
                    <Progress
                      value={
                        (orderMetrics.delivered / orderMetrics.total) * 100
                      }
                      className="h-2 [&>div]:bg-green-500"
                    />
                  </CardContent>
                </Card>

                {/* Top Regions */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="w-5 h-5" />
                      Top Regiões
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {topRegions.map((region, index) => (
                      <div
                        key={region.name}
                        className="flex items-center gap-3"
                      >
                        <div
                          className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold",
                            index === 0 && "bg-yellow-100 text-yellow-700",
                            index === 1 && "bg-gray-100 text-gray-700",
                            index === 2 && "bg-amber-100 text-amber-700",
                            index > 2 && "bg-gray-50 text-gray-500",
                          )}
                        >
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm">{region.name}</p>
                          <p className="text-xs text-gray-500">
                            {region.orders} pedidos
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">
                            €{region.revenue.toLocaleString()}
                          </p>
                          <p className="text-xs text-gray-500">
                            {region.percentage}%
                          </p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Sales Tab */}
            <TabsContent value="sales">
              <div className="grid md:grid-cols-4 gap-4 mb-6">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <Euro className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Receita Total</p>
                        <p className="text-2xl font-bold">€67,890</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <ShoppingCart className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Total Pedidos</p>
                        <p className="text-2xl font-bold">1,234</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <Target className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Valor Médio</p>
                        <p className="text-2xl font-bold">€42.50</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-yellow-100 rounded-lg">
                        <TrendingUp className="w-5 h-5 text-yellow-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Conversão</p>
                        <p className="text-2xl font-bold">3.89%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Vendas por Período</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80 bg-gradient-to-br from-blue-50 to-white rounded-lg flex items-center justify-center">
                    <div className="text-center text-gray-400">
                      <BarChart3 className="w-16 h-16 mx-auto mb-2 opacity-50" />
                      <p>Gráfico de barras comparativo</p>
                      <p className="text-sm">
                        (Integrar com Recharts ou Chart.js)
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Products Tab */}
            <TabsContent value="products">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="w-5 h-5" />
                      Top Produtos
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {topProducts.map((product, index) => (
                      <div
                        key={product.name}
                        className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                      >
                        <div
                          className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold",
                            index === 0 && "bg-yellow-100 text-yellow-700",
                            index === 1 && "bg-gray-200 text-gray-700",
                            index === 2 && "bg-amber-100 text-amber-700",
                            index > 2 && "bg-gray-100 text-gray-500",
                          )}
                        >
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm">{product.name}</p>
                          <p className="text-xs text-gray-500">
                            {product.sales} vendidos
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">
                            €{product.revenue.toFixed(2)}
                          </p>
                          <div
                            className={cn(
                              "flex items-center text-xs",
                              product.growth >= 0
                                ? "text-green-600"
                                : "text-red-600",
                            )}
                          >
                            {product.growth >= 0 ? (
                              <ArrowUpRight className="w-3 h-3" />
                            ) : (
                              <ArrowDownRight className="w-3 h-3" />
                            )}
                            {Math.abs(product.growth)}%
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <PieChart className="w-5 h-5" />
                      Vendas por Categoria
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 bg-gradient-to-br from-purple-50 to-white rounded-lg flex items-center justify-center mb-4">
                      <div className="text-center text-gray-400">
                        <PieChart className="w-16 h-16 mx-auto mb-2 opacity-50" />
                        <p>Gráfico de pizza</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <span className="text-sm">Frescos (45%)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <span className="text-sm">Derivados (25%)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-sm">Packs (15%)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <span className="text-sm">Outros (15%)</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Customers Tab */}
            <TabsContent value="customers">
              <div className="grid md:grid-cols-4 gap-4 mb-6">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <Users className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Novos Clientes</p>
                        <div className="flex items-center gap-2">
                          <p className="text-2xl font-bold">
                            {customerMetrics.newCustomers.value}
                          </p>
                          <Badge className="bg-green-100 text-green-700 text-xs">
                            +{customerMetrics.newCustomers.change}%
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Repeat className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Recorrentes</p>
                        <div className="flex items-center gap-2">
                          <p className="text-2xl font-bold">
                            {customerMetrics.returningCustomers.value}
                          </p>
                          <Badge className="bg-green-100 text-green-700 text-xs">
                            +{customerMetrics.returningCustomers.change}%
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <ShoppingBag className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Valor Médio</p>
                        <div className="flex items-center gap-2">
                          <p className="text-2xl font-bold">
                            €{customerMetrics.avgOrderValue.value}
                          </p>
                          <Badge className="bg-green-100 text-green-700 text-xs">
                            +{customerMetrics.avgOrderValue.change}%
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-yellow-100 rounded-lg">
                        <TrendingUp className="w-5 h-5 text-yellow-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">LTV</p>
                        <div className="flex items-center gap-2">
                          <p className="text-2xl font-bold">
                            €{customerMetrics.customerLifetimeValue.value}
                          </p>
                          <Badge className="bg-green-100 text-green-700 text-xs">
                            +{customerMetrics.customerLifetimeValue.change}%
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Aquisição de Clientes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 bg-gradient-to-br from-green-50 to-white rounded-lg flex items-center justify-center">
                      <div className="text-center text-gray-400">
                        <LineChart className="w-16 h-16 mx-auto mb-2 opacity-50" />
                        <p>Gráfico de crescimento</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Segmentação por Nível</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                        <span>Platina</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">45</span>
                        <span className="text-sm text-gray-500">(5%)</span>
                      </div>
                    </div>
                    <Progress value={5} className="h-2 [&>div]:bg-purple-500" />

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <span>Ouro</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">156</span>
                        <span className="text-sm text-gray-500">(18%)</span>
                      </div>
                    </div>
                    <Progress
                      value={18}
                      className="h-2 [&>div]:bg-yellow-500"
                    />

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                        <span>Prata</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">298</span>
                        <span className="text-sm text-gray-500">(34%)</span>
                      </div>
                    </div>
                    <Progress value={34} className="h-2 [&>div]:bg-gray-400" />

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-amber-600 rounded-full"></div>
                        <span>Bronze</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">378</span>
                        <span className="text-sm text-gray-500">(43%)</span>
                      </div>
                    </div>
                    <Progress value={43} className="h-2 [&>div]:bg-amber-600" />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}
