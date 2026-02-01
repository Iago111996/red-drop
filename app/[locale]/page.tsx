"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Clock,
  Heart,
  Leaf,
  MapPin,
  ShoppingCart,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { useTranslations } from "next-intl";

// Dados mockados para demonstração
const featuredProducts = [
  {
    id: "1",
    slug: "fresas-frescas-500g",
    name: "Fresas Frescas 500g",
    description: "Morangos frescos colhidos no dia",
    price: 7.5,
    comparePrice: 9.0,
    image: "🍓",
    badge: "Popular",
    rating: 4.9,
    reviews: 128,
    category: "fresh",
  },
  {
    id: "2",
    slug: "fresas-frescas-1kg",
    name: "Fresas Frescas 1kg",
    description: "Pack familiar de morangos frescos",
    price: 14.0,
    comparePrice: null,
    image: "🍓",
    badge: "Melhor Valor",
    rating: 4.8,
    reviews: 95,
    category: "fresh",
  },
  {
    id: "3",
    slug: "mermelada-artesanal-250g",
    name: "Geleia Artesanal 250g",
    description: "Geleia caseira sem conservantes",
    price: 5.0,
    comparePrice: null,
    image: "🫙",
    badge: "Artesanal",
    rating: 4.9,
    reviews: 67,
    category: "jam",
  },
  {
    id: "4",
    slug: "fresas-congeladas-500g",
    name: "Fresas Congeladas 500g",
    description: "Perfeitas para smoothies",
    price: 5.5,
    comparePrice: 6.5,
    image: "🧊",
    badge: "Prático",
    rating: 4.7,
    reviews: 43,
    category: "frozen",
  },
];

const subscriptionPlans = [
  { frequency: "Semanal", discount: "15%", deliveries: "4x/mês" },
  { frequency: "Quinzenal", discount: "12%", deliveries: "2x/mês" },
  { frequency: "Mensal", discount: "10%", deliveries: "1x/mês" },
];

