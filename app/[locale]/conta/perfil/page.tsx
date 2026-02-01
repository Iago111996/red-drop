"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "@/i18n/routing";
import {
  AlertCircle,
  Bell,
  Calendar,
  Camera,
  Check,
  ChevronRight,
  Edit2,
  Eye,
  EyeOff,
  Globe,
  Lock,
  Mail,
  MapPin,
  Phone,
  Save,
  Shield,
  User,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

// Dados mockados
const userData = {
  id: "1",
  firstName: "João",
  lastName: "Silva",
  email: "joao.silva@email.com",
  phone: "+351 912 345 678",
  birthDate: "1990-05-15",
  avatar: null,
  address: "Rua das Flores 123, 4ºEsq, 4000-001 Porto",
  language: "pt",
  createdAt: "2023-06-01",
};

export default function ProfilePage() {
  const t = useTranslations("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState("personal");
  const [showPasswordDialog, setShowPasswordDialog] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState({
    firstName: userData.firstName,
    lastName: userData.lastName,
    email: userData.email,
    phone: userData.phone,
    birthDate: userData.birthDate,
    language: userData.language,
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleSave = async () => {
    setIsSaving(true);
    // Simular chamada API
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    setIsEditing(false);
  };

  const handlePasswordChange = async () => {
    // Simular chamada API
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    setShowPasswordDialog(false);
  };

  const getInitials = () => {
    return `${formData.firstName[0]}${formData.lastName[0]}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/conta" className="hover:text-red-600">
              A Minha Conta
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Perfil</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <User className="w-6 h-6 text-red-600" />O Meu Perfil
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="relative inline-block">
                    <Avatar className="w-24 h-24">
                      <AvatarImage src={userData.avatar || ""} />
                      <AvatarFallback className="text-2xl bg-red-100 text-red-600">
                        {getInitials()}
                      </AvatarFallback>
                    </Avatar>
                    <Button
                      size="icon"
                      variant="secondary"
                      className="absolute bottom-0 right-0 rounded-full w-8 h-8"
                    >
                      <Camera className="w-4 h-4" />
                    </Button>
                  </div>
                  <h2 className="text-xl font-bold mt-4">
                    {formData.firstName} {formData.lastName}
                  </h2>
                  <p className="text-gray-500">{formData.email}</p>
                  <Badge className="mt-2 bg-yellow-100 text-yellow-700">
                    Cliente desde{" "}
                    {new Date(userData.createdAt).toLocaleDateString("pt-PT", {
                      year: "numeric",
                      month: "short",
                    })}
                  </Badge>
                </div>

                <Separator className="my-6" />

                <div className="space-y-4 text-sm">
                  <div className="flex items-center gap-3 text-gray-600">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <span>{formData.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span>{formData.phone || "Não definido"}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span>
                      {formData.birthDate
                        ? new Date(formData.birthDate).toLocaleDateString(
                            "pt-PT",
                          )
                        : "Não definido"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="line-clamp-2">
                      {userData.address || "Não definido"}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="mb-6">
                <TabsTrigger value="personal" className="gap-2">
                  <User className="w-4 h-4" />
                  Dados Pessoais
                </TabsTrigger>
                <TabsTrigger value="security" className="gap-2">
                  <Shield className="w-4 h-4" />
                  Segurança
                </TabsTrigger>
                <TabsTrigger value="preferences" className="gap-2">
                  <Bell className="w-4 h-4" />
                  Preferências
                </TabsTrigger>
              </TabsList>

              {/* Personal Data Tab */}
              <TabsContent value="personal">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Informações Pessoais</CardTitle>
                    {!isEditing ? (
                      <Button
                        variant="outline"
                        onClick={() => setIsEditing(true)}
                      >
                        <Edit2 className="w-4 h-4 mr-2" />
                        Editar
                      </Button>
                    ) : (
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          onClick={() => {
                            setIsEditing(false);
                            setFormData({
                              firstName: userData.firstName,
                              lastName: userData.lastName,
                              email: userData.email,
                              phone: userData.phone,
                              birthDate: userData.birthDate,
                              language: userData.language,
                            });
                          }}
                        >
                          Cancelar
                        </Button>
                        <Button
                          className="bg-red-600 hover:bg-red-700"
                          onClick={handleSave}
                          disabled={isSaving}
                        >
                          {isSaving ? (
                            <>Guardando...</>
                          ) : (
                            <>
                              <Save className="w-4 h-4 mr-2" />
                              Guardar
                            </>
                          )}
                        </Button>
                      </div>
                    )}
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">Nome</Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              firstName: e.target.value,
                            })
                          }
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Apelido</Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              lastName: e.target.value,
                            })
                          }
                          disabled={!isEditing}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <div className="relative">
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          disabled={!isEditing}
                          className="pl-10"
                        />
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      </div>
                      {isEditing && (
                        <p className="text-xs text-amber-600 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          Alterar o email requer verificação
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Telemóvel</Label>
                      <div className="relative">
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          disabled={!isEditing}
                          className="pl-10"
                        />
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="birthDate">Data de Nascimento</Label>
                      <div className="relative">
                        <Input
                          id="birthDate"
                          type="date"
                          value={formData.birthDate}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              birthDate: e.target.value,
                            })
                          }
                          disabled={!isEditing}
                          className="pl-10"
                        />
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      </div>
                      <p className="text-xs text-gray-500">
                        Receba um bónus especial no seu aniversário!
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Security Tab */}
              <TabsContent value="security">
                <Card>
                  <CardHeader>
                    <CardTitle>Segurança da Conta</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Password */}
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                          <Lock className="w-5 h-5 text-gray-600" />
                        </div>
                        <div>
                          <p className="font-medium">Palavra-passe</p>
                          <p className="text-sm text-gray-500">
                            Última alteração há 3 meses
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        onClick={() => setShowPasswordDialog(true)}
                      >
                        Alterar
                      </Button>
                    </div>

                    {/* Two Factor */}
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                          <Shield className="w-5 h-5 text-gray-600" />
                        </div>
                        <div>
                          <p className="font-medium">
                            Autenticação de dois fatores
                          </p>
                          <p className="text-sm text-gray-500">
                            Adicione uma camada extra de segurança
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant="outline"
                        className="text-amber-600 border-amber-200"
                      >
                        Desativado
                      </Badge>
                    </div>

                    {/* Sessions */}
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                            <Globe className="w-5 h-5 text-gray-600" />
                          </div>
                          <div>
                            <p className="font-medium">Sessões ativas</p>
                            <p className="text-sm text-gray-500">
                              Gerir os dispositivos conectados
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-3 ml-14">
                        <div className="flex items-center justify-between text-sm">
                          <div>
                            <p className="font-medium">Chrome · Windows</p>
                            <p className="text-gray-500">
                              Porto, Portugal · Agora
                            </p>
                          </div>
                          <Badge className="bg-green-100 text-green-700">
                            Este dispositivo
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <div>
                            <p className="font-medium">Safari · iPhone</p>
                            <p className="text-gray-500">
                              Porto, Portugal · Há 2 dias
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-600 hover:text-red-700"
                          >
                            Terminar
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Delete Account */}
                    <div className="border border-red-200 rounded-lg p-4 bg-red-50">
                      <h3 className="font-medium text-red-800 mb-2">
                        Eliminar conta
                      </h3>
                      <p className="text-sm text-red-700 mb-4">
                        Uma vez eliminada, todos os seus dados serão
                        permanentemente removidos. Esta ação não pode ser
                        desfeita.
                      </p>
                      <Button
                        variant="outline"
                        className="text-red-600 border-red-300 hover:bg-red-100"
                      >
                        Eliminar a minha conta
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Preferences Tab */}
              <TabsContent value="preferences">
                <Card>
                  <CardHeader>
                    <CardTitle>Preferências</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Language */}
                    <div className="space-y-2">
                      <Label>Idioma</Label>
                      <Select
                        value={formData.language}
                        onValueChange={(v) =>
                          setFormData({ ...formData, language: v })
                        }
                      >
                        <SelectTrigger className="w-full md:w-64">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pt">🇵🇹 Português</SelectItem>
                          <SelectItem value="es">🇪🇸 Español</SelectItem>
                          <SelectItem value="gl">🌍 Galego</SelectItem>
                          <SelectItem value="en">🇬🇧 English</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Separator />

                    {/* Notifications */}
                    <div>
                      <h3 className="font-medium mb-4">
                        Notificações por Email
                      </h3>
                      <div className="space-y-4">
                        {[
                          {
                            id: "orders",
                            title: "Atualizações de pedidos",
                            description: "Confirmações, envios e entregas",
                            enabled: true,
                          },
                          {
                            id: "promotions",
                            title: "Promoções e ofertas",
                            description: "Descontos exclusivos e novidades",
                            enabled: true,
                          },
                          {
                            id: "newsletter",
                            title: "Newsletter semanal",
                            description: "Receitas, dicas e novidades",
                            enabled: false,
                          },
                          {
                            id: "reminders",
                            title: "Lembretes de subscrição",
                            description: "Antes da entrega ou renovação",
                            enabled: true,
                          },
                        ].map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                          >
                            <div>
                              <p className="font-medium">{item.title}</p>
                              <p className="text-sm text-gray-500">
                                {item.description}
                              </p>
                            </div>
                            <Button
                              variant={item.enabled ? "default" : "outline"}
                              size="sm"
                              className={
                                item.enabled
                                  ? "bg-green-600 hover:bg-green-700"
                                  : ""
                              }
                            >
                              {item.enabled ? (
                                <>
                                  <Check className="w-4 h-4 mr-1" />
                                  Ativo
                                </>
                              ) : (
                                "Ativar"
                              )}
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Separator />

                    {/* Push Notifications */}
                    <div>
                      <h3 className="font-medium mb-4">Notificações Push</h3>
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium">
                            Ativar notificações push
                          </p>
                          <p className="text-sm text-gray-500">
                            Receba alertas no seu navegador
                          </p>
                        </div>
                        <Button variant="outline">Ativar</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Change Password Dialog */}
      <Dialog open={showPasswordDialog} onOpenChange={setShowPasswordDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Alterar palavra-passe</DialogTitle>
            <DialogDescription>
              Escolha uma palavra-passe forte com pelo menos 8 caracteres
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Palavra-passe atual</Label>
              <div className="relative">
                <Input
                  id="currentPassword"
                  type={showCurrentPassword ? "text" : "password"}
                  value={passwordData.currentPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      currentPassword: e.target.value,
                    })
                  }
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                >
                  {showCurrentPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="newPassword">Nova palavra-passe</Label>
              <div className="relative">
                <Input
                  id="newPassword"
                  type={showNewPassword ? "text" : "password"}
                  value={passwordData.newPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      newPassword: e.target.value,
                    })
                  }
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                >
                  {showNewPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirmar palavra-passe</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={passwordData.confirmPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    confirmPassword: e.target.value,
                  })
                }
              />
            </div>

            {passwordData.newPassword &&
              passwordData.confirmPassword &&
              passwordData.newPassword !== passwordData.confirmPassword && (
                <p className="text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  As palavras-passe não coincidem
                </p>
              )}
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowPasswordDialog(false)}
            >
              Cancelar
            </Button>
            <Button
              className="bg-red-600 hover:bg-red-700"
              onClick={handlePasswordChange}
              disabled={
                !passwordData.currentPassword ||
                !passwordData.newPassword ||
                passwordData.newPassword !== passwordData.confirmPassword ||
                passwordData.newPassword.length < 8
              }
            >
              Alterar palavra-passe
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
