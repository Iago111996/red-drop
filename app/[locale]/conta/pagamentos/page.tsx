"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle,
  ChevronRight,
  CreditCard,
  Lock,
  Plus,
  Shield,
  Star,
  Trash2,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

// Dados mockados
const paymentMethods = [
  {
    id: "1",
    type: "card",
    brand: "visa",
    last4: "4242",
    expMonth: 12,
    expYear: 2026,
    isDefault: true,
    holderName: "João Silva",
  },
  {
    id: "2",
    type: "card",
    brand: "mastercard",
    last4: "8888",
    expMonth: 8,
    expYear: 2025,
    isDefault: false,
    holderName: "João Silva",
  },
  {
    id: "3",
    type: "sepa",
    last4: "1234",
    bankName: "Abanca",
    isDefault: false,
    holderName: "João Silva",
  },
];

const CardBrandLogo = ({ brand }: { brand: string }) => {
  const logos: Record<string, React.ReactNode> = {
    visa: (
      <div className="w-12 h-8 bg-blue-900 rounded flex items-center justify-center text-white text-xs font-bold">
        VISA
      </div>
    ),
    mastercard: (
      <div className="w-12 h-8 flex items-center justify-center">
        <div className="w-5 h-5 rounded-full bg-red-500 -mr-2" />
        <div className="w-5 h-5 rounded-full bg-yellow-500" />
      </div>
    ),
    amex: (
      <div className="w-12 h-8 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">
        AMEX
      </div>
    ),
  };

  return logos[brand] || <CreditCard className="w-8 h-8 text-gray-400" />;
};

