"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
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
  Building2,
  ChevronRight,
  Edit,
  Home,
  MapPin,
  Plus,
  Star,
  Trash2,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

// Dados mockados
const addresses = [
  {
    id: "1",
    type: "home",
    name: "Casa",
    isDefault: true,
    firstName: "João",
    lastName: "Silva",
    street: "Rua Principal",
    number: "123",
    floor: "3º Esq.",
    postalCode: "36001",
    city: "Pontevedra",
    province: "Pontevedra",
    phone: "+34 600 000 000",
  },
  {
    id: "2",
    type: "work",
    name: "Trabalho",
    isDefault: false,
    firstName: "João",
    lastName: "Silva",
    street: "Avenida Comercial",
    number: "456",
    floor: "Piso 2, Escritório 5",
    postalCode: "36002",
    city: "Pontevedra",
    province: "Pontevedra",
    phone: "+34 600 111 111",
  },
];

const provinces = ["Pontevedra", "A Coruña", "Ourense", "Lugo"];

export default function AddressesPage() {
  const t = useTranslations("addresses");
  const [addressList, setAddressList] = useState(addresses);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<
    (typeof addresses)[0] | null
  >(null);

  const [formData, setFormData] = useState({
    type: "home",
    name: "",
    firstName: "",
    lastName: "",
    street: "",
    number: "",
    floor: "",
    postalCode: "",
    city: "",
    province: "Pontevedra",
    phone: "",
    isDefault: false,
  });

  const handleOpenNew = () => {
    setEditingAddress(null);
    setFormData({
      type: "home",
      name: "",
      firstName: "",
      lastName: "",
      street: "",
      number: "",
      floor: "",
      postalCode: "",
      city: "",
      province: "Pontevedra",
      phone: "",
      isDefault: false,
    });
    setIsDialogOpen(true);
  };

  const handleEdit = (address: (typeof addresses)[0]) => {
    setEditingAddress(address);
    setFormData({
      type: address.type,
      name: address.name,
      firstName: address.firstName,
      lastName: address.lastName,
      street: address.street,
      number: address.number,
      floor: address.floor || "",
      postalCode: address.postalCode,
      city: address.city,
      province: address.province,
      phone: address.phone,
      isDefault: address.isDefault,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setAddressList((prev) => prev.filter((a) => a.id !== id));
  };

  const handleSetDefault = (id: string) => {
    setAddressList((prev) =>
      prev.map((a) => ({
        ...a,
        isDefault: a.id === id,
      })),
    );
  };

  const handleSave = () => {
    if (editingAddress) {
      // Editar
      setAddressList((prev) =>
        prev.map((a) =>
          a.id === editingAddress.id
            ? { ...a, ...formData }
            : formData.isDefault
              ? { ...a, isDefault: false }
              : a,
        ),
      );
    } else {
      // Novo
      const newAddress = {
        id: Date.now().toString(),
        ...formData,
      };
      if (formData.isDefault) {
        setAddressList((prev) => [
          ...prev.map((a) => ({ ...a, isDefault: false })),
          newAddress,
        ]);
      } else {
        setAddressList((prev) => [...prev, newAddress]);
      }
    }
    setIsDialogOpen(false);
  };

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
            <span className="text-gray-900">Endereços</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-red-600" />
                Os Meus Endereços
              </h1>
              <p className="text-gray-500">
                Gerencie os seus endereços de entrega
              </p>
            </div>
            <Button
              onClick={handleOpenNew}
              className="bg-red-600 hover:bg-red-700 gap-2"
            >
              <Plus className="w-4 h-4" />
              Adicionar Endereço
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {addressList.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Nenhum endereço guardado
            </h3>
            <p className="text-gray-500 mb-6">
              Adicione um endereço para agilizar as suas compras
            </p>
            <Button
              onClick={handleOpenNew}
              className="bg-red-600 hover:bg-red-700"
            >
              Adicionar Endereço
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {addressList.map((address, index) => (
              <motion.div
                key={address.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card
                  className={cn(
                    "relative overflow-hidden",
                    address.isDefault && "ring-2 ring-red-600",
                  )}
                >
                  {address.isDefault && (
                    <div className="absolute top-0 right-0 bg-red-600 text-white px-3 py-1 text-xs font-medium rounded-bl-lg">
                      Padrão
                    </div>
                  )}
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div
                        className={cn(
                          "w-12 h-12 rounded-full flex items-center justify-center",
                          address.type === "home"
                            ? "bg-blue-100"
                            : "bg-purple-100",
                        )}
                      >
                        {address.type === "home" ? (
                          <Home className="w-6 h-6 text-blue-600" />
                        ) : (
                          <Building2 className="w-6 h-6 text-purple-600" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-lg">
                            {address.name}
                          </h3>
                          {address.isDefault && (
                            <Badge
                              variant="outline"
                              className="text-red-600 border-red-200"
                            >
                              <Star className="w-3 h-3 mr-1 fill-current" />
                              Principal
                            </Badge>
                          )}
                        </div>
                        <p className="text-gray-600">
                          {address.firstName} {address.lastName}
                        </p>
                        <p className="text-gray-600">
                          {address.street}, {address.number}
                          {address.floor && ` - ${address.floor}`}
                        </p>
                        <p className="text-gray-600">
                          {address.postalCode} {address.city}
                        </p>
                        <p className="text-gray-600">{address.province}</p>
                        <p className="text-gray-500 text-sm mt-2">
                          {address.phone}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-6 pt-4 border-t">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(address)}
                        className="gap-1"
                      >
                        <Edit className="w-4 h-4" />
                        Editar
                      </Button>
                      {!address.isDefault && (
                        <>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleSetDefault(address.id)}
                            className="gap-1"
                          >
                            <Star className="w-4 h-4" />
                            Definir como padrão
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(address.id)}
                            className="gap-1 text-red-600 hover:text-red-700 hover:bg-red-50 ml-auto"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Add/Edit Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editingAddress ? "Editar Endereço" : "Novo Endereço"}
              </DialogTitle>
              <DialogDescription>
                {editingAddress
                  ? "Atualize as informações do endereço"
                  : "Adicione um novo endereço de entrega"}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              {/* Type Selection */}
              <div>
                <Label className="mb-2 block">Tipo de Endereço</Label>
                <RadioGroup
                  value={formData.type}
                  onValueChange={(value) =>
                    setFormData({ ...formData, type: value })
                  }
                  className="flex gap-4"
                >
                  <div
                    className={cn(
                      "flex items-center gap-2 p-3 border rounded-lg cursor-pointer",
                      formData.type === "home" && "border-blue-600 bg-blue-50",
                    )}
                    onClick={() => setFormData({ ...formData, type: "home" })}
                  >
                    <RadioGroupItem value="home" />
                    <Home className="w-4 h-4" />
                    <span>Casa</span>
                  </div>
                  <div
                    className={cn(
                      "flex items-center gap-2 p-3 border rounded-lg cursor-pointer",
                      formData.type === "work" &&
                        "border-purple-600 bg-purple-50",
                    )}
                    onClick={() => setFormData({ ...formData, type: "work" })}
                  >
                    <RadioGroupItem value="work" />
                    <Building2 className="w-4 h-4" />
                    <span>Trabalho</span>
                  </div>
                </RadioGroup>
              </div>

              {/* Name */}
              <div>
                <Label>Nome do Endereço</Label>
                <Input
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Ex: Casa, Trabalho, Mãe..."
                />
              </div>

              {/* Contact Name */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Nome</Label>
                  <Input
                    value={formData.firstName}
                    onChange={(e) =>
                      setFormData({ ...formData, firstName: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label>Apelido</Label>
                  <Input
                    value={formData.lastName}
                    onChange={(e) =>
                      setFormData({ ...formData, lastName: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Street */}
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <Label>Rua</Label>
                  <Input
                    value={formData.street}
                    onChange={(e) =>
                      setFormData({ ...formData, street: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label>Número</Label>
                  <Input
                    value={formData.number}
                    onChange={(e) =>
                      setFormData({ ...formData, number: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Floor */}
              <div>
                <Label>Andar / Porta (opcional)</Label>
                <Input
                  value={formData.floor}
                  onChange={(e) =>
                    setFormData({ ...formData, floor: e.target.value })
                  }
                  placeholder="Ex: 3º Esq."
                />
              </div>

              {/* City */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Código Postal</Label>
                  <Input
                    value={formData.postalCode}
                    onChange={(e) =>
                      setFormData({ ...formData, postalCode: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label>Cidade</Label>
                  <Input
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Province */}
              <div>
                <Label>Província</Label>
                <Select
                  value={formData.province}
                  onValueChange={(value) =>
                    setFormData({ ...formData, province: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {provinces.map((p) => (
                      <SelectItem key={p} value={p}>
                        {p}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Phone */}
              <div>
                <Label>Telefone de Contacto</Label>
                <Input
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="+34 600 000 000"
                />
              </div>

              {/* Default */}
              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={formData.isDefault}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, isDefault: checked as boolean })
                  }
                />
                <Label className="cursor-pointer">
                  Definir como endereço padrão
                </Label>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancelar
              </Button>
              <Button
                onClick={handleSave}
                className="bg-red-600 hover:bg-red-700"
              >
                {editingAddress ? "Guardar Alterações" : "Adicionar Endereço"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