const testimonials = [
  {
    name: "María García",
    location: "A Coruña",
    rating: 5,
    comment:
      "¡Las mejores fresas que he probado! Súper frescas y el sabor es increíble.",
    avatar: "👩",
  },
  {
    name: "Carlos Rodríguez",
    location: "Oleiros",
    rating: 5,
    comment: "Servicio excelente, entrega puntual. Mis hijos las adoran.",
    avatar: "👨",
  },
  {
    name: "Ana Martínez",
    location: "Santiago",
    rating: 5,
    comment:
      "La suscripción es muy conveniente. Siempre tenemos fresas frescas en casa.",
    avatar: "👩‍🦰",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function HomePage() {
  const t = useTranslations("hero");
  const tFeatures = useTranslations("features");
  const tProducts = useTranslations("products");
  const tSubscriptions = useTranslations("subscriptions");

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-white to-green-50">
          <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-5" />
          {/* Decorative elements */}
          <div className="absolute top-20 left-10 text-6xl opacity-20 animate-bounce">
            🍓
          </div>
          <div className="absolute bottom-40 right-20 text-5xl opacity-20 animate-pulse">
            🍓
          </div>
          <div className="absolute top-40 right-40 text-4xl opacity-10 animate-bounce delay-300">
            🌿
          </div>
        </div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="text-center lg:text-left"
            >
              <Badge className="mb-4 bg-green-100 text-green-700 hover:bg-green-100">
                <Leaf className="w-3 h-3 mr-1" />
                Cultivo Semi-Hidropônico Sustentável
              </Badge>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                {t("title").split("Galicia")[0]}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-500">
                  Galicia
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
                {t("subtitle")}
              </p>

              {/* Features Pills */}
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                  <Clock className="w-4 h-4 text-red-500" />
                  <span className="text-sm font-medium">Entrega 24h</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                  <Truck className="w-4 h-4 text-red-500" />
                  <span className="text-sm font-medium">Gratis desde 15€</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                  <MapPin className="w-4 h-4 text-red-500" />
                  <span className="text-sm font-medium">Km 0</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/shop/produtos">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white shadow-lg shadow-red-500/30 rounded-full px-8 group"
                  >
                    {t("cta")}
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/shop/assinaturas">
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full px-8 border-2 hover:bg-red-50 hover:border-red-300"
                  >
                    {t("ctaSecondary")}
                  </Button>
                </Link>
              </div>

              {/* Social Proof */}
              <div className="flex items-center gap-4 mt-8 justify-center lg:justify-start">
                <div className="flex -space-x-2">
                  {["👩", "👨", "👩‍🦰", "🧑"].map((emoji, i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-lg border-2 border-white"
                    >
                      {emoji}
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-gray-600">
                    <span className="font-semibold text-gray-900">+500</span>{" "}
                    clientes satisfeitos
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Hero Image/Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                {/* Main circle */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-100 to-red-200 rounded-full animate-pulse" />
                <div className="absolute inset-4 bg-gradient-to-br from-red-50 to-white rounded-full shadow-2xl" />

                {/* Strawberry illustration */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[180px] drop-shadow-2xl animate-bounce">
                    🍓
                  </span>
                </div>

                {/* Floating badges */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="absolute top-10 -left-4 bg-white rounded-2xl shadow-xl p-4"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Leaf className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">100%</p>
                      <p className="font-semibold text-sm">Sustentável</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                  className="absolute bottom-20 -right-4 bg-white rounded-2xl shadow-xl p-4"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Colhido</p>
                      <p className="font-semibold text-sm">Hoje</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              {
                icon: Sparkles,
                color: "red",
                title: tFeatures("fresh.title"),
                desc: tFeatures("fresh.description"),
              },
              {
                icon: Leaf,
                color: "green",
                title: tFeatures("sustainable.title"),
                desc: tFeatures("sustainable.description"),
              },
              {
                icon: MapPin,
                color: "blue",
                title: tFeatures("local.title"),
                desc: tFeatures("local.description"),
              },
              {
                icon: Truck,
                color: "purple",
                title: tFeatures("fast.title"),
                desc: tFeatures("fast.description"),
              },
            ].map((feature, index) => (
              <motion.div key={index} variants={fadeInUp} className="group">
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-white to-gray-50">
                  <CardContent className="p-6 text-center">
                    <div
                      className={cn(
                        "w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110",
                        feature.color === "red" && "bg-red-100",
                        feature.color === "green" && "bg-green-100",
                        feature.color === "blue" && "bg-blue-100",
                        feature.color === "purple" && "bg-purple-100",
                      )}
                    >
                      <feature.icon
                        className={cn(
                          "w-8 h-8",
                          feature.color === "red" && "text-red-600",
                          feature.color === "green" && "text-green-600",
                          feature.color === "blue" && "text-blue-600",
                          feature.color === "purple" && "text-purple-600",
                        )}
                      />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{feature.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="mb-4 bg-red-100 text-red-700">
              <Star className="w-3 h-3 mr-1 fill-current" />
              {tProducts("featured")}
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {tProducts("title")}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Selecione entre os nossos morangos frescos, congelados e geleias
              artesanais
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {featuredProducts.map((product) => (
              <motion.div key={product.id} variants={fadeInUp}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-12">
            <Link href="/shop/produtos">
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 group"
              >
                Ver todos os produtos
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Subscription Section */}
      <section className="py-20 bg-gradient-to-r from-red-600 via-red-500 to-red-600 text-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-9xl">🍓</div>
          <div className="absolute bottom-10 right-10 text-9xl">🍓</div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge className="mb-4 bg-white/20 text-white hover:bg-white/30">
                <Sparkles className="w-3 h-3 mr-1" />
                Poupe até 15%
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                {tSubscriptions("title")}
              </h2>
              <p className="text-red-100 text-lg mb-8">
                {tSubscriptions("subtitle")}
              </p>

              <ul className="space-y-4 mb-8">
                {[
                  tSubscriptions("benefits.discount"),
                  tSubscriptions("benefits.priority"),
                  tSubscriptions("benefits.flexibility"),
                  tSubscriptions("benefits.exclusive"),
                ].map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4" />
                    </div>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <Link href="/shop/assinaturas">
                <Button
                  size="lg"
                  className="bg-white text-red-600 hover:bg-red-50 rounded-full px-8 group"
                >
                  Começar Subscrição
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid gap-4"
            >
              {subscriptionPlans.map((plan, index) => (
                <Card
                  key={index}
                  className={cn(
                    "border-0 transition-all duration-300 hover:scale-105",
                    index === 0
                      ? "bg-white shadow-xl"
                      : "bg-white/10 backdrop-blur",
                  )}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3
                          className={cn(
                            "font-bold text-xl",
                            index === 0 ? "text-gray-900" : "text-white",
                          )}
                        >
                          {plan.frequency}
                        </h3>
                        <p
                          className={cn(
                            "text-sm",
                            index === 0 ? "text-gray-600" : "text-red-100",
                          )}
                        >
                          {plan.deliveries}
                        </p>
                      </div>
                      <Badge
                        className={cn(
                          "text-lg font-bold px-4 py-2",
                          index === 0
                            ? "bg-red-100 text-red-600"
                            : "bg-white/20 text-white",
                        )}
                      >
                        -{plan.discount}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="mb-4 bg-yellow-100 text-yellow-700">
              <Star className="w-3 h-3 mr-1 fill-current" />
              +500 avaliações 5 estrelas
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              O que dizem os nossos clientes
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-1 mb-4">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                    <p className="text-gray-600 mb-6 italic">
                      &ldquo;{testimonial.comment}&rdquo;
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-2xl">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">
                          {testimonial.name}
                        </p>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {testimonial.location}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-green-600 to-green-500 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-5 left-5 text-6xl">🌿</div>
              <div className="absolute bottom-5 right-5 text-6xl">🍓</div>
            </div>

            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Pronto para experimentar?
              </h2>
              <p className="text-green-100 mb-8 text-lg">
                Faça o seu primeiro pedido hoje e receba 10% de desconto com o
                código <strong>BIENVENIDO</strong>
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/shop/produtos">
                  <Button
                    size="lg"
                    className="bg-white text-green-600 hover:bg-green-50 rounded-full px-8"
                  >
                    Comprar Agora
                  </Button>
                </Link>
                <Link href="/contacto">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white/10 rounded-full px-8"
                  >
                    Contactar
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

// Product Card Component
function ProductCard({ product }: { product: (typeof featuredProducts)[0] }) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      sku: product.slug,
      nameEs: product.name,
      nameGl: product.name,
      nameEn: product.name,
      slug: product.slug,
      descriptionEs: product.description,
      descriptionGl: product.description,
      descriptionEn: product.description,
      category: product.category as
        | "fresh"
        | "frozen"
        | "jam"
        | "pack"
        | "other",
      priceB2C: product.price,
      priceB2B: product.price * 0.8,
      unit: "500g",
      stockQuantity: 100,
      isActive: true,
      isFeatured: true,
      imageUrls: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  };

  return (
    <Card className="group h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
      {/* Image Section */}
      <div className="relative bg-gradient-to-br from-red-50 to-white p-6 h-48">
        {product.badge && (
          <Badge className="absolute top-3 left-3 bg-red-600 text-white">
            {product.badge}
          </Badge>
        )}
        <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50">
          <Heart className="w-4 h-4 text-gray-400 hover:text-red-500 transition-colors" />
        </button>

        <div className="h-full flex items-center justify-center text-7xl group-hover:scale-110 transition-transform duration-300">
          {product.image}
        </div>
      </div>

      {/* Content Section */}
      <CardContent className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star
                key={i}
                className={cn(
                  "w-3 h-3",
                  i <= Math.floor(product.rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "fill-gray-200 text-gray-200",
                )}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>

        <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-red-600 transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-gray-500 mb-3">{product.description}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-red-600">
              €{product.price.toFixed(2)}
            </span>
            {product.comparePrice && (
              <span className="text-sm text-gray-400 line-through">
                €{product.comparePrice.toFixed(2)}
              </span>
            )}
          </div>
          <Button
            size="sm"
            onClick={handleAddToCart}
            className="rounded-full bg-red-600 hover:bg-red-700"
          >
            <ShoppingCart className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