export default function PaymentMethodsPage() {
  const t = useTranslations("account");
  const [methods, setMethods] = useState(paymentMethods);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [newCard, setNewCard] = useState({
    number: "",
    expiry: "",
    cvc: "",
    name: "",
  });

  const handleSetDefault = (id: string) => {
    setMethods((prev) =>
      prev.map((m) => ({
        ...m,
        isDefault: m.id === id,
      })),
    );
  };

  const handleDelete = () => {
    if (deleteId) {
      setMethods((prev) => prev.filter((m) => m.id !== deleteId));
      setDeleteId(null);
    }
  };

  const handleAddCard = () => {
    // Simulação de adicionar cartão
    const newMethod = {
      id: Date.now().toString(),
      type: "card" as const,
      brand: "visa",
      last4: newCard.number.slice(-4) || "0000",
      expMonth: parseInt(newCard.expiry.split("/")[0]) || 12,
      expYear: parseInt("20" + newCard.expiry.split("/")[1]) || 2025,
      isDefault: methods.length === 0,
      holderName: newCard.name,
    };
    setMethods((prev) => [...prev, newMethod]);
    setNewCard({ number: "", expiry: "", cvc: "", name: "" });
    setIsAddDialogOpen(false);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(" ") : value;
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) {
      return v.substring(0, 2) + "/" + v.substring(2, 4);
    }
    return v;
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
            <span className="text-gray-900">Métodos de Pagamento</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <CreditCard className="w-6 h-6 text-red-600" />
                Métodos de Pagamento
              </h1>
              <p className="text-gray-500 mt-1">
                Gerir os seus cartões e métodos de pagamento
              </p>
            </div>
            <Button
              className="bg-red-600 hover:bg-red-700"
              onClick={() => setIsAddDialogOpen(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Adicionar cartão
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Security Notice */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-8 flex items-start gap-3">
          <Shield className="w-5 h-5 text-green-600 mt-0.5" />
          <div>
            <p className="font-medium text-green-800">Pagamentos seguros</p>
            <p className="text-sm text-green-700">
              Os seus dados de pagamento são encriptados e processados de forma
              segura via Stripe. Nunca armazenamos os dados completos do seu
              cartão.
            </p>
          </div>
        </div>

        {methods.length === 0 ? (
          /* Empty State */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CreditCard className="w-12 h-12 text-gray-300" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Nenhum método de pagamento
            </h2>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              Adicione um cartão de crédito ou débito para fazer compras mais
              rápidas e seguras.
            </p>
            <Button
              className="bg-red-600 hover:bg-red-700"
              onClick={() => setIsAddDialogOpen(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Adicionar primeiro cartão
            </Button>
          </motion.div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {methods.map((method) => (
                <motion.div
                  key={method.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                >
                  <Card
                    className={cn(
                      "transition-all",
                      method.isDefault && "ring-2 ring-red-600",
                    )}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          {method.type === "card" ? (
                            <CardBrandLogo brand={method.brand!} />
                          ) : (
                            <div className="w-12 h-8 bg-gray-200 rounded flex items-center justify-center text-xs font-medium">
                              SEPA
                            </div>
                          )}
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-semibold">
                                {method.type === "card"
                                  ? `•••• •••• •••• ${method.last4}`
                                  : `${method.bankName} •••• ${method.last4}`}
                              </p>
                              {method.isDefault && (
                                <Badge className="bg-red-100 text-red-700">
                                  <Star className="w-3 h-3 mr-1" />
                                  Predefinido
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-500">
                              {method.type === "card"
                                ? `Expira ${method.expMonth}/${method.expYear}`
                                : "Débito direto"}
                              {" · "}
                              {method.holderName}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {!method.isDefault && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleSetDefault(method.id)}
                            >
                              Definir como predefinido
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            onClick={() => setDeleteId(method.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Add Card Info */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6 text-center">
              <Lock className="w-8 h-8 text-gray-400 mx-auto mb-3" />
              <h3 className="font-semibold mb-1">Encriptação SSL</h3>
              <p className="text-sm text-gray-500">
                Todos os dados são encriptados com tecnologia SSL de 256 bits
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Shield className="w-8 h-8 text-gray-400 mx-auto mb-3" />
              <h3 className="font-semibold mb-1">Proteção antifraude</h3>
              <p className="text-sm text-gray-500">
                Sistema avançado de deteção e prevenção de fraudes
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <CheckCircle className="w-8 h-8 text-gray-400 mx-auto mb-3" />
              <h3 className="font-semibold mb-1">PCI DSS</h3>
              <p className="text-sm text-gray-500">
                Conformidade com os padrões de segurança de cartões
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Add Card Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Adicionar cartão</DialogTitle>
            <DialogDescription>
              Adicione um novo cartão de crédito ou débito
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="cardNumber">Número do cartão</Label>
              <div className="relative">
                <Input
                  id="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  value={newCard.number}
                  onChange={(e) =>
                    setNewCard({
                      ...newCard,
                      number: formatCardNumber(e.target.value),
                    })
                  }
                  maxLength={19}
                  className="pl-10"
                />
                <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expiry">Validade</Label>
                <Input
                  id="expiry"
                  placeholder="MM/AA"
                  value={newCard.expiry}
                  onChange={(e) =>
                    setNewCard({
                      ...newCard,
                      expiry: formatExpiry(e.target.value),
                    })
                  }
                  maxLength={5}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cvc">CVC</Label>
                <Input
                  id="cvc"
                  placeholder="123"
                  value={newCard.cvc}
                  onChange={(e) =>
                    setNewCard({
                      ...newCard,
                      cvc: e.target.value.replace(/\D/g, "").slice(0, 4),
                    })
                  }
                  maxLength={4}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Nome no cartão</Label>
              <Input
                id="name"
                placeholder="Nome como aparece no cartão"
                value={newCard.name}
                onChange={(e) =>
                  setNewCard({ ...newCard, name: e.target.value })
                }
              />
            </div>

            <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
              <Lock className="w-4 h-4 text-gray-500" />
              <p className="text-sm text-gray-600">
                Os seus dados são processados de forma segura via Stripe
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancelar
            </Button>
            <Button
              className="bg-red-600 hover:bg-red-700"
              onClick={handleAddCard}
              disabled={
                !newCard.number ||
                !newCard.expiry ||
                !newCard.cvc ||
                !newCard.name
              }
            >
              Adicionar cartão
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remover método de pagamento</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja remover este método de pagamento? Esta ação
              não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              className="bg-red-600 hover:bg-red-700"
              onClick={handleDelete}
            >
              Remover
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
