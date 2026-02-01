"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ChevronRight,
  CreditCard,
  Download,
  Euro,
  FileText,
  Package,
  Pause,
  Plus,
  RefreshCw,
  Settings,
  ShoppingCart,
  TrendingUp,
  Truck,
  User,
} from "lucide-react";
import { useTranslations } from "next-intl";

// Dados mockados do cliente B2B
const companyData = {
  name: "Restaurante O Mar",
  nif: "B12345678",
  tier: "Gold",
  discount: 20,
  contactName: "Carlos Rodríguez",
  email: "carlos@restaurantomar.com",
  phone: "+34 981 123 456",
  accountManager: "Ana García",
  accountManagerEmail: "ana.garcia@gotavermelha.com",
  paymentTerms: "30 dias",
  creditLimit: 5000,
  creditUsed: 1250,
};

// Estatísticas
const stats = [
  {
    key: "totalPurchased",
    value: "€12.450",
    change: "+15%",
    trend: "up",
    icon: Euro,
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  {
    key: "ordersThisMonth",
    value: "8",
    change: "+2",
    trend: "up",
    icon: ShoppingCart,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  {
    key: "kgPurchased",
    value: "385",
    change: "+45kg",
    trend: "up",
    icon: Package,
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
  {
    key: "totalSavings",
    value: "€2.490",
    change: "20%",
    trend: "up",
    icon: TrendingUp,
    color: "text-red-600",
    bgColor: "bg-red-100",
  },
];

// Pedidos recentes
const recentOrders = [
  {
    id: "B2B-2026-001",
    date: "2026-01-28",
    products: "Morangos Premium 50kg",
    total: 399.5,
    status: "delivered",
    deliveryDate: "2026-01-29",
  },
  {
    id: "B2B-2026-002",
    date: "2026-01-25",
    products: "Morangos Premium 30kg + Congelados 10kg",
    total: 310.0,
    status: "delivered",
    deliveryDate: "2026-01-26",
  },
  {
    id: "B2B-2026-003",
    date: "2026-01-21",
    products: "Morangos Premium 50kg",
    total: 399.5,
    status: "delivered",
    deliveryDate: "2026-01-22",
  },
  {
    id: "B2B-2026-004",
    date: "2026-01-18",
    products: "Morangos Premium 25kg",
    total: 212.25,
    status: "delivered",
    deliveryDate: "2026-01-19",
  },
];

// Próximas entregas programadas
const scheduledDeliveries = [
  {
    id: "DEL-001",
    date: "2026-02-01",
    time: "09:00-12:00",
    products: "Morangos Premium 50kg",
    status: "scheduled",
  },
  {
    id: "DEL-002",
    date: "2026-02-08",
    time: "09:00-12:00",
    products: "Morangos Premium 50kg",
    status: "scheduled",
  },
  {
    id: "DEL-003",
    date: "2026-02-15",
    time: "09:00-12:00",
    products: "Morangos Premium 50kg",
    status: "scheduled",
  },
];

// Faturas pendentes
const pendingInvoices = [
  {
    id: "FAT-2026-012",
    date: "2026-01-15",
    dueDate: "2026-02-15",
    amount: 1250.0,
    status: "pending",
  },
];

const statusColors: Record<string, string> = {
  delivered: "bg-green-100 text-green-700",
  processing: "bg-blue-100 text-blue-700",
  scheduled: "bg-purple-100 text-purple-700",
  pending: "bg-yellow-100 text-yellow-700",
  paid: "bg-green-100 text-green-700",
};

export default function B2BDashboardPage() {
  const t = useTranslations("b2bDashboard");

  const statusLabels: Record<string, string> = {
    delivered: t("delivered"),
    processing: t("processing"),
    scheduled: t("scheduled"),
    pending: "Pendente",
    paid: "Pago",
  };

  // Translated stats
  const translatedStats = stats.map((stat) => ({
    ...stat,
    title: t(stat.key),
  }));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-gray-700">
              Início
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/b2b" className="hover:text-gray-700">
              B2B
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Dashboard</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-gray-900">
                  {companyData.name}
                </h1>
                <Badge className="bg-yellow-100 text-yellow-700">
                  {companyData.tier}
                </Badge>
              </div>
              <p className="text-gray-500">
                {t("nif")}: {companyData.nif} • {t("discount")}:{" "}
                {companyData.discount}%
              </p>
            </div>

            <div className="flex gap-3">
              <Button variant="outline">
                <Settings className="w-4 h-4 mr-2" />
                {t("settings")}
              </Button>
              <Button className="bg-red-600 hover:bg-red-700">
                <Plus className="w-4 h-4 mr-2" />
                {t("newOrder")}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {translatedStats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={cn("p-3 rounded-lg", stat.bgColor)}>
                      <stat.icon className={cn("w-5 h-5", stat.color)} />
                    </div>
                    <div
                      className={cn(
                        "flex items-center text-sm font-medium",
                        stat.trend === "up" ? "text-green-600" : "text-red-600",
                      )}
                    >
                      {stat.change}
                      {stat.trend === "up" ? (
                        <ArrowUpRight className="w-4 h-4 ml-1" />
                      ) : (
                        <ArrowDownRight className="w-4 h-4 ml-1" />
                      )}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {stat.value}
                  </h3>
                  <p className="text-sm text-gray-500">{stat.title}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Coluna Principal */}
          <div className="lg:col-span-2 space-y-8">
            {/* Pedidos Recentes */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  {t("recentOrders")}
                </CardTitle>
                <Button variant="ghost" size="sm">
                  {t("viewAll")}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{t("order")}</TableHead>
                      <TableHead>{t("products")}</TableHead>
                      <TableHead>{t("total")}</TableHead>
                      <TableHead>{t("status")}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentOrders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{order.id}</p>
                            <p className="text-xs text-gray-500">
                              {order.date}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell className="max-w-[200px] truncate">
                          {order.products}
                        </TableCell>
                        <TableCell className="font-medium">
                          €{order.total.toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <Badge className={statusColors[order.status]}>
                            {statusLabels[order.status]}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Entregas Programadas */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Truck className="w-5 h-5" />
                  {t("scheduledDeliveries")}
                </CardTitle>
                <Button variant="ghost" size="sm">
                  {t("manageDeliveries")}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {scheduledDeliveries.map((delivery) => (
                    <div
                      key={delivery.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                          <Calendar className="w-6 h-6 text-purple-600" />
                        </div>
                        <div>
                          <p className="font-medium">{delivery.date}</p>
                          <p className="text-sm text-gray-500">
                            {delivery.time} • {delivery.products}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Pause className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          Editar
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 p-4 border-2 border-dashed border-gray-200 rounded-lg text-center">
                  <Button variant="outline">
                    <Plus className="w-4 h-4 mr-2" />
                    {t("scheduleNew")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Gestor de Conta */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {t("accountManager")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <p className="font-medium">{companyData.accountManager}</p>
                    <p className="text-sm text-gray-500">
                      {companyData.accountManagerEmail}
                    </p>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  {t("contactManager")}
                </Button>
              </CardContent>
            </Card>

            {/* Crédito */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <CreditCard className="w-4 h-4" />
                  {t("creditLine")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-500">{t("used")}</span>
                      <span className="font-medium">
                        €{companyData.creditUsed.toLocaleString()} / €
                        {companyData.creditLimit.toLocaleString()}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-red-500 rounded-full"
                        style={{
                          width: `${(companyData.creditUsed / companyData.creditLimit) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                  <div className="text-sm text-gray-500">
                    <p>
                      {t("paymentTerms")}: {companyData.paymentTerms}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Faturas Pendentes */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  {t("pendingInvoices")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {pendingInvoices.length > 0 ? (
                  <div className="space-y-3">
                    {pendingInvoices.map((invoice) => (
                      <div
                        key={invoice.id}
                        className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg"
                      >
                        <div>
                          <p className="font-medium text-sm">{invoice.id}</p>
                          <p className="text-xs text-gray-500">
                            {t("dueDate")}: {invoice.dueDate}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">
                            €{invoice.amount.toFixed(2)}
                          </p>
                          <Button
                            variant="link"
                            size="sm"
                            className="h-auto p-0"
                          >
                            <Download className="w-3 h-3 mr-1" />
                            PDF
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 text-center py-4">
                    {t("noPendingInvoices")}
                  </p>
                )}
                <Separator className="my-4" />
                <Button variant="outline" className="w-full">
                  {t("viewAllInvoices")}
                </Button>
              </CardContent>
            </Card>

            {/* Ações Rápidas */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">{t("quickActions")}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  {t("repeatLastOrder")}
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Download className="w-4 h-4 mr-2" />
                  {t("exportHistory")}
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="w-4 h-4 mr-2" />
                  {t("requestQuote")}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
