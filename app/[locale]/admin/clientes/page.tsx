"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import {
  ArrowUpDown,
  Ban,
  Bell,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Crown,
  Download,
  Eye,
  Gift,
  LayoutDashboard,
  Mail,
  MapPin,
  MoreHorizontal,
  Package,
  Phone,
  Search,
  Settings,
  ShoppingCart,
  Star,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

// Clientes mockados
const customers = [
  {
    id: "1",
    name: "Maria García López",
    email: "maria@email.com",
    phone: "+34 612 345 678",
    avatar: "/images/avatars/user-1.jpg",
    address: "Rúa do Franco, 24, Santiago de Compostela",
    status: "active",
    level: "gold",
    points: 2450,
    totalOrders: 23,
    totalSpent: 847.5,
    lastOrder: "2024-01-15",
    createdAt: "2023-06-12",
    hasSubscription: true,
  },
  {
    id: "2",
    name: "Carlos Rodríguez Fernández",
    email: "carlos@email.com",
    phone: "+34 678 901 234",
    avatar: "/images/avatars/user-2.jpg",
    address: "Av. de Vigo, 156, Vigo",
    status: "active",
    level: "platinum",
    points: 5680,
    totalOrders: 45,
    totalSpent: 1895.0,
    lastOrder: "2024-01-14",
    createdAt: "2022-11-05",
    hasSubscription: true,
  },
  {
    id: "3",
    name: "Ana Martínez Silva",
    email: "ana.m@email.com",
    phone: "+34 654 321 098",
    avatar: null,
    address: "Rúa Real, 45, A Coruña",
    status: "active",
    level: "silver",
    points: 980,
    totalOrders: 8,
    totalSpent: 234.75,
    lastOrder: "2024-01-10",
    createdAt: "2023-09-20",
    hasSubscription: false,
  },
  {
    id: "4",
    name: "Pedro Gómez Torres",
    email: "pedro.g@email.com",
    phone: "+34 612 789 456",
    avatar: null,
    address: "Rúa Progreso, 78, Ourense",
    status: "inactive",
    level: "bronze",
    points: 320,
    totalOrders: 3,
    totalSpent: 87.5,
    lastOrder: "2023-11-20",
    createdAt: "2023-10-01",
    hasSubscription: false,
  },
  {
    id: "5",
    name: "Laura Pérez Díaz",
    email: "laura.p@email.com",
    phone: "+34 698 765 432",
    avatar: "/images/avatars/user-3.jpg",
    address: "Av. de Lugo, 234, Lugo",
    status: "blocked",
    level: "bronze",
    points: 150,
    totalOrders: 2,
    totalSpent: 52.0,
    lastOrder: "2023-12-05",
    createdAt: "2023-11-15",
    hasSubscription: false,
  },
  {
    id: "6",
    name: "Miguel Sánchez Rivas",
    email: "miguel.s@email.com",
    phone: "+34 656 789 012",
    avatar: null,
    address: "Rúa Nova, 89, Pontevedra",
    status: "active",
    level: "gold",
    points: 1890,
    totalOrders: 18,
    totalSpent: 623.25,
    lastOrder: "2024-01-13",
    createdAt: "2023-03-08",
    hasSubscription: true,
  },
];

const statusConfig = {
  active: {
    label: "Ativo",
    color: "bg-green-100 text-green-700",
    icon: CheckCircle,
  },
  inactive: {
    label: "Inativo",
    color: "bg-gray-100 text-gray-700",
    icon: Users,
  },
  blocked: { label: "Bloqueado", color: "bg-red-100 text-red-700", icon: Ban },
};

const levelConfig = {
  bronze: { label: "Bronze", color: "text-amber-700 bg-amber-50", icon: Star },
  silver: { label: "Prata", color: "text-gray-500 bg-gray-50", icon: Star },
  gold: { label: "Ouro", color: "text-yellow-600 bg-yellow-50", icon: Crown },
  platinum: {
    label: "Platina",
    color: "text-purple-600 bg-purple-50",
    icon: Crown,
  },
};

// Pedidos do cliente mockados
const customerOrders = [
  { id: "GV-2024-001248", date: "2024-01-15", status: "pending", total: 32.96 },
  {
    id: "GV-2024-001220",
    date: "2024-01-08",
    status: "delivered",
    total: 45.5,
  },
  {
    id: "GV-2024-001195",
    date: "2024-01-02",
    status: "delivered",
    total: 28.0,
  },
  {
    id: "GV-2023-001150",
    date: "2023-12-20",
    status: "delivered",
    total: 67.25,
  },
];

