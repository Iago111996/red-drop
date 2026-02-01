"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store";
import { motion } from "framer-motion";
import {
  Check,
  ChevronRight,
  Clock,
  Heart,
  Leaf,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  Share2,
  Shield,
  ShoppingCart,
  Star,
  ThumbsUp,
  Truck,
} from "lucide-react";
import { notFound } from "next/navigation";
import { useState } from "react";

// Tipo para o produto
interface ProductData {
  id: string;
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  comparePrice: number;
  image: string;
  images: string[];
  badge: string;
  rating: number;
  reviews: number;
  category: string;
  unit: string;
  inStock: boolean;
  stockQuantity: number;
  sku: string;
  origin: string;
  harvest: string;
  storage: string;
  shelfLife: string;
  nutritionalInfo: {
    calories: number;
    carbs: number;
    protein: number;
    fat: number;
    fiber: number;
    vitaminC: number;
  };
  relatedProducts: string[];
}

// Dados mockados
const products: Record<string, ProductData> = {
  "fresas-frescas-500g": {
    id: "2",
    slug: "fresas-frescas-500g",
    name: "Fresas Frescas 500g",
    description: "Morangos frescos colhidos no dia",
    longDescription: `Os nossos morangos frescos são cultivados com todo o cuidado nas terras férteis da Galícia, 
    onde o clima atlântico proporciona as condições perfeitas para desenvolver um sabor intenso e doce.

    Cada morango é colhido à mão no ponto ideal de maturação para garantir a máxima qualidade e frescura.
    São selecionados cuidadosamente para que chegue apenas o melhor à sua mesa.`,
    price: 7.5,
    comparePrice: 9.0,
    image: "🍓",
    images: ["🍓", "🍓", "🍓", "🍓"],
    badge: "Popular",
    rating: 4.9,
    reviews: 128,
    category: "fresh",
    unit: "500g",
    inStock: true,
    stockQuantity: 45,
    sku: "FF-500G-001",
    origin: "Galícia, España",
    harvest: "Colhido diariamente",
    storage: "Manter refrigerado entre 2-4°C",
    shelfLife: "5-7 dias",
    nutritionalInfo: {
      calories: 32,
      carbs: 7.7,
      protein: 0.7,
      fat: 0.3,
      fiber: 2,
      vitaminC: 58,
    },
    relatedProducts: [
      "fresas-frescas-250g",
      "fresas-frescas-1kg",
      "mermelada-artesanal-250g",
    ],
  },
};

const productData: ProductData | undefined = products["fresas-frescas-500g"];

// Reviews mockados
const reviewsData = [
  {
    id: "1",
    name: "María García",
    rating: 5,
    date: "2024-01-15",
    title: "Qualidade excepcional!",
    content:
      "Os morangos chegaram super frescos e com um sabor incrível. Vou repetir com certeza!",
    helpful: 24,
    verified: true,
  },
  {
    id: "2",
    name: "João Silva",
    rating: 5,
    date: "2024-01-10",
    title: "Os melhores que já provei",
    content:
      "Nunca tinha provado morangos tão doces e sumarentos. A entrega foi rápida e o packaging perfeito.",
    helpful: 18,
    verified: true,
  },
  {
    id: "3",
    name: "Ana Rodríguez",
    rating: 4,
    date: "2024-01-05",
    title: "Muito bom",
    content:
      "Morangos de excelente qualidade. Só não dou 5 estrelas porque alguns vieram um pouco maduros demais.",
    helpful: 8,
    verified: true,
  },
];

const ratingBreakdown = [
  { stars: 5, percentage: 78, count: 100 },
  { stars: 4, percentage: 15, count: 19 },
  { stars: 3, percentage: 5, count: 6 },
  { stars: 2, percentage: 1, count: 2 },
  { stars: 1, percentage: 1, count: 1 },
];

