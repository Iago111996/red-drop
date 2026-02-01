"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import {
  ArrowUpDown,
  Bell,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  FileText,
  LayoutDashboard,
  Mail,
  MoreHorizontal,
  Package,
  Phone,
  Printer,
  RefreshCw,
  Search,
  Settings,
  ShoppingCart,
  Truck,
  Users,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

// Pedidos mockados
const orders = [
  {
    id: "GV-2024-001248",
    customer: {
      name: "Maria García López",
      email: "maria@email.com",
      phone: "+34 612 345 678",
    },
    date: "2024-01-15T10:30:00",
    status: "pending",
    paymentStatus: "paid",
    paymentMethod: "card",
    items: [
      { name: "Morangos Frescos Premium", quantity: 2, price: 4.99 },
      { name: "Caixa Familiar 2kg", quantity: 1, price: 18.99 },
    ],
    subtotal: 28.97,
    shipping: 3.99,
    discount: 0,
    total: 32.96,
    address: {
      street: "Rúa do Franco, 24",
      city: "Santiago de Compostela",
      postalCode: "15705",
      province: "A Coruña",
    },
    notes: "",
  },
  {
    id: "GV-2024-001247",
    customer: {
      name: "Carlos Rodríguez Fernández",
      email: "carlos@email.com",
      phone: "+34 678 901 234",
    },
    date: "2024-01-15T09:15:00",
    status: "processing",
    paymentStatus: "paid",
    paymentMethod: "paypal",
    items: [{ name: "Pack Degustação", quantity: 1, price: 35.0 }],
    subtotal: 35.0,
    shipping: 0,
    discount: 3.5,
    total: 31.5,
    address: {
      street: "Av. de Vigo, 156",
      city: "Vigo",
      postalCode: "36207",
      province: "Pontevedra",
    },
    notes: "Entregar pela manhã, se possível antes das 12h.",
  },
  {
    id: "GV-2024-001246",
    customer: {
      name: "Ana Martínez Silva",
      email: "ana.m@email.com",
      phone: "+34 654 321 098",
    },
    date: "2024-01-14T16:45:00",
    status: "shipped",
    paymentStatus: "paid",
    paymentMethod: "card",
    items: [
      { name: "Geleia de Morango Artesanal", quantity: 3, price: 7.5 },
      { name: "Licor de Morango Premium", quantity: 2, price: 24.99 },
    ],
    subtotal: 72.48,
    shipping: 0,
    discount: 7.25,
    total: 65.23,
    address: {
      street: "Rúa Real, 45",
      city: "A Coruña",
      postalCode: "15003",
      province: "A Coruña",
    },
    notes: "",
  },
  {
    id: "GV-2024-001245",
    customer: {
      name: "Pedro Gómez Torres",
      email: "pedro.g@email.com",
      phone: "+34 612 789 456",
    },
    date: "2024-01-14T11:20:00",
    status: "delivered",
    paymentStatus: "paid",
    paymentMethod: "transfer",
    items: [{ name: "Morangos Frescos Premium", quantity: 5, price: 4.99 }],
    subtotal: 24.95,
    shipping: 3.99,
    discount: 0,
    total: 28.94,
    address: {
      street: "Rúa Progreso, 78",
      city: "Ourense",
      postalCode: "32003",
      province: "Ourense",
    },
    notes: "",
  },
  {
    id: "GV-2024-001244",
    customer: {
      name: "Laura Pérez Díaz",
      email: "laura.p@email.com",
      phone: "+34 698 765 432",
    },
    date: "2024-01-13T14:00:00",
    status: "cancelled",
    paymentStatus: "refunded",
    paymentMethod: "card",
    items: [{ name: "Morangos Congelados 1kg", quantity: 2, price: 12.99 }],
    subtotal: 25.98,
    shipping: 3.99,
    discount: 0,
    total: 29.97,
    address: {
      street: "Av. de Lugo, 234",
      city: "Lugo",
      postalCode: "27002",
      province: "Lugo",
    },
    notes: "Produto esgotado - cliente solicitou cancelamento.",
  },
];

const statusConfig = {
  pending: {
    label: "Pendente",
    color: "bg-yellow-100 text-yellow-700",
    icon: Clock,
  },
  processing: {
    label: "Em processamento",
    color: "bg-blue-100 text-blue-700",
    icon: RefreshCw,
  },
  shipped: {
    label: "Enviado",
    color: "bg-purple-100 text-purple-700",
    icon: Truck,
  },
  delivered: {
    label: "Entregue",
    color: "bg-green-100 text-green-700",
    icon: Check,
  },
  cancelled: {
    label: "Cancelado",
    color: "bg-red-100 text-red-700",
    icon: X,
  },
};

const paymentStatusConfig = {
  pending: { label: "Pendente", color: "bg-yellow-100 text-yellow-700" },
  paid: { label: "Pago", color: "bg-green-100 text-green-700" },
  refunded: { label: "Reembolsado", color: "bg-gray-100 text-gray-700" },
  failed: { label: "Falhado", color: "bg-red-100 text-red-700" },
};