export default function AdminCustomersPage() {
  const t = useTranslations("admin");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [levelFilter, setLevelFilter] = useState("all");
  const [selectedCustomer, setSelectedCustomer] = useState<
    (typeof customers)[0] | null
  >(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("info");

  // Filtrar clientes
  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery);
    const matchesStatus =
      statusFilter === "all" || customer.status === statusFilter;
    const matchesLevel =
      levelFilter === "all" || customer.level === levelFilter;
    return matchesSearch && matchesStatus && matchesLevel;
  });

  // Estatísticas
  const stats = {
    total: customers.length,
    active: customers.filter((c) => c.status === "active").length,
    withSubscription: customers.filter((c) => c.hasSubscription).length,
    avgSpent:
      customers.reduce((sum, c) => sum + c.totalSpent, 0) / customers.length,
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-PT", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  const openCustomerDetail = (customer: (typeof customers)[0]) => {
    setSelectedCustomer(customer);
    setIsDetailOpen(true);
    setActiveTab("info");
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
              <Button
                variant="secondary"
                className="w-full justify-start gap-2 bg-red-50 text-red-600"
              >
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
              <h1 className="text-2xl font-bold text-gray-900">Clientes</h1>
              <p className="text-gray-500">
                {filteredCustomers.length} clientes registados
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Exportar
              </Button>
              <Button className="bg-red-600 hover:bg-red-700">
                <UserPlus className="w-4 h-4 mr-2" />
                Adicionar Cliente
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">
                      {stats.total}
                    </p>
                    <p className="text-sm text-gray-500">Total clientes</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">
                      {stats.active}
                    </p>
                    <p className="text-sm text-gray-500">Ativos</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Gift className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">
                      {stats.withSubscription}
                    </p>
                    <p className="text-sm text-gray-500">Subscrições</p>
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
                    <p className="text-2xl font-bold text-gray-900">
                      €{stats.avgSpent.toFixed(0)}
                    </p>
                    <p className="text-sm text-gray-500">Gasto médio</p>
                  </div>
                </div>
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
                    placeholder="Pesquisar por nome, email ou telefone..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Estado" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="active">Ativos</SelectItem>
                    <SelectItem value="inactive">Inativos</SelectItem>
                    <SelectItem value="blocked">Bloqueados</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={levelFilter} onValueChange={setLevelFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Nível" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="bronze">Bronze</SelectItem>
                    <SelectItem value="silver">Prata</SelectItem>
                    <SelectItem value="gold">Ouro</SelectItem>
                    <SelectItem value="platinum">Platina</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Customers Table */}
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Contacto</TableHead>
                    <TableHead>
                      <Button variant="ghost" size="sm" className="-ml-3">
                        Nível
                        <ArrowUpDown className="w-4 h-4 ml-2" />
                      </Button>
                    </TableHead>
                    <TableHead className="text-center">Pedidos</TableHead>
                    <TableHead className="text-right">
                      <Button variant="ghost" size="sm" className="-mr-3">
                        Total gasto
                        <ArrowUpDown className="w-4 h-4 ml-2" />
                      </Button>
                    </TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="w-20">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCustomers.map((customer) => {
                    const LevelIcon =
                      levelConfig[customer.level as keyof typeof levelConfig]
                        .icon;
                    return (
                      <TableRow
                        key={customer.id}
                        className="cursor-pointer hover:bg-gray-50"
                        onClick={() => openCustomerDetail(customer)}
                      >
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage src={customer.avatar || ""} />
                              <AvatarFallback className="bg-red-100 text-red-600">
                                {getInitials(customer.name)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{customer.name}</p>
                              <p className="text-xs text-gray-400">
                                Cliente desde {formatDate(customer.createdAt)}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <p className="text-sm">{customer.email}</p>
                            <p className="text-xs text-gray-400">
                              {customer.phone}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={
                              levelConfig[
                                customer.level as keyof typeof levelConfig
                              ].color
                            }
                          >
                            <LevelIcon className="w-3 h-3 mr-1" />
                            {
                              levelConfig[
                                customer.level as keyof typeof levelConfig
                              ].label
                            }
                          </Badge>
                          {customer.hasSubscription && (
                            <Badge variant="outline" className="ml-2 text-xs">
                              Subscrição
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-center">
                          <span className="font-medium">
                            {customer.totalOrders}
                          </span>
                        </TableCell>
                        <TableCell className="text-right font-bold">
                          €{customer.totalSpent.toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={
                              statusConfig[
                                customer.status as keyof typeof statusConfig
                              ].color
                            }
                          >
                            {
                              statusConfig[
                                customer.status as keyof typeof statusConfig
                              ].label
                            }
                          </Badge>
                        </TableCell>
                        <TableCell onClick={(e) => e.stopPropagation()}>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem
                                onClick={() => openCustomerDetail(customer)}
                              >
                                <Eye className="w-4 h-4 mr-2" />
                                Ver detalhes
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Mail className="w-4 h-4 mr-2" />
                                Enviar email
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              {customer.status === "active" ? (
                                <DropdownMenuItem className="text-red-600">
                                  <Ban className="w-4 h-4 mr-2" />
                                  Bloquear
                                </DropdownMenuItem>
                              ) : (
                                <DropdownMenuItem className="text-green-600">
                                  <CheckCircle className="w-4 h-4 mr-2" />
                                  Ativar
                                </DropdownMenuItem>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>

              {filteredCustomers.length === 0 && (
                <div className="text-center py-12">
                  <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">Nenhum cliente encontrado</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-gray-500">
              A mostrar 1-{filteredCustomers.length} de{" "}
              {filteredCustomers.length} clientes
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

      {/* Customer Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              {selectedCustomer && (
                <>
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={selectedCustomer.avatar || ""} />
                    <AvatarFallback className="bg-red-100 text-red-600 text-lg">
                      {getInitials(selectedCustomer.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      {selectedCustomer.name}
                      <Badge
                        className={
                          levelConfig[
                            selectedCustomer.level as keyof typeof levelConfig
                          ].color
                        }
                      >
                        {
                          levelConfig[
                            selectedCustomer.level as keyof typeof levelConfig
                          ].label
                        }
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-500 font-normal">
                      Cliente desde {formatDate(selectedCustomer.createdAt)}
                    </p>
                  </div>
                </>
              )}
            </DialogTitle>
          </DialogHeader>

          {selectedCustomer && (
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="info">Informações</TabsTrigger>
                <TabsTrigger value="orders">Pedidos</TabsTrigger>
                <TabsTrigger value="points">Pontos</TabsTrigger>
              </TabsList>

              <TabsContent value="info" className="space-y-4 mt-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">
                        Contacto
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="w-4 h-4 text-gray-400" />
                        {selectedCustomer.email}
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="w-4 h-4 text-gray-400" />
                        {selectedCustomer.phone}
                      </div>
                      <div className="flex items-start gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                        {selectedCustomer.address}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">
                        Estatísticas
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Total de pedidos</span>
                        <span className="font-medium">
                          {selectedCustomer.totalOrders}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Total gasto</span>
                        <span className="font-medium">
                          €{selectedCustomer.totalSpent.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Último pedido</span>
                        <span className="font-medium">
                          {formatDate(selectedCustomer.lastOrder)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">
                          Pontos de fidelidade
                        </span>
                        <span className="font-medium text-red-600">
                          {selectedCustomer.points} pts
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">
                      Preferências
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">Newsletter ativa</Badge>
                      {selectedCustomer.hasSubscription && (
                        <Badge variant="outline" className="bg-purple-50">
                          Subscrição ativa
                        </Badge>
                      )}
                      <Badge variant="outline">Notificações SMS</Badge>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="orders" className="mt-4">
                <Card>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Pedido</TableHead>
                          <TableHead>Data</TableHead>
                          <TableHead>Estado</TableHead>
                          <TableHead className="text-right">Total</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {customerOrders.map((order) => (
                          <TableRow key={order.id}>
                            <TableCell className="font-mono font-medium">
                              {order.id}
                            </TableCell>
                            <TableCell>{formatDate(order.date)}</TableCell>
                            <TableCell>
                              <Badge
                                className={
                                  order.status === "delivered"
                                    ? "bg-green-100 text-green-700"
                                    : "bg-yellow-100 text-yellow-700"
                                }
                              >
                                {order.status === "delivered"
                                  ? "Entregue"
                                  : "Pendente"}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right font-bold">
                              €{order.total.toFixed(2)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="points" className="mt-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">
                        Saldo de Pontos
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-4xl font-bold text-red-600">
                        {selectedCustomer.points}
                      </p>
                      <p className="text-sm text-gray-500">
                        pontos disponíveis
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">
                        Nível Atual
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Badge
                        className={cn(
                          "text-lg px-4 py-2",
                          levelConfig[
                            selectedCustomer.level as keyof typeof levelConfig
                          ].color,
                        )}
                      >
                        {
                          levelConfig[
                            selectedCustomer.level as keyof typeof levelConfig
                          ].label
                        }
                      </Badge>
                      <p className="text-sm text-gray-500 mt-2">
                        {selectedCustomer.level === "platinum"
                          ? "Nível máximo alcançado!"
                          : `Faltam ${500 - (selectedCustomer.points % 500)} pts para o próximo nível`}
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="mt-4">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">
                      Ajustar Pontos
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-4">
                      <Input
                        type="number"
                        placeholder="Quantidade de pontos"
                        className="max-w-[200px]"
                      />
                      <Select defaultValue="add">
                        <SelectTrigger className="w-[150px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="add">Adicionar</SelectItem>
                          <SelectItem value="remove">Remover</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button className="bg-red-600 hover:bg-red-700">
                        Aplicar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDetailOpen(false)}>
              Fechar
            </Button>
            <Button className="bg-red-600 hover:bg-red-700">
              <Mail className="w-4 h-4 mr-2" />
              Enviar Email
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