interface ProductPageProps {
  params: {
    slug: string;
    locale: string;
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products[params.slug] || productData; // Fallback para demo
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const addItem = useCartStore((state) => state.addItem);

  if (!product) {
    notFound();
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        sku: product.sku,
        nameEs: product.name,
        nameGl: product.name,
        nameEn: product.name,
        slug: product.slug,
        descriptionEs: product.description,
        descriptionGl: product.description,
        descriptionEn: product.description,
        category: product.category as "fresh" | "frozen" | "jam" | "pack",
        priceB2C: product.price,
        priceB2B: product.price * 0.8,
        unit: product.unit as "250g" | "500g" | "1kg" | "2kg" | "unit",
        stockQuantity: product.stockQuantity,
        isActive: true,
        isFeatured: true,
        imageUrls: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }
  };

  const discount = product.comparePrice
    ? Math.round((1 - product.price / product.comparePrice) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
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
            <Link
              href="/shop/produtos"
              className="text-gray-500 hover:text-red-600 transition-colors"
            >
              Produtos
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <span className="text-gray-900 font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <motion.div
              className="relative bg-gradient-to-br from-red-50 via-white to-red-50 rounded-3xl p-12 h-96 lg:h-[500px] shadow-lg"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              {product.badge && (
                <Badge className="absolute top-6 left-6 bg-red-600 text-white text-sm px-3 py-1">
                  {product.badge}
                </Badge>
              )}

              {discount > 0 && (
                <Badge className="absolute top-6 right-6 bg-green-600 text-white text-sm px-3 py-1">
                  -{discount}%
                </Badge>
              )}

              <div className="h-full flex items-center justify-center">
                <motion.span
                  className="text-[12rem]"
                  key={selectedImage}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {product.images[selectedImage]}
                </motion.span>
              </div>
            </motion.div>

            {/* Thumbnails */}
            <div className="flex gap-3 justify-center">
              {product.images.map((img: string, index: number) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={cn(
                    "w-20 h-20 rounded-xl bg-gradient-to-br from-red-50 to-white flex items-center justify-center text-4xl transition-all",
                    selectedImage === index
                      ? "ring-2 ring-red-600 ring-offset-2"
                      : "hover:ring-2 hover:ring-gray-300 hover:ring-offset-2",
                  )}
                >
                  {img}
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Badge
                  variant="outline"
                  className="text-green-600 border-green-600"
                >
                  <Leaf className="w-3 h-3 mr-1" />
                  100% Natural
                </Badge>
                <Badge variant="outline">
                  <MapPin className="w-3 h-3 mr-1" />
                  {product.origin}
                </Badge>
              </div>

              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                {product.name}
              </h1>

              <p className="text-lg text-gray-600">{product.description}</p>

              {/* Rating */}
              <div className="flex items-center gap-4 mt-4">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className={cn(
                        "w-5 h-5",
                        i <= Math.floor(product.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "fill-gray-200 text-gray-200",
                      )}
                    />
                  ))}
                </div>
                <span className="font-semibold">{product.rating}</span>
                <span className="text-gray-500">
                  ({product.reviews} avaliações)
                </span>
              </div>
            </div>

            <Separator />

            {/* Price */}
            <div className="space-y-2">
              <div className="flex items-baseline gap-4">
                <span className="text-4xl font-bold text-red-600">
                  €{product.price.toFixed(2)}
                </span>
                {product.comparePrice && (
                  <span className="text-xl text-gray-400 line-through">
                    €{product.comparePrice.toFixed(2)}
                  </span>
                )}
              </div>
              {discount > 0 && (
                <p className="text-green-600 font-medium">
                  Poupa €{(product.comparePrice! - product.price).toFixed(2)}{" "}
                  com esta oferta!
                </p>
              )}
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              {product.inStock ? (
                <>
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-green-600 font-medium">Em Stock</span>
                  <span className="text-gray-500">
                    ({product.stockQuantity} unidades)
                  </span>
                </>
              ) : (
                <>
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <span className="text-red-600 font-medium">Esgotado</span>
                </>
              )}
            </div>

            <Separator />

            {/* Quantity Selector */}
            <div className="space-y-3">
              <label className="font-medium text-gray-900">Quantidade</label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border rounded-xl overflow-hidden bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 flex items-center justify-center hover:bg-gray-100 transition-colors"
                    disabled={quantity <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-16 text-center font-semibold text-lg">
                    {quantity}
                  </span>
                  <button
                    onClick={() =>
                      setQuantity(Math.min(product.stockQuantity, quantity + 1))
                    }
                    className="w-12 h-12 flex items-center justify-center hover:bg-gray-100 transition-colors"
                    disabled={quantity >= product.stockQuantity}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-gray-500">
                  Total:{" "}
                  <span className="font-bold text-gray-900">
                    €{(product.price * quantity).toFixed(2)}
                  </span>
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                size="lg"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1 h-14 text-lg bg-red-600 hover:bg-red-700 rounded-xl gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Adicionar ao Carrinho
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => setIsFavorite(!isFavorite)}
                className={cn(
                  "w-14 h-14 rounded-xl",
                  isFavorite && "bg-red-50 border-red-200",
                )}
              >
                <Heart
                  className={cn(
                    "w-6 h-6 transition-colors",
                    isFavorite ? "fill-red-500 text-red-500" : "text-gray-400",
                  )}
                />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-14 h-14 rounded-xl"
              >
                <Share2 className="w-5 h-5 text-gray-400" />
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-3 p-3 bg-white rounded-xl border">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Truck className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Entrega Grátis</p>
                  <p className="text-xs text-gray-500">Pedidos +30€</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-xl border">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Entrega Rápida</p>
                  <p className="text-xs text-gray-500">24-48h</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-xl border">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <Shield className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Garantia Frescura</p>
                  <p className="text-xs text-gray-500">100% qualidade</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-xl border">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <RotateCcw className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Devolução Fácil</p>
                  <p className="text-xs text-gray-500">30 dias</p>
                </div>
              </div>
            </div>

            {/* SKU */}
            <p className="text-sm text-gray-500">
              SKU: <span className="font-mono">{product.sku}</span>
            </p>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-12">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="w-full justify-start border-b rounded-none bg-transparent h-auto p-0 gap-8">
              <TabsTrigger
                value="description"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-red-600 data-[state=active]:text-red-600 pb-4 px-0"
              >
                Descrição
              </TabsTrigger>
              <TabsTrigger
                value="nutrition"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-red-600 data-[state=active]:text-red-600 pb-4 px-0"
              >
                Informação Nutricional
              </TabsTrigger>
              <TabsTrigger
                value="reviews"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-red-600 data-[state=active]:text-red-600 pb-4 px-0"
              >
                Avaliações ({product.reviews})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="prose prose-gray max-w-none">
                  <p className="whitespace-pre-line text-gray-600 leading-relaxed">
                    {product.longDescription}
                  </p>
                </div>
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg text-gray-900">
                    Informações do Produto
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between py-3 border-b">
                      <span className="text-gray-500">Origem</span>
                      <span className="font-medium">{product.origin}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b">
                      <span className="text-gray-500">Colheita</span>
                      <span className="font-medium">{product.harvest}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b">
                      <span className="text-gray-500">Armazenamento</span>
                      <span className="font-medium">{product.storage}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b">
                      <span className="text-gray-500">Validade</span>
                      <span className="font-medium">{product.shelfLife}</span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="nutrition" className="mt-8">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg text-gray-900 mb-4">
                    Valores Nutricionais (por 100g)
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                    <div className="text-center p-4 bg-gray-50 rounded-xl">
                      <p className="text-2xl font-bold text-red-600">
                        {product.nutritionalInfo.calories}
                      </p>
                      <p className="text-sm text-gray-500">Calorias</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-xl">
                      <p className="text-2xl font-bold text-orange-600">
                        {product.nutritionalInfo.carbs}g
                      </p>
                      <p className="text-sm text-gray-500">Carboidratos</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-xl">
                      <p className="text-2xl font-bold text-green-600">
                        {product.nutritionalInfo.protein}g
                      </p>
                      <p className="text-sm text-gray-500">Proteína</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-xl">
                      <p className="text-2xl font-bold text-yellow-600">
                        {product.nutritionalInfo.fat}g
                      </p>
                      <p className="text-sm text-gray-500">Gordura</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-xl">
                      <p className="text-2xl font-bold text-purple-600">
                        {product.nutritionalInfo.fiber}g
                      </p>
                      <p className="text-sm text-gray-500">Fibra</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-xl">
                      <p className="text-2xl font-bold text-blue-600">
                        {product.nutritionalInfo.vitaminC}mg
                      </p>
                      <p className="text-sm text-gray-500">Vitamina C</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reviews" className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Rating Overview */}
                <Card>
                  <CardContent className="p-6">
                    <div className="text-center mb-6">
                      <p className="text-5xl font-bold text-gray-900">
                        {product.rating}
                      </p>
                      <div className="flex items-center justify-center gap-1 my-2">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <Star
                            key={i}
                            className={cn(
                              "w-5 h-5",
                              i <= Math.floor(product.rating)
                                ? "fill-yellow-400 text-yellow-400"
                                : "fill-gray-200 text-gray-200",
                            )}
                          />
                        ))}
                      </div>
                      <p className="text-gray-500">
                        {product.reviews} avaliações
                      </p>
                    </div>

                    <div className="space-y-3">
                      {ratingBreakdown.map((item) => (
                        <div
                          key={item.stars}
                          className="flex items-center gap-3"
                        >
                          <span className="w-8 text-sm text-gray-500">
                            {item.stars}★
                          </span>
                          <Progress
                            value={item.percentage}
                            className="flex-1 h-2"
                          />
                          <span className="w-8 text-sm text-gray-500 text-right">
                            {item.count}
                          </span>
                        </div>
                      ))}
                    </div>

                    <Button className="w-full mt-6 bg-red-600 hover:bg-red-700">
                      Escrever Avaliação
                    </Button>
                  </CardContent>
                </Card>

                {/* Reviews List */}
                <div className="lg:col-span-2 space-y-4">
                  {reviewsData.map((review) => (
                    <Card key={review.id}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarFallback className="bg-red-100 text-red-600">
                                {review.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="flex items-center gap-2">
                                <p className="font-medium">{review.name}</p>
                                {review.verified && (
                                  <Badge
                                    variant="outline"
                                    className="text-green-600 border-green-600 text-xs"
                                  >
                                    <Check className="w-3 h-3 mr-1" />
                                    Compra verificada
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-gray-500">
                                {review.date}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((i) => (
                              <Star
                                key={i}
                                className={cn(
                                  "w-4 h-4",
                                  i <= review.rating
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "fill-gray-200 text-gray-200",
                                )}
                              />
                            ))}
                          </div>
                        </div>
                        <h4 className="font-semibold mb-2">{review.title}</h4>
                        <p className="text-gray-600 mb-4">{review.content}</p>
                        <button className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700">
                          <ThumbsUp className="w-4 h-4" />
                          Útil ({review.helpful})
                        </button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related Products */}
        <section className="mt-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Produtos Relacionados
            </h2>
            <Link
              href="/shop/produtos"
              className="text-red-600 hover:text-red-700 font-medium flex items-center gap-1"
            >
              Ver todos
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                id: "1",
                name: "Fresas Frescas 250g",
                price: 4.0,
                image: "🍓",
                rating: 4.9,
              },
              {
                id: "3",
                name: "Fresas Frescas 1kg",
                price: 14.0,
                image: "🍓",
                rating: 4.8,
              },
              {
                id: "7",
                name: "Geleia Artesanal 250g",
                price: 5.0,
                image: "🫙",
                rating: 4.9,
              },
              {
                id: "9",
                name: "Pack Família",
                price: 25.0,
                image: "📦",
                rating: 4.9,
              },
            ].map((item) => (
              <Card
                key={item.id}
                className="group border-0 shadow-lg hover:shadow-xl transition-all"
              >
                <Link href={`/shop/produto/${item.id}`}>
                  <div className="bg-gradient-to-br from-red-50 to-white p-6 h-40 flex items-center justify-center">
                    <span className="text-6xl group-hover:scale-110 transition-transform">
                      {item.image}
                    </span>
                  </div>
                </Link>
                <CardContent className="p-4">
                  <div className="flex items-center gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className={cn(
                          "w-3 h-3",
                          i <= Math.floor(item.rating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "fill-gray-200 text-gray-200",
                        )}
                      />
                    ))}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {item.name}
                  </h3>
                  <p className="text-lg font-bold text-red-600">
                    €{item.price.toFixed(2)}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
