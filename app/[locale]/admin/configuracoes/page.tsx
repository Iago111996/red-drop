"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@/i18n/routing";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Bell,
  CheckCircle,
  CreditCard,
  Database,
  FileText,
  Globe,
  Image as ImageIcon,
  LayoutDashboard,
  Mail,
  Package,
  Palette,
  Save,
  Settings,
  Shield,
  ShoppingCart,
  Store,
  Truck,
  Upload,
  Users,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

export default function AdminSettingsPage() {
  const t = useTranslations("admin");
  const [activeTab, setActiveTab] = useState("general");
  const [isSaving, setIsSaving] = useState(false);
  const [showSavedMessage, setShowSavedMessage] = useState(false);

  // Estados das configurações
  const [generalSettings, setGeneralSettings] = useState({
    storeName: "Gota Vermelha",
    storeEmail: "info@gotavermelha.es",
    storePhone: "+34 981 234 567",
    storeAddress: "Rúa das Hortas, 15, Santiago de Compostela, Galicia",
    currency: "EUR",
    timezone: "Europe/Madrid",
    language: "es",
  });

  const [shippingSettings, setShippingSettings] = useState({
    freeShippingThreshold: 30,
    standardShippingCost: 3.99,
    expressShippingCost: 7.99,
    processingDays: 1,
    deliveryZones: ["Galicia", "España Peninsular", "Portugal"],
  });

  const [paymentSettings, setPaymentSettings] = useState({
    stripeEnabled: true,
    paypalEnabled: true,
    bankTransferEnabled: true,
    cashOnDeliveryEnabled: false,
    testMode: false,
  });

  const [notificationSettings, setNotificationSettings] = useState({
    orderConfirmation: true,
    orderShipped: true,
    orderDelivered: true,
    newCustomerWelcome: true,
    abandonedCart: true,
    lowStock: true,
    lowStockThreshold: 10,
  });

  const handleSave = async () => {
    setIsSaving(true);
    // Simular guardado
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    setShowSavedMessage(true);
    setTimeout(() => setShowSavedMessage(false), 3000);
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
              <Button variant="ghost" className="w-full justify-start gap-2">
                <Users className="w-4 h-4" />
                Clientes
              </Button>
            </Link>
            <Separator className="my-2" />
            <Link href="/admin/configuracoes">
              <Button
                variant="secondary"
                className="w-full justify-start gap-2 bg-red-50 text-red-600"
              >
                <Settings className="w-4 h-4" />
                Configurações
              </Button>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Configurações
              </h1>
              <p className="text-gray-500">Gerir as configurações da loja</p>
            </div>
            <div className="flex items-center gap-3">
              {showSavedMessage && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 text-green-600"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm">Guardado com sucesso!</span>
                </motion.div>
              )}
              <Button
                className="bg-red-600 hover:bg-red-700"
                onClick={handleSave}
                disabled={isSaving}
              >
                <Save className="w-4 h-4 mr-2" />
                {isSaving ? "A guardar..." : "Guardar Alterações"}
              </Button>
            </div>
          </div>

          {/* Settings Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-6 flex-wrap h-auto">
              <TabsTrigger value="general" className="gap-2">
                <Store className="w-4 h-4" />
                Geral
              </TabsTrigger>
              <TabsTrigger value="shipping" className="gap-2">
                <Truck className="w-4 h-4" />
                Envios
              </TabsTrigger>
              <TabsTrigger value="payments" className="gap-2">
                <CreditCard className="w-4 h-4" />
                Pagamentos
              </TabsTrigger>
              <TabsTrigger value="notifications" className="gap-2">
                <Mail className="w-4 h-4" />
                Notificações
              </TabsTrigger>
              <TabsTrigger value="appearance" className="gap-2">
                <Palette className="w-4 h-4" />
                Aparência
              </TabsTrigger>
              <TabsTrigger value="advanced" className="gap-2">
                <Database className="w-4 h-4" />
                Avançado
              </TabsTrigger>
            </TabsList>

            {/* General Settings */}
            <TabsContent value="general">
              <div className="grid gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Store className="w-5 h-5" />
                      Informações da Loja
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Nome da Loja</Label>
                        <Input
                          value={generalSettings.storeName}
                          onChange={(e) =>
                            setGeneralSettings({
                              ...generalSettings,
                              storeName: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Email de Contacto</Label>
                        <Input
                          type="email"
                          value={generalSettings.storeEmail}
                          onChange={(e) =>
                            setGeneralSettings({
                              ...generalSettings,
                              storeEmail: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Telefone</Label>
                        <Input
                          value={generalSettings.storePhone}
                          onChange={(e) =>
                            setGeneralSettings({
                              ...generalSettings,
                              storePhone: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Moeda</Label>
                        <Select
                          value={generalSettings.currency}
                          onValueChange={(value) =>
                            setGeneralSettings({
                              ...generalSettings,
                              currency: value,
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="EUR">Euro (€)</SelectItem>
                            <SelectItem value="USD">Dólar ($)</SelectItem>
                            <SelectItem value="GBP">Libra (£)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Morada</Label>
                      <Textarea
                        value={generalSettings.storeAddress}
                        onChange={(e) =>
                          setGeneralSettings({
                            ...generalSettings,
                            storeAddress: e.target.value,
                          })
                        }
                        rows={2}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Globe className="w-5 h-5" />
                      Localização e Idioma
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Fuso Horário</Label>
                        <Select
                          value={generalSettings.timezone}
                          onValueChange={(value) =>
                            setGeneralSettings({
                              ...generalSettings,
                              timezone: value,
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Europe/Madrid">
                              Europa/Madrid (CET)
                            </SelectItem>
                            <SelectItem value="Europe/Lisbon">
                              Europa/Lisboa (WET)
                            </SelectItem>
                            <SelectItem value="UTC">UTC</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Idioma Padrão</Label>
                        <Select
                          value={generalSettings.language}
                          onValueChange={(value) =>
                            setGeneralSettings({
                              ...generalSettings,
                              language: value,
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="es">Español</SelectItem>
                            <SelectItem value="gl">Galego</SelectItem>
                            <SelectItem value="en">English</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Shipping Settings */}
            <TabsContent value="shipping">
              <div className="grid gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Truck className="w-5 h-5" />
                      Custos de Envio
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label>Envio Grátis a partir de (€)</Label>
                        <Input
                          type="number"
                          step="0.01"
                          value={shippingSettings.freeShippingThreshold}
                          onChange={(e) =>
                            setShippingSettings({
                              ...shippingSettings,
                              freeShippingThreshold: parseFloat(e.target.value),
                            })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Envio Standard (€)</Label>
                        <Input
                          type="number"
                          step="0.01"
                          value={shippingSettings.standardShippingCost}
                          onChange={(e) =>
                            setShippingSettings({
                              ...shippingSettings,
                              standardShippingCost: parseFloat(e.target.value),
                            })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Envio Expresso (€)</Label>
                        <Input
                          type="number"
                          step="0.01"
                          value={shippingSettings.expressShippingCost}
                          onChange={(e) =>
                            setShippingSettings({
                              ...shippingSettings,
                              expressShippingCost: parseFloat(e.target.value),
                            })
                          }
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Dias de Processamento</Label>
                      <Input
                        type="number"
                        className="max-w-[200px]"
                        value={shippingSettings.processingDays}
                        onChange={(e) =>
                          setShippingSettings({
                            ...shippingSettings,
                            processingDays: parseInt(e.target.value),
                          })
                        }
                      />
                      <p className="text-sm text-gray-500">
                        Tempo médio para preparar um pedido antes do envio
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Zonas de Entrega</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {shippingSettings.deliveryZones.map((zone) => (
                        <Badge
                          key={zone}
                          variant="outline"
                          className="py-2 px-4"
                        >
                          {zone}
                        </Badge>
                      ))}
                      <Button variant="outline" size="sm">
                        + Adicionar Zona
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Payment Settings */}
            <TabsContent value="payments">
              <div className="grid gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="w-5 h-5" />
                      Métodos de Pagamento
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-8 bg-[#635BFF] rounded flex items-center justify-center text-white text-xs font-bold">
                          Stripe
                        </div>
                        <div>
                          <p className="font-medium">Stripe</p>
                          <p className="text-sm text-gray-500">
                            Cartões de crédito e débito
                          </p>
                        </div>
                      </div>
                      <Switch
                        checked={paymentSettings.stripeEnabled}
                        onCheckedChange={(checked) =>
                          setPaymentSettings({
                            ...paymentSettings,
                            stripeEnabled: checked,
                          })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-8 bg-[#003087] rounded flex items-center justify-center text-white text-xs font-bold">
                          PayPal
                        </div>
                        <div>
                          <p className="font-medium">PayPal</p>
                          <p className="text-sm text-gray-500">
                            Pagamento via PayPal
                          </p>
                        </div>
                      </div>
                      <Switch
                        checked={paymentSettings.paypalEnabled}
                        onCheckedChange={(checked) =>
                          setPaymentSettings({
                            ...paymentSettings,
                            paypalEnabled: checked,
                          })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-8 bg-gray-600 rounded flex items-center justify-center text-white text-xs font-bold">
                          IBAN
                        </div>
                        <div>
                          <p className="font-medium">Transferência Bancária</p>
                          <p className="text-sm text-gray-500">
                            Pagamento por transferência
                          </p>
                        </div>
                      </div>
                      <Switch
                        checked={paymentSettings.bankTransferEnabled}
                        onCheckedChange={(checked) =>
                          setPaymentSettings({
                            ...paymentSettings,
                            bankTransferEnabled: checked,
                          })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-8 bg-green-600 rounded flex items-center justify-center text-white text-xs font-bold">
                          COD
                        </div>
                        <div>
                          <p className="font-medium">Pagamento na Entrega</p>
                          <p className="text-sm text-gray-500">
                            Contra-reembolso
                          </p>
                        </div>
                      </div>
                      <Switch
                        checked={paymentSettings.cashOnDeliveryEnabled}
                        onCheckedChange={(checked) =>
                          setPaymentSettings({
                            ...paymentSettings,
                            cashOnDeliveryEnabled: checked,
                          })
                        }
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      Configurações de Teste
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Modo de Teste</p>
                        <p className="text-sm text-gray-500">
                          Ativa o modo de teste para pagamentos (não processa
                          transações reais)
                        </p>
                      </div>
                      <Switch
                        checked={paymentSettings.testMode}
                        onCheckedChange={(checked) =>
                          setPaymentSettings({
                            ...paymentSettings,
                            testMode: checked,
                          })
                        }
                      />
                    </div>
                    {paymentSettings.testMode && (
                      <div className="mt-4 p-3 bg-yellow-50 rounded-lg flex items-start gap-2">
                        <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                        <p className="text-sm text-yellow-700">
                          O modo de teste está ativo. Os pagamentos não serão
                          processados realmente.
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Notification Settings */}
            <TabsContent value="notifications">
              <div className="grid gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Mail className="w-5 h-5" />
                      Emails Automáticos
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between py-3 border-b">
                      <div>
                        <p className="font-medium">Confirmação de Pedido</p>
                        <p className="text-sm text-gray-500">
                          Enviado quando um pedido é confirmado
                        </p>
                      </div>
                      <Switch
                        checked={notificationSettings.orderConfirmation}
                        onCheckedChange={(checked) =>
                          setNotificationSettings({
                            ...notificationSettings,
                            orderConfirmation: checked,
                          })
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between py-3 border-b">
                      <div>
                        <p className="font-medium">Pedido Enviado</p>
                        <p className="text-sm text-gray-500">
                          Enviado quando o pedido é expedido
                        </p>
                      </div>
                      <Switch
                        checked={notificationSettings.orderShipped}
                        onCheckedChange={(checked) =>
                          setNotificationSettings({
                            ...notificationSettings,
                            orderShipped: checked,
                          })
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between py-3 border-b">
                      <div>
                        <p className="font-medium">Pedido Entregue</p>
                        <p className="text-sm text-gray-500">
                          Enviado quando o pedido é entregue
                        </p>
                      </div>
                      <Switch
                        checked={notificationSettings.orderDelivered}
                        onCheckedChange={(checked) =>
                          setNotificationSettings({
                            ...notificationSettings,
                            orderDelivered: checked,
                          })
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between py-3 border-b">
                      <div>
                        <p className="font-medium">Boas-vindas</p>
                        <p className="text-sm text-gray-500">
                          Enviado a novos clientes após registo
                        </p>
                      </div>
                      <Switch
                        checked={notificationSettings.newCustomerWelcome}
                        onCheckedChange={(checked) =>
                          setNotificationSettings({
                            ...notificationSettings,
                            newCustomerWelcome: checked,
                          })
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between py-3">
                      <div>
                        <p className="font-medium">Carrinho Abandonado</p>
                        <p className="text-sm text-gray-500">
                          Lembrete para carrinhos não finalizados
                        </p>
                      </div>
                      <Switch
                        checked={notificationSettings.abandonedCart}
                        onCheckedChange={(checked) =>
                          setNotificationSettings({
                            ...notificationSettings,
                            abandonedCart: checked,
                          })
                        }
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="w-5 h-5" />
                      Alertas de Stock
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Alertas de Stock Baixo</p>
                        <p className="text-sm text-gray-500">
                          Receber notificação quando stock está baixo
                        </p>
                      </div>
                      <Switch
                        checked={notificationSettings.lowStock}
                        onCheckedChange={(checked) =>
                          setNotificationSettings({
                            ...notificationSettings,
                            lowStock: checked,
                          })
                        }
                      />
                    </div>
                    {notificationSettings.lowStock && (
                      <div className="space-y-2">
                        <Label>Limite de Stock Baixo</Label>
                        <Input
                          type="number"
                          className="max-w-[200px]"
                          value={notificationSettings.lowStockThreshold}
                          onChange={(e) =>
                            setNotificationSettings({
                              ...notificationSettings,
                              lowStockThreshold: parseInt(e.target.value),
                            })
                          }
                        />
                        <p className="text-sm text-gray-500">
                          Alertar quando stock for inferior a este valor
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Appearance Settings */}
            <TabsContent value="appearance">
              <div className="grid gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ImageIcon className="w-5 h-5" />
                      Logotipo e Branding
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label>Logotipo Principal</Label>
                        <div className="border-2 border-dashed rounded-lg p-6 text-center">
                          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-500">
                            Arraste uma imagem ou clique para carregar
                          </p>
                          <p className="text-xs text-gray-400 mt-1">
                            PNG, SVG até 2MB (recomendado: 200x60px)
                          </p>
                          <Button variant="outline" size="sm" className="mt-3">
                            Carregar
                          </Button>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>Favicon</Label>
                        <div className="border-2 border-dashed rounded-lg p-6 text-center">
                          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-500">
                            Arraste uma imagem ou clique para carregar
                          </p>
                          <p className="text-xs text-gray-400 mt-1">
                            ICO, PNG até 500KB (32x32px)
                          </p>
                          <Button variant="outline" size="sm" className="mt-3">
                            Carregar
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Palette className="w-5 h-5" />
                      Cores do Tema
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label>Cor Primária</Label>
                        <div className="flex items-center gap-2">
                          <Input
                            type="color"
                            defaultValue="#dc2626"
                            className="w-12 h-10 p-1"
                          />
                          <Input defaultValue="#dc2626" className="flex-1" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>Cor Secundária</Label>
                        <div className="flex items-center gap-2">
                          <Input
                            type="color"
                            defaultValue="#16a34a"
                            className="w-12 h-10 p-1"
                          />
                          <Input defaultValue="#16a34a" className="flex-1" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>Cor de Destaque</Label>
                        <div className="flex items-center gap-2">
                          <Input
                            type="color"
                            defaultValue="#f59e0b"
                            className="w-12 h-10 p-1"
                          />
                          <Input defaultValue="#f59e0b" className="flex-1" />
                        </div>
                      </div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm font-medium mb-2">
                        Pré-visualização
                      </p>
                      <div className="flex gap-2">
                        <Button className="bg-red-600">Primária</Button>
                        <Button className="bg-green-600">Secundária</Button>
                        <Button className="bg-amber-500">Destaque</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Advanced Settings */}
            <TabsContent value="advanced">
              <div className="grid gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Database className="w-5 h-5" />
                      Base de Dados
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 bg-green-50 rounded-lg flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium text-green-700">
                          Base de dados conectada
                        </p>
                        <p className="text-sm text-green-600">
                          PostgreSQL via Supabase
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Button variant="outline">
                        <FileText className="w-4 h-4 mr-2" />
                        Exportar Dados
                      </Button>
                      <Button variant="outline">
                        <Upload className="w-4 h-4 mr-2" />
                        Importar Dados
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-red-600">
                      <AlertCircle className="w-5 h-5" />
                      Zona de Perigo
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 border border-red-200 rounded-lg bg-red-50">
                      <p className="font-medium text-red-700">Limpar Cache</p>
                      <p className="text-sm text-red-600 mb-3">
                        Remove todos os dados em cache. Pode afetar
                        temporariamente a performance.
                      </p>
                      <Button
                        variant="outline"
                        className="text-red-600 border-red-300 hover:bg-red-100"
                      >
                        Limpar Cache
                      </Button>
                    </div>
                    <div className="p-4 border border-red-200 rounded-lg bg-red-50">
                      <p className="font-medium text-red-700">
                        Modo de Manutenção
                      </p>
                      <p className="text-sm text-red-600 mb-3">
                        Coloca a loja offline para manutenção. Os clientes verão
                        uma página de manutenção.
                      </p>
                      <Button
                        variant="outline"
                        className="text-red-600 border-red-300 hover:bg-red-100"
                      >
                        Ativar Manutenção
                      </Button>
                    </div>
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
