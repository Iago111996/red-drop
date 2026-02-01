"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Gift,
  Info,
  Minus,
  Plus,
  Shield,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Tag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

// Produtos sugeridos mockados
const suggestedProducts = [
  { id: "s1", name: "Geleia Artesanal 250g", price: 5.0, image: "🫙" },
  { id: "s2", name: "Fresas Congeladas 500g", price: 5.5, image: "🧊" },
  { id: "s3", name: "Pack Degustação", price: 12.0, image: "🎁" },
];

export default function CartPage() {
  const t = useTranslations("cart");
  const [couponCode, setCouponCode] = useState("");
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState(false);

  const {
    items,
    removeItem,
    updateQuantity,
    clearCart,
    applyCoupon,
    coupon,
    removeCoupon,
    getSubtotal,
    getDiscount,
    getTotal,
  } = useCartStore();

  const subtotal = getSubtotal();
  const discount = getDiscount();
  const shipping = subtotal >= 30 ? 0 : 4.9;
  const total = getTotal() + shipping;

  const handleApplyCoupon = () => {
    setCouponError("");
    setCouponSuccess(false);

    if (!couponCode.trim()) {
      setCouponError("Por favor, insira um código de cupão");
      return;
    }

    // Cupões válidos de demonstração
    const validCoupons: Record<
      string,
      { code: string; discount: number; type: "percentage" | "fixed" }
    > = {
      BIENVENIDO: { code: "BIENVENIDO", discount: 10, type: "percentage" },
      MORANGO10: { code: "MORANGO10", discount: 10, type: "fixed" },
      FRESA20: { code: "FRESA20", discount: 20, type: "percentage" },
    };

    const couponUpper = couponCode.toUpperCase();
    if (validCoupons[couponUpper]) {
      applyCoupon(validCoupons[couponUpper]);
      setCouponSuccess(true);
      setCouponCode("");
    } else {
      setCouponError("Cupão inválido ou expirado");
    }
  };

  const handleRemoveCoupon = () => {
    removeCoupon();
    setCouponSuccess(false);
  };

  // Calcular quanto falta para frete grátis
  const freeShippingThreshold = 30;
  const remainingForFreeShipping = Math.max(
    0,
    freeShippingThreshold - subtotal,
  );
  const freeShippingProgress = Math.min(
    100,
    (subtotal / freeShippingThreshold) * 100,
  );

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 py-16">
          <motion.div
            className="max-w-md mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="w-12 h-12 text-red-300" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              O seu carrinho está vazio
            </h1>
            <p className="text-gray-500 mb-8">
              Parece que ainda não adicionou nenhum produto ao carrinho. Explore
              a nossa loja e descubra os nossos deliciosos morangos!
            </p>
            <Link href="/shop/produtos">
              <Button size="lg" className="bg-red-600 hover:bg-red-700 gap-2">
                <ShoppingBag className="w-5 h-5" />
                Explorar Produtos
              </Button>
            </Link>
          </motion.div>

          {/* Produtos Sugeridos */}
          <div className="mt-16 max-w-3xl mx-auto">
            <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">
              Talvez goste de...
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {suggestedProducts.map((product) => (
                <Card
                  key={product.id}
                  className="group hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-4">
                    <div className="bg-gradient-to-br from-red-50 to-white rounded-xl h-24 flex items-center justify-center mb-3">
                      <span className="text-5xl group-hover:scale-110 transition-transform">
                        {product.image}
                      </span>
                    </div>
                    <h3 className="font-medium text-gray-900 mb-1">
                      {product.name}
                    </h3>
                    <p className="text-red-600 font-bold">
                      €{product.price.toFixed(2)}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center gap-2 text-sm">
            <Link
              href="/"
              className="text-gray-500 hover:text-red-600 transition-colors"
            >
              Início
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <span className="text-gray-900 font-medium">Carrinho</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">
              {t("title")}
            </h1>
            <p className="text-gray-500">
              {items.length} {items.length === 1 ? "produto" : "produtos"} no
              carrinho
            </p>
          </div>
          <Button
            variant="ghost"
            onClick={clearCart}
            className="text-gray-500 hover:text-red-600"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Limpar carrinho
          </Button>
        </div>

        {/* Free Shipping Progress */}
        {remainingForFreeShipping > 0 && (
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Truck className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-700">
                      Adiciona mais{" "}
                      <span className="font-bold text-green-600">
                        €{remainingForFreeShipping.toFixed(2)}
                      </span>{" "}
                      para conseguir{" "}
                      <span className="font-bold">frete grátis!</span>
                    </p>
                    <div className="mt-2 h-2 bg-green-100 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${freeShippingProgress}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {subtotal >= freeShippingThreshold && (
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Card className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-medium">
                    🎉 Parabéns! Tem frete grátis neste pedido!
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.product.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="flex flex-col sm:flex-row">
                        {/* Product Image */}
                        <Link
                          href={`/shop/produto/${item.product.slug}`}
                          className="sm:w-40 flex-shrink-0"
                        >
                          <div className="bg-gradient-to-br from-red-50 to-white h-32 sm:h-full flex items-center justify-center">
                            <span className="text-6xl hover:scale-110 transition-transform">
                              🍓
                            </span>
                          </div>
                        </Link>

                        {/* Product Details */}
                        <div className="flex-1 p-4 sm:p-5">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <Link href={`/shop/produto/${item.product.slug}`}>
                                <h3 className="font-semibold text-gray-900 hover:text-red-600 transition-colors">
                                  {item.product.nameEs}
                                </h3>
                              </Link>
                              <p className="text-sm text-gray-500">
                                {item.product.unit}
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeItem(item.product.id)}
                              className="text-gray-400 hover:text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>

                          <div className="flex items-center justify-between">
                            {/* Quantity Selector */}
                            <div className="flex items-center border rounded-lg overflow-hidden">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity - 1,
                                  )
                                }
                                className="w-9 h-9 flex items-center justify-center hover:bg-gray-100 transition-colors"
                                disabled={item.quantity <= 1}
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-10 text-center font-medium">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity + 1,
                                  )
                                }
                                className="w-9 h-9 flex items-center justify-center hover:bg-gray-100 transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            {/* Price */}
                            <div className="text-right">
                              <p className="text-lg font-bold text-gray-900">
                                €
                                {(
                                  item.product.priceB2C * item.quantity
                                ).toFixed(2)}
                              </p>
                              <p className="text-sm text-gray-500">
                                €{item.product.priceB2C.toFixed(2)} / un.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Continue Shopping */}
            <Link href="/shop/produtos">
              <Button variant="outline" className="w-full gap-2 mt-4">
                <ArrowLeft className="w-4 h-4" />
                Continuar comprando
              </Button>
            </Link>
          </div>

          {/* Order Summary */}
          <div className="space-y-4">
            <Card className="sticky top-24">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-red-600" />
                  Resumo do Pedido
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Coupon */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Tag className="w-4 h-4" />
                    Código de Desconto
                  </label>

                  {coupon ? (
                    <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-600" />
                        <span className="font-medium text-green-700">
                          {coupon.code}
                        </span>
                        <Badge className="bg-green-100 text-green-700">
                          {coupon.type === "percentage"
                            ? `-${coupon.discount}%`
                            : `-€${coupon.discount}`}
                        </Badge>
                      </div>
                      <button
                        onClick={handleRemoveCoupon}
                        className="text-gray-400 hover:text-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <Input
                        placeholder="Ex: BIENVENIDO"
                        value={couponCode}
                        onChange={(e) =>
                          setCouponCode(e.target.value.toUpperCase())
                        }
                        className={cn(
                          couponError &&
                            "border-red-500 focus-visible:ring-red-500",
                        )}
                      />
                      <Button onClick={handleApplyCoupon} variant="outline">
                        Aplicar
                      </Button>
                    </div>
                  )}

                  {couponError && (
                    <p className="text-sm text-red-500 mt-1">{couponError}</p>
                  )}
                  {couponSuccess && !coupon && (
                    <p className="text-sm text-green-600 mt-1">
                      Cupão aplicado com sucesso!
                    </p>
                  )}
                </div>

                <Separator />

                {/* Price Breakdown */}
                <div className="space-y-3">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>€{subtotal.toFixed(2)}</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Desconto</span>
                      <span>-€{discount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-gray-600">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger className="flex items-center gap-1">
                          <span>Envio</span>
                          <Info className="w-3 h-3 text-gray-400" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Frete grátis em pedidos acima de €30</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    {shipping === 0 ? (
                      <span className="text-green-600 font-medium">
                        Grátis!
                      </span>
                    ) : (
                      <span>€{shipping.toFixed(2)}</span>
                    )}
                  </div>

                  <Separator />

                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-red-600">€{total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Checkout Button */}
                <Link href="/shop/checkout">
                  <Button
                    size="lg"
                    className="w-full bg-red-600 hover:bg-red-700 h-14 text-lg gap-2"
                  >
                    Finalizar Compra
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </Link>

                {/* Trust Badges */}
                <div className="grid grid-cols-3 gap-2 pt-4">
                  <div className="text-center">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-1">
                      <Shield className="w-5 h-5 text-gray-600" />
                    </div>
                    <p className="text-xs text-gray-500">Pagamento Seguro</p>
                  </div>
                  <div className="text-center">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-1">
                      <Truck className="w-5 h-5 text-gray-600" />
                    </div>
                    <p className="text-xs text-gray-500">Entrega 24-48h</p>
                  </div>
                  <div className="text-center">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-1">
                      <Gift className="w-5 h-5 text-gray-600" />
                    </div>
                    <p className="text-xs text-gray-500">Frescura 100%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Help Card */}
            <Card className="bg-gray-50 border-dashed">
              <CardContent className="p-4 text-center">
                <p className="text-sm text-gray-600 mb-2">Precisa de ajuda?</p>
                <p className="text-sm">
                  <a
                    href="tel:+34600000000"
                    className="text-red-600 hover:text-red-700 font-medium"
                  >
                    +34 600 000 000
                  </a>
                </p>
                <p className="text-xs text-gray-500 mt-1">Seg-Sex: 9h-18h</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