export default function AdminOrdersPage() {
  const t = useTranslations("admin");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<(typeof orders)[0] | null>(
    null,
  );
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isStatusDialogOpen, setIsStatusDialogOpen] = useState(false);
  const [newStatus, setNewStatus] = useState("");

  // Filtrar pedidos
  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Estatísticas
  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    processing: orders.filter((o) => o.status === "processing").length,
    shipped: orders.filter((o) => o.status === "shipped").length,
    delivered: orders.filter((o) => o.status === "delivered").length,
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-PT", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const openOrderDetail = (order: (typeof orders)[0]) => {
    setSelectedOrder(order);
    setIsDetailOpen(true);
  };

  const openStatusDialog = (order: (typeof orders)[0]) => {
    setSelectedOrder(order);
    setNewStatus(order.status);
    setIsStatusDialogOpen(true);
  };

  const handleUpdateStatus = () => {
    // Lógica para atualizar status
    setIsStatusDialogOpen(false);
  };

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
              <Button
                variant="secondary"
                className="w-full justify-start gap-2 bg-red-50 text-red-600"
              >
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
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Pedidos</h1>
              <p className="text-gray-500">
                {filteredOrders.length} pedidos encontrados
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline">
                <FileText className="w-4 h-4 mr-2" />
                Exportar
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            <Card
              className={cn(
                "cursor-pointer transition-all hover:shadow-md",
                statusFilter === "all" && "ring-2 ring-red-500",
              )}
              onClick={() => setStatusFilter("all")}
            >
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-gray-900">
                  {stats.total}
                </p>
                <p className="text-sm text-gray-500">Total</p>
              </CardContent>
            </Card>
            <Card
              className={cn(
                "cursor-pointer transition-all hover:shadow-md",
                statusFilter === "pending" && "ring-2 ring-yellow-500",
              )}
              onClick={() => setStatusFilter("pending")}
            >
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-yellow-600">
                  {stats.pending}
                </p>
                <p className="text-sm text-gray-500">Pendentes</p>
              </CardContent>
            </Card>
            <Card
              className={cn(
                "cursor-pointer transition-all hover:shadow-md",
                statusFilter === "processing" && "ring-2 ring-blue-500",
              )}
              onClick={() => setStatusFilter("processing")}
            >
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-blue-600">
                  {stats.processing}
                </p>
                <p className="text-sm text-gray-500">Em processo</p>
              </CardContent>
            </Card>
            <Card
              className={cn(
                "cursor-pointer transition-all hover:shadow-md",
                statusFilter === "shipped" && "ring-2 ring-purple-500",
              )}
              onClick={() => setStatusFilter("shipped")}
            >
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-purple-600">
                  {stats.shipped}
                </p>
                <p className="text-sm text-gray-500">Enviados</p>
              </CardContent>
            </Card>
            <Card
              className={cn(
                "cursor-pointer transition-all hover:shadow-md",
                statusFilter === "delivered" && "ring-2 ring-green-500",
              )}
              onClick={() => setStatusFilter("delivered")}
            >
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-green-600">
                  {stats.delivered}
                </p>
                <p className="text-sm text-gray-500">Entregues</p>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filters */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Pesquisar por ID, cliente ou email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <Select value={dateFilter} onValueChange={setDateFilter}>
                  <SelectTrigger className="w-48">
                    <Calendar className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Data" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas as datas</SelectItem>
                    <SelectItem value="today">Hoje</SelectItem>
                    <SelectItem value="week">Esta semana</SelectItem>
                    <SelectItem value="month">Este mês</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Orders Table */}
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>
                      <Button variant="ghost" size="sm" className="-ml-3">
                        Pedido
                        <ArrowUpDown className="w-4 h-4 ml-2" />
                      </Button>
                    </TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead>
                      <Button variant="ghost" size="sm" className="-ml-3">
                        Data
                        <ArrowUpDown className="w-4 h-4 ml-2" />
                      </Button>
                    </TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Pagamento</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead className="w-20">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders.map((order) => {
                    const StatusIcon =
                      statusConfig[order.status as keyof typeof statusConfig]
                        .icon;
                    return (
                      <TableRow
                        key={order.id}
                        className="cursor-pointer hover:bg-gray-50"
                      >
                        <TableCell>
                          <p className="font-mono font-medium">{order.id}</p>
                          <p className="text-xs text-gray-400">
                            {order.items.length} item(s)
                          </p>
                        </TableCell>
                        <TableCell>
                          <p className="font-medium">{order.customer.name}</p>
                          <p className="text-xs text-gray-400">
                            {order.customer.email}
                          </p>
                        </TableCell>
                        <TableCell className="text-gray-500">
                          {formatDate(order.date)}
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={
                              statusConfig[
                                order.status as keyof typeof statusConfig
                              ].color
                            }
                          >
                            <StatusIcon className="w-3 h-3 mr-1" />
                            {
                              statusConfig[
                                order.status as keyof typeof statusConfig
                              ].label
                            }
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={
                              paymentStatusConfig[
                                order.paymentStatus as keyof typeof paymentStatusConfig
                              ].color
                            }
                          >
                            {
                              paymentStatusConfig[
                                order.paymentStatus as keyof typeof paymentStatusConfig
                              ].label
                            }
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right font-bold">
                          €{order.total.toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem
                                onClick={() => openOrderDetail(order)}
                              >
                                <Eye className="w-4 h-4 mr-2" />
                                Ver detalhes
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => openStatusDialog(order)}
                              >
                                <RefreshCw className="w-4 h-4 mr-2" />
                                Atualizar estado
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Printer className="w-4 h-4 mr-2" />
                                Imprimir
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem>
                                <Mail className="w-4 h-4 mr-2" />
                                Enviar email
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>

              {filteredOrders.length === 0 && (
                <div className="text-center py-12">
                  <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">Nenhum pedido encontrado</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-gray-500">
              A mostrar 1-{filteredOrders.length} de {filteredOrders.length}{" "}
              pedidos
            </p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="bg-red-600 text-white hover:bg-red-700"
              >
                1
              </Button>
              <Button variant="outline" size="sm" disabled>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </main>
      </div>

      {/* Order Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              Pedido {selectedOrder?.id}
              {selectedOrder && (
                <Badge
                  className={
                    statusConfig[
                      selectedOrder.status as keyof typeof statusConfig
                    ].color
                  }
                >
                  {
                    statusConfig[
                      selectedOrder.status as keyof typeof statusConfig
                    ].label
                  }
                </Badge>
              )}
            </DialogTitle>
            <DialogDescription>
              {selectedOrder && formatDate(selectedOrder.date)}
            </DialogDescription>
          </DialogHeader>

          {selectedOrder && (
            <div className="space-y-6">
              {/* Customer Info */}
              <div className="grid md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">
                      Cliente
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p className="font-medium">{selectedOrder.customer.name}</p>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Mail className="w-4 h-4" />
                      {selectedOrder.customer.email}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Phone className="w-4 h-4" />
                      {selectedOrder.customer.phone}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">
                      Morada de entrega
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-1">
                    <p>{selectedOrder.address.street}</p>
                    <p>
                      {selectedOrder.address.postalCode}{" "}
                      {selectedOrder.address.city}
                    </p>
                    <p>{selectedOrder.address.province}</p>
                  </CardContent>
                </Card>
              </div>

              {/* Order Items */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">
                    Itens do pedido
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Produto</TableHead>
                        <TableHead className="text-center">Qtd</TableHead>
                        <TableHead className="text-right">Preço</TableHead>
                        <TableHead className="text-right">Total</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedOrder.items.map((item, index) => (
                        <TableRow key={index}>
                          <TableCell>{item.name}</TableCell>
                          <TableCell className="text-center">
                            {item.quantity}
                          </TableCell>
                          <TableCell className="text-right">
                            €{item.price.toFixed(2)}
                          </TableCell>
                          <TableCell className="text-right font-medium">
                            €{(item.quantity * item.price).toFixed(2)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>

                  <div className="border-t mt-4 pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Subtotal</span>
                      <span>€{selectedOrder.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Envio</span>
                      <span>
                        {selectedOrder.shipping > 0
                          ? `€${selectedOrder.shipping.toFixed(2)}`
                          : "Grátis"}
                      </span>
                    </div>
                    {selectedOrder.discount > 0 && (
                      <div className="flex justify-between text-sm text-green-600">
                        <span>Desconto</span>
                        <span>-€{selectedOrder.discount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-bold text-lg pt-2 border-t">
                      <span>Total</span>
                      <span>€{selectedOrder.total.toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Notes */}
              {selectedOrder.notes && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">
                      Notas do cliente
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{selectedOrder.notes}</p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDetailOpen(false)}>
              Fechar
            </Button>
            <Button
              className="bg-red-600 hover:bg-red-700"
              onClick={() => {
                setIsDetailOpen(false);
                if (selectedOrder) openStatusDialog(selectedOrder);
              }}
            >
              Atualizar Estado
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Update Status Dialog */}
      <Dialog open={isStatusDialogOpen} onOpenChange={setIsStatusDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Atualizar Estado do Pedido</DialogTitle>
            <DialogDescription>
              Selecione o novo estado para o pedido {selectedOrder?.id}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Novo estado</Label>
              <Select value={newStatus} onValueChange={setNewStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(statusConfig).map(([key, value]) => (
                    <SelectItem key={key} value={key}>
                      <div className="flex items-center gap-2">
                        <value.icon className="w-4 h-4" />
                        {value.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Notificar cliente</Label>
              <div className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="rounded" />
                <span className="text-sm text-gray-600">
                  Enviar email ao cliente sobre a atualização
                </span>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsStatusDialogOpen(false)}
            >
              Cancelar
            </Button>
            <Button
              className="bg-red-600 hover:bg-red-700"
              onClick={handleUpdateStatus}
            >
              Atualizar Estado
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
