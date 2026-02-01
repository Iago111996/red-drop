"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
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
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Link, useRouter } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { useAuthStore, useCartStore, useCheckoutStore } from "@/store";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  Gift,
  Lock,
  MapPin,
  Phone,
  Shield,
  ShoppingCart,
  Truck,
  User,
} from "lucide-react";
import { useState } from "react";
import { z } from "zod";

// Schema de validação (definidos como tipos para evitar warning do ESLint)
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const _customerSchema = z.object({
  firstName: z.string().min(2, "Nome muito curto"),
  lastName: z.string().min(2, "Apelido muito curto"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(9, "Telefone inválido"),
  dni: z.string().optional(),
  isB2B: z.boolean().default(false),
  companyName: z.string().optional(),
  companyTaxId: z.string().optional(),
});

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const _addressSchema = z.object({
  street: z.string().min(5, "Morada muito curta"),
  number: z.string().min(1, "Número obrigatório"),
  floor: z.string().optional(),
  city: z.string().min(2, "Cidade obrigatória"),
  postalCode: z.string().min(4, "Código postal inválido"),
  province: z.string().min(2, "Província obrigatória"),
});

type CustomerData = z.infer<typeof _customerSchema>;
type AddressData = z.infer<typeof _addressSchema>;

const steps = [
  { id: 1, name: "Dados Pessoais", icon: User },
  { id: 2, name: "Endereço", icon: MapPin },
  { id: 3, name: "Entrega", icon: Truck },
  { id: 4, name: "Pagamento", icon: CreditCard },
  { id: 5, name: "Confirmação", icon: Check },
];

const deliveryOptions = [
  {
    id: "standard",
    name: "Entrega Standard",
    description: "Entrega em 48-72h",
    price: 4.9,
    freeFrom: 30,
    icon: Truck,
  },
  {
    id: "express",
    name: "Entrega Express",
    description: "Entrega em 24h",
    price: 9.9,
    freeFrom: 60,
    icon: Clock,
  },
  {
    id: "scheduled",
    name: "Entrega Agendada",
    description: "Escolha o dia e hora",
    price: 6.9,
    freeFrom: 50,
    icon: Calendar,
  },
];

const paymentMethods = [
  {
    id: "card",
    name: "Cartão de Crédito/Débito",
    description: "Visa, Mastercard, American Express",
    icon: CreditCard,
  },
  {
    id: "bizum",
    name: "Bizum",
    description: "Pagamento instantâneo",
    icon: Phone,
  },
  {
    id: "transfer",
    name: "Transferência Bancária",
    description: "Confirmar manualmente",
    icon: Building2,
  },
];

export default function CheckoutPage() {
  const router = useRouter();

  const { items, getSubtotal, getDiscount, clearCart } = useCartStore();
  useCheckoutStore(); // Keep store hydrated
  const { user } = useAuthStore();

  const [currentStep, setCurrentStep] = useState(1);
  const [customerData, setCustomerData] = useState<CustomerData>({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    phone: user?.phone || "",
    isB2B: false,
  });
  const [addressData, setAddressData] = useState<AddressData>({
    street: "",
    number: "",
    floor: "",
    city: "",
    postalCode: "",
    province: "Pontevedra",
  });
  const [deliveryMethod, setDeliveryMethod] = useState("standard");
  const [selectedPayment, setSelectedPayment] = useState("card");
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [orderNotes, setOrderNotes] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [giftWrap, setGiftWrap] = useState(false);
  const [giftMessage, setGiftMessage] = useState("");

  // Calcular totais
  const subtotal = getSubtotal();
  const discount = getDiscount();
  const selectedDelivery = deliveryOptions.find(
    (d) => d.id === deliveryMethod,
  )!;
  const shippingCost =
    subtotal >= selectedDelivery.freeFrom ? 0 : selectedDelivery.price;
  const giftWrapCost = giftWrap ? 3.0 : 0;
  const total = subtotal - discount + shippingCost + giftWrapCost;

  // Redirecionar se carrinho vazio
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="w-8 h-8 text-red-300" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Carrinho Vazio
            </h2>
            <p className="text-gray-500 mb-6">
              Adicione produtos ao carrinho antes de finalizar a compra.
            </p>
            <Link href="/shop/produtos">
              <Button className="bg-red-600 hover:bg-red-700">
                Ver Produtos
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const nextStep = () => setCurrentStep(Math.min(5, currentStep + 1));
  const prevStep = () => setCurrentStep(Math.max(1, currentStep - 1));

  const handlePlaceOrder = () => {
    // Aqui seria a integração com o backend
    clearCart();
    router.push("/shop/pedido-confirmado");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-red-600">
              🍓 Gota Vermelha
            </Link>
            <div className="flex items-center gap-2 text-gray-500">
              <Lock className="w-4 h-4" />
              <span className="text-sm">Checkout Seguro</span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-center">
            {steps.map((s, index) => (
              <div key={s.id} className="flex items-center">
                <div className="flex items-center">
                  <div
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                      currentStep > s.id
                        ? "bg-green-500 text-white"
                        : currentStep === s.id
                          ? "bg-red-600 text-white"
                          : "bg-gray-200 text-gray-500",
                    )}
                  >
                    {currentStep > s.id ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <s.icon className="w-5 h-5" />
                    )}
                  </div>
                  <span
                    className={cn(
                      "ml-2 text-sm font-medium hidden sm:block",
                      currentStep >= s.id ? "text-gray-900" : "text-gray-400",
                    )}
                  >
                    {s.name}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      "w-8 sm:w-16 h-1 mx-2 rounded",
                      currentStep > s.id ? "bg-green-500" : "bg-gray-200",
                    )}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {/* Step 1: Customer Data */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <User className="w-5 h-5 text-red-600" />
                        Dados Pessoais
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="firstName">Nome *</Label>
                          <Input
                            id="firstName"
                            value={customerData.firstName}
                            onChange={(e) =>
                              setCustomerData({
                                ...customerData,
                                firstName: e.target.value,
                              })
                            }
                            placeholder="João"
                          />
                        </div>
                        <div>
                          <Label htmlFor="lastName">Apelido *</Label>
                          <Input
                            id="lastName"
                            value={customerData.lastName}
                            onChange={(e) =>
                              setCustomerData({
                                ...customerData,
                                lastName: e.target.value,
                              })
                            }
                            placeholder="Silva"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={customerData.email}
                            onChange={(e) =>
                              setCustomerData({
                                ...customerData,
                                email: e.target.value,
                              })
                            }
                            placeholder="joao@exemplo.com"
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone">Telefone *</Label>
                          <Input
                            id="phone"
                            value={customerData.phone}
                            onChange={(e) =>
                              setCustomerData({
                                ...customerData,
                                phone: e.target.value,
                              })
                            }
                            placeholder="+34 600 000 000"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="dni">NIF/DNI (Opcional)</Label>
                        <Input
                          id="dni"
                          value={customerData.dni || ""}
                          onChange={(e) =>
                            setCustomerData({
                              ...customerData,
                              dni: e.target.value,
                            })
                          }
                          placeholder="12345678A"
                        />
                      </div>

                      <Separator />

                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="isB2B"
                          checked={customerData.isB2B}
                          onCheckedChange={(checked) =>
                            setCustomerData({
                              ...customerData,
                              isB2B: checked as boolean,
                            })
                          }
                        />
                        <Label htmlFor="isB2B" className="cursor-pointer">
                          Sou empresa (fatura com IVA)
                        </Label>
                      </div>

                      {customerData.isB2B && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4"
                        >
                          <div>
                            <Label htmlFor="companyName">
                              Nome da Empresa *
                            </Label>
                            <Input
                              id="companyName"
                              value={customerData.companyName || ""}
                              onChange={(e) =>
                                setCustomerData({
                                  ...customerData,
                                  companyName: e.target.value,
                                })
                              }
                              placeholder="Empresa SL"
                            />
                          </div>
                          <div>
                            <Label htmlFor="companyTaxId">
                              NIF da Empresa *
                            </Label>
                            <Input
                              id="companyTaxId"
                              value={customerData.companyTaxId || ""}
                              onChange={(e) =>
                                setCustomerData({
                                  ...customerData,
                                  companyTaxId: e.target.value,
                                })
                              }
                              placeholder="B12345678"
                            />
                          </div>
                        </motion.div>
                      )}

                      <div className="flex justify-end pt-4">
                        <Button
                          onClick={nextStep}
                          className="bg-red-600 hover:bg-red-700 gap-2"
                        >
                          Continuar
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {/* Step 2: Address */}
              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-red-600" />
                        Endereço de Entrega
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="col-span-2">
                          <Label htmlFor="street">Rua *</Label>
                          <Input
                            id="street"
                            value={addressData.street}
                            onChange={(e) =>
                              setAddressData({
                                ...addressData,
                                street: e.target.value,
                              })
                            }
                            placeholder="Rua Principal"
                          />
                        </div>
                        <div>
                          <Label htmlFor="number">Número *</Label>
                          <Input
                            id="number"
                            value={addressData.number}
                            onChange={(e) =>
                              setAddressData({
                                ...addressData,
                                number: e.target.value,
                              })
                            }
                            placeholder="123"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="floor">Andar / Porta (Opcional)</Label>
                        <Input
                          id="floor"
                          value={addressData.floor || ""}
                          onChange={(e) =>
                            setAddressData({
                              ...addressData,
                              floor: e.target.value,
                            })
                          }
                          placeholder="2º Direita"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="postalCode">Código Postal *</Label>
                          <Input
                            id="postalCode"
                            value={addressData.postalCode}
                            onChange={(e) =>
                              setAddressData({
                                ...addressData,
                                postalCode: e.target.value,
                              })
                            }
                            placeholder="36001"
                          />
                        </div>
                        <div>
                          <Label htmlFor="city">Cidade *</Label>
                          <Input
                            id="city"
                            value={addressData.city}
                            onChange={(e) =>
                              setAddressData({
                                ...addressData,
                                city: e.target.value,
                              })
                            }
                            placeholder="Pontevedra"
                          />
                        </div>
                        <div>
                          <Label htmlFor="province">Província *</Label>
                          <Select
                            value={addressData.province}
                            onValueChange={(value) =>
                              setAddressData({
                                ...addressData,
                                province: value,
                              })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Selecionar" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="A Coruña">A Coruña</SelectItem>
                              <SelectItem value="Lugo">Lugo</SelectItem>
                              <SelectItem value="Ourense">Ourense</SelectItem>
                              <SelectItem value="Pontevedra">
                                Pontevedra
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="flex justify-between pt-4">
                        <Button
                          variant="outline"
                          onClick={prevStep}
                          className="gap-2"
                        >
                          <ChevronLeft className="w-4 h-4" />
                          Voltar
                        </Button>
                        <Button
                          onClick={nextStep}
                          className="bg-red-600 hover:bg-red-700 gap-2"
                        >
                          Continuar
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {/* Step 3: Delivery */}
              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Truck className="w-5 h-5 text-red-600" />
                        Método de Entrega
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <RadioGroup
                        value={deliveryMethod}
                        onValueChange={setDeliveryMethod}
                      >
                        {deliveryOptions.map((option) => {
                          const isFree = subtotal >= option.freeFrom;
                          return (
                            <div
                              key={option.id}
                              className={cn(
                                "flex items-center space-x-4 p-4 border rounded-xl cursor-pointer transition-all",
                                deliveryMethod === option.id
                                  ? "border-red-600 bg-red-50"
                                  : "hover:border-gray-300",
                              )}
                              onClick={() => setDeliveryMethod(option.id)}
                            >
                              <RadioGroupItem value={option.id} />
                              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                                <option.icon className="w-5 h-5 text-gray-600" />
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <p className="font-medium">{option.name}</p>
                                  {isFree && (
                                    <Badge className="bg-green-100 text-green-700">
                                      Grátis
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-sm text-gray-500">
                                  {option.description}
                                </p>
                                {!isFree && (
                                  <p className="text-xs text-gray-400">
                                    Grátis a partir de €{option.freeFrom}
                                  </p>
                                )}
                              </div>
                              <div className="text-right">
                                {isFree ? (
                                  <p className="font-bold text-green-600">
                                    Grátis!
                                  </p>
                                ) : (
                                  <p className="font-bold">
                                    €{option.price.toFixed(2)}
                                  </p>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </RadioGroup>

                      {deliveryMethod === "scheduled" && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="grid grid-cols-2 gap-4 pt-4"
                        >
                          <div>
                            <Label htmlFor="scheduledDate">
                              Data de Entrega
                            </Label>
                            <Input
                              id="scheduledDate"
                              type="date"
                              value={scheduledDate}
                              onChange={(e) => setScheduledDate(e.target.value)}
                            />
                          </div>
                          <div>
                            <Label htmlFor="scheduledTime">Hora</Label>
                            <Select
                              value={scheduledTime}
                              onValueChange={setScheduledTime}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Selecionar hora" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="09-12">
                                  09:00 - 12:00
                                </SelectItem>
                                <SelectItem value="12-15">
                                  12:00 - 15:00
                                </SelectItem>
                                <SelectItem value="15-18">
                                  15:00 - 18:00
                                </SelectItem>
                                <SelectItem value="18-21">
                                  18:00 - 21:00
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </motion.div>
                      )}

                      <Separator />

                      {/* Gift Wrap Option */}
                      <div className="flex items-start space-x-4 p-4 border rounded-xl">
                        <Checkbox
                          id="giftWrap"
                          checked={giftWrap}
                          onCheckedChange={(checked) =>
                            setGiftWrap(checked as boolean)
                          }
                        />
                        <div className="flex-1">
                          <Label
                            htmlFor="giftWrap"
                            className="cursor-pointer flex items-center gap-2"
                          >
                            <Gift className="w-4 h-4 text-red-600" />
                            Embrulho para presente (+€3.00)
                          </Label>
                          {giftWrap && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              className="mt-3"
                            >
                              <Textarea
                                placeholder="Mensagem para o presente (opcional)"
                                value={giftMessage}
                                onChange={(e) => setGiftMessage(e.target.value)}
                                className="text-sm"
                              />
                            </motion.div>
                          )}
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="orderNotes">
                          Notas do Pedido (Opcional)
                        </Label>
                        <Textarea
                          id="orderNotes"
                          placeholder="Instruções especiais para entrega..."
                          value={orderNotes}
                          onChange={(e) => setOrderNotes(e.target.value)}
                        />
                      </div>

                      <div className="flex justify-between pt-4">
                        <Button
                          variant="outline"
                          onClick={prevStep}
                          className="gap-2"
                        >
                          <ChevronLeft className="w-4 h-4" />
                          Voltar
                        </Button>
                        <Button
                          onClick={nextStep}
                          className="bg-red-600 hover:bg-red-700 gap-2"
                        >
                          Continuar
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {/* Step 4: Payment */}
              {currentStep === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CreditCard className="w-5 h-5 text-red-600" />
                        Método de Pagamento
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <RadioGroup
                        value={selectedPayment}
                        onValueChange={setSelectedPayment}
                      >
                        {paymentMethods.map((method) => (
                          <div
                            key={method.id}
                            className={cn(
                              "flex items-center space-x-4 p-4 border rounded-xl cursor-pointer transition-all",
                              selectedPayment === method.id
                                ? "border-red-600 bg-red-50"
                                : "hover:border-gray-300",
                            )}
                            onClick={() => setSelectedPayment(method.id)}
                          >
                            <RadioGroupItem value={method.id} />
                            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                              <method.icon className="w-5 h-5 text-gray-600" />
                            </div>
                            <div>
                              <p className="font-medium">{method.name}</p>
                              <p className="text-sm text-gray-500">
                                {method.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </RadioGroup>

                      {selectedPayment === "card" && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="space-y-4 pt-4"
                        >
                          <div>
                            <Label htmlFor="cardNumber">Número do Cartão</Label>
                            <Input
                              id="cardNumber"
                              placeholder="1234 5678 9012 3456"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="expiry">Validade</Label>
                              <Input id="expiry" placeholder="MM/AA" />
                            </div>
                            <div>
                              <Label htmlFor="cvv">CVV</Label>
                              <Input id="cvv" placeholder="123" />
                            </div>
                          </div>
                          <div>
                            <Label htmlFor="cardName">Nome no Cartão</Label>
                            <Input id="cardName" placeholder="JOÃO SILVA" />
                          </div>
                        </motion.div>
                      )}

                      {selectedPayment === "bizum" && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="p-4 bg-blue-50 rounded-xl mt-4"
                        >
                          <p className="text-sm text-blue-700">
                            Receberá uma notificação no seu telemóvel para
                            confirmar o pagamento por Bizum.
                          </p>
                        </motion.div>
                      )}

                      {selectedPayment === "transfer" && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="p-4 bg-yellow-50 rounded-xl mt-4 space-y-2"
                        >
                          <p className="text-sm text-yellow-700 font-medium">
                            Dados para transferência:
                          </p>
                          <p className="text-sm text-yellow-700">
                            IBAN: ES12 3456 7890 1234 5678 9012
                            <br />
                            BIC: ABCDESMMXXX
                            <br />
                            Beneficiário: Gota Vermelha SL
                          </p>
                          <p className="text-xs text-yellow-600">
                            O pedido será processado após confirmação do
                            pagamento.
                          </p>
                        </motion.div>
                      )}

                      <Separator />

                      <div className="flex items-start space-x-2">
                        <Checkbox
                          id="acceptTerms"
                          checked={acceptTerms}
                          onCheckedChange={(checked) =>
                            setAcceptTerms(checked as boolean)
                          }
                        />
                        <Label
                          htmlFor="acceptTerms"
                          className="text-sm text-gray-600 cursor-pointer"
                        >
                          Li e aceito os{" "}
                          <Link
                            href="/legal/termos"
                            className="text-red-600 hover:underline"
                          >
                            Termos e Condições
                          </Link>{" "}
                          e a{" "}
                          <Link
                            href="/legal/privacidade"
                            className="text-red-600 hover:underline"
                          >
                            Política de Privacidade
                          </Link>
                        </Label>
                      </div>

                      <div className="flex justify-between pt-4">
                        <Button
                          variant="outline"
                          onClick={prevStep}
                          className="gap-2"
                        >
                          <ChevronLeft className="w-4 h-4" />
                          Voltar
                        </Button>
                        <Button
                          onClick={nextStep}
                          className="bg-red-600 hover:bg-red-700 gap-2"
                          disabled={!acceptTerms}
                        >
                          Rever Pedido
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {/* Step 5: Confirmation */}
              {currentStep === 5 && (
                <motion.div
                  key="step5"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-red-600" />
                        Rever e Confirmar
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Customer Info */}
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-medium flex items-center gap-2">
                            <User className="w-4 h-4 text-gray-400" />
                            Dados do Cliente
                          </h3>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setCurrentStep(1)}
                          >
                            Editar
                          </Button>
                        </div>
                        <p className="text-gray-600">
                          {customerData.firstName} {customerData.lastName}
                          <br />
                          {customerData.email}
                          <br />
                          {customerData.phone}
                        </p>
                      </div>

                      {/* Address Info */}
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-medium flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            Endereço de Entrega
                          </h3>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setCurrentStep(2)}
                          >
                            Editar
                          </Button>
                        </div>
                        <p className="text-gray-600">
                          {addressData.street}, {addressData.number}{" "}
                          {addressData.floor && `, ${addressData.floor}`}
                          <br />
                          {addressData.postalCode} {addressData.city}
                          <br />
                          {addressData.province}
                        </p>
                      </div>

                      {/* Delivery Info */}
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-medium flex items-center gap-2">
                            <Truck className="w-4 h-4 text-gray-400" />
                            Método de Entrega
                          </h3>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setCurrentStep(3)}
                          >
                            Editar
                          </Button>
                        </div>
                        <p className="text-gray-600">
                          {selectedDelivery.name} -{" "}
                          {selectedDelivery.description}
                        </p>
                      </div>

                      {/* Payment Info */}
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-medium flex items-center gap-2">
                            <CreditCard className="w-4 h-4 text-gray-400" />
                            Método de Pagamento
                          </h3>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setCurrentStep(4)}
                          >
                            Editar
                          </Button>
                        </div>
                        <p className="text-gray-600">
                          {
                            paymentMethods.find((p) => p.id === selectedPayment)
                              ?.name
                          }
                        </p>
                      </div>

                      {/* Products */}
                      <div>
                        <h3 className="font-medium mb-3">
                          Produtos ({items.length})
                        </h3>
                        <div className="space-y-2">
                          {items.map((item) => (
                            <div
                              key={item.product.id}
                              className="flex items-center justify-between py-2 border-b"
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-2xl">🍓</span>
                                <div>
                                  <p className="font-medium">
                                    {item.product.nameEs}
                                  </p>
                                  <p className="text-sm text-gray-500">
                                    Qtd: {item.quantity}
                                  </p>
                                </div>
                              </div>
                              <p className="font-medium">
                                €
                                {(
                                  item.product.priceB2C * item.quantity
                                ).toFixed(2)}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-between pt-4">
                        <Button
                          variant="outline"
                          onClick={prevStep}
                          className="gap-2"
                        >
                          <ChevronLeft className="w-4 h-4" />
                          Voltar
                        </Button>
                        <Button
                          onClick={handlePlaceOrder}
                          size="lg"
                          className="bg-green-600 hover:bg-green-700 gap-2"
                        >
                          <Lock className="w-4 h-4" />
                          Confirmar Pedido - €{total.toFixed(2)}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary Sidebar */}
          <div>
            <Card className="sticky top-32">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg">Resumo do Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Products */}
                <div className="space-y-3 max-h-48 overflow-y-auto">
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center gap-3"
                    >
                      <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center text-2xl">
                        🍓
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">
                          {item.product.nameEs}
                        </p>
                        <p className="text-xs text-gray-500">
                          x{item.quantity}
                        </p>
                      </div>
                      <p className="font-medium text-sm">
                        €{(item.product.priceB2C * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Totals */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Subtotal</span>
                    <span>€{subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Desconto</span>
                      <span>-€{discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-500">Envio</span>
                    {shippingCost === 0 ? (
                      <span className="text-green-600">Grátis</span>
                    ) : (
                      <span>€{shippingCost.toFixed(2)}</span>
                    )}
                  </div>
                  {giftWrap && (
                    <div className="flex justify-between">
                      <span className="text-gray-500">Embrulho</span>
                      <span>€{giftWrapCost.toFixed(2)}</span>
                    </div>
                  )}
                </div>

                <Separator />

                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-red-600">€{total.toFixed(2)}</span>
                </div>

                {/* Trust Badges */}
                <div className="flex items-center justify-center gap-4 pt-4 text-gray-400">
                  <Shield className="w-5 h-5" />
                  <Lock className="w-5 h-5" />
                  <CreditCard className="w-5 h-5" />
                </div>
                <p className="text-xs text-center text-gray-500">
                  Pagamento 100% seguro
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
