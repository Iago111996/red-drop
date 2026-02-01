"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store";
import type { ProductCategory } from "@/types";
import { AnimatePresence, motion } from "framer-motion";
import {
  Filter,
  Grid3X3,
  Heart,
  LayoutList,
  Search,
  ShoppingCart,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";

// Dados mockados para demonstração
const allProducts = [
  {
    id: "1",
    slug: "fresas-frescas-250g",
    name: "Fresas Frescas 250g",
    description: "Porção individual perfeita",
    price: 4.0,
    comparePrice: null,
    image: "🍓",
    badge: null,
    rating: 4.9,
    reviews: 78,
    category: "fresh" as ProductCategory,
    unit: "250g",
    inStock: true,
  },
  {
    id: "2",
    slug: "fresas-frescas-500g",
    name: "Fresas Frescas 500g",
    description: "Morangos frescos colhidos no dia",
    price: 7.5,
    comparePrice: 9.0,
    image: "🍓",
    badge: "Popular",
    rating: 4.9,
    reviews: 128,
    category: "fresh" as ProductCategory,
    unit: "500g",
    inStock: true,
  },
  {
    id: "3",
    slug: "fresas-frescas-1kg",
    name: "Fresas Frescas 1kg",
    description: "Pack familiar de morangos frescos",
    price: 14.0,
    comparePrice: null,
    image: "🍓",
    badge: "Melhor Valor",
    rating: 4.8,
    reviews: 95,
    category: "fresh" as ProductCategory,
    unit: "1kg",
    inStock: true,
  },
  {
    id: "4",
    slug: "fresas-frescas-2kg",
    name: "Fresas Frescas 2kg",
    description: "Pack XL para famílias grandes",
    price: 26.0,
    comparePrice: 28.0,
    image: "🍓",
    badge: null,
    rating: 4.8,
    reviews: 45,
    category: "fresh" as ProductCategory,
    unit: "2kg",
    inStock: true,
  },
  {
    id: "5",
    slug: "fresas-congeladas-500g",
    name: "Fresas Congeladas 500g",
    description: "Perfeitas para smoothies",
    price: 5.5,
    comparePrice: 6.5,
    image: "🧊",
    badge: "Prático",
    rating: 4.7,
    reviews: 43,
    category: "frozen" as ProductCategory,
    unit: "500g",
    inStock: true,
  },
  {
    id: "6",
    slug: "fresas-congeladas-1kg",
    name: "Fresas Congeladas 1kg",
    description: "Pack economia para smoothies",
    price: 10.0,
    comparePrice: null,
    image: "🧊",
    badge: null,
    rating: 4.6,
    reviews: 32,
    category: "frozen" as ProductCategory,
    unit: "1kg",
    inStock: true,
  },
  {
    id: "7",
    slug: "mermelada-artesanal-250g",
    name: "Geleia Artesanal 250g",
    description: "Geleia caseira sem conservantes",
    price: 5.0,
    comparePrice: null,
    image: "🫙",
    badge: "Artesanal",
    rating: 4.9,
    reviews: 67,
    category: "jam" as ProductCategory,
    unit: "250g",
    inStock: true,
  },
  {
    id: "8",
    slug: "mermelada-premium-400g",
    name: "Geleia Premium 400g",
    description: "Receita especial com menos açúcar",
    price: 7.5,
    comparePrice: null,
    image: "🫙",
    badge: "Premium",
    rating: 5.0,
    reviews: 28,
    category: "jam" as ProductCategory,
    unit: "400g",
    inStock: true,
  },
  {
    id: "9",
    slug: "pack-familia",
    name: "Pack Família",
    description: "1kg frescos + 500g congelados + geleia",
    price: 25.0,
    comparePrice: 29.0,
    image: "📦",
    badge: "Pack Ahorro",
    rating: 4.9,
    reviews: 56,
    category: "pack" as ProductCategory,
    unit: "pack",
    inStock: true,
  },
  {
    id: "10",
    slug: "pack-degustacion",
    name: "Pack Degustação",
    description: "250g frescos + 2 geleias sortidas",
    price: 12.0,
    comparePrice: 14.0,
    image: "🎁",
    badge: "Presente",
    rating: 4.8,
    reviews: 34,
    category: "pack" as ProductCategory,
    unit: "pack",
    inStock: true,
  },
  {
    id: "11",
    slug: "fresas-premium-500g",
    name: "Fresas Premium Selection 500g",
    description: "Seleção especial dos melhores morangos",
    price: 12.0,
    comparePrice: null,
    image: "🍓",
    badge: "Premium",
    rating: 5.0,
    reviews: 22,
    category: "fresh" as ProductCategory,
    unit: "500g",
    inStock: false,
  },
  {
    id: "12",
    slug: "smoothie-mix-frozen",
    name: "Mix Smoothie 750g",
    description: "Mistura perfeita para batidos",
    price: 8.5,
    comparePrice: null,
    image: "🥤",
    badge: "Novo",
    rating: 4.7,
    reviews: 15,
    category: "frozen" as ProductCategory,
    unit: "750g",
    inStock: true,
  },
];

const categories = [
  { value: "all", label: "Todos", emoji: "🍓" },
  { value: "fresh", label: "Frescos", emoji: "🍓" },
  { value: "frozen", label: "Congelados", emoji: "🧊" },
  { value: "jam", label: "Geleias", emoji: "🫙" },
  { value: "pack", label: "Packs", emoji: "📦" },
];

const sortOptions = [
  { value: "popular", label: "Mais Vendidos" },
  { value: "newest", label: "Mais Novos" },
  { value: "priceAsc", label: "Preço: Menor a Maior" },
  { value: "priceDesc", label: "Preço: Maior a Menor" },
  { value: "rating", label: "Melhor Avaliados" },
];

const priceRanges = [
  { value: "all", label: "Todos os preços" },
  { value: "0-5", label: "Até €5" },
  { value: "5-10", label: "€5 - €10" },
  { value: "10-20", label: "€10 - €20" },
  { value: "20+", label: "Mais de €20" },
];

export default function ProductsPage() {
  const t = useTranslations("products");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const [priceRange, setPriceRange] = useState("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Filtrar e ordenar produtos
  const filteredProducts = useMemo(() => {
    let filtered = [...allProducts];

    // Filtro de busca
    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    // Filtro de categoria
    if (selectedCategory !== "all") {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Filtro de preço
    if (priceRange !== "all") {
      const [min, max] = priceRange.split("-").map(Number);
      if (max) {
        filtered = filtered.filter((p) => p.price >= min && p.price <= max);
      } else {
        filtered = filtered.filter((p) => p.price >= min);
      }
    }

    // Filtro de stock
    if (inStockOnly) {
      filtered = filtered.filter((p) => p.inStock);
    }

    // Ordenação
    switch (sortBy) {
      case "priceAsc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "priceDesc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        filtered.reverse();
        break;
      default:
        filtered.sort((a, b) => b.reviews - a.reviews);
    }

    return filtered;
  }, [searchQuery, selectedCategory, sortBy, priceRange, inStockOnly]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setPriceRange("all");
    setInStockOnly(false);
  };

  const hasActiveFilters =
    selectedCategory !== "all" || priceRange !== "all" || inStockOnly;

  // JSX de filtros (reutilizado para desktop e mobile)
  const filtersContent = (
    <div className="space-y-6">
      {/* Categorias */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-3">
          {t("filters.category")}
        </h3>
        <div className="space-y-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left",
                selectedCategory === cat.value
                  ? "bg-red-100 text-red-700"
                  : "hover:bg-gray-100 text-gray-700",
              )}
            >
              <span className="text-xl">{cat.emoji}</span>
              <span className="font-medium">{cat.label}</span>
              <span className="ml-auto text-sm text-gray-500">
                (
                {
                  allProducts.filter(
                    (p) => cat.value === "all" || p.category === cat.value,
                  ).length
                }
                )
              </span>
            </button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Preço */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-3">
          {t("filters.price")}
        </h3>
        <div className="space-y-2">
          {priceRanges.map((range) => (
            <button
              key={range.value}
              onClick={() => setPriceRange(range.value)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left",
                priceRange === range.value
                  ? "bg-red-100 text-red-700"
                  : "hover:bg-gray-100 text-gray-700",
              )}
            >
              <span className="font-medium">{range.label}</span>
            </button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Disponibilidade */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-3">
          {t("filters.availability")}
        </h3>
        <label className="flex items-center gap-3 cursor-pointer">
          <Checkbox
            checked={inStockOnly}
            onCheckedChange={(checked) => setInStockOnly(checked as boolean)}
          />
          <span className="text-gray-700">Apenas em stock</span>
        </label>
      </div>

      {hasActiveFilters && (
        <>
          <Separator />
          <Button variant="outline" onClick={clearFilters} className="w-full">
            <X className="w-4 h-4 mr-2" />
            Limpar filtros
          </Button>
        </>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-600 to-red-500 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl font-bold mb-4">
              {t("title")}
            </h1>
            <p className="text-red-100 text-lg">
              Descubra a nossa seleção de morangos frescos, congelados e geleias
              artesanais
            </p>
          </div>
        </div>
      </section>

      {/* Category Pills */}
      <div className="bg-white border-b sticky top-16 lg:top-20 z-30">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 py-4 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all",
                  selectedCategory === cat.value
                    ? "bg-red-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200",
                )}
              >
                <span>{cat.emoji}</span>
                <span className="font-medium">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-40 bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-lg flex items-center gap-2">
                  <Filter className="w-5 h-5 text-red-600" />
                  {t("filters.title")}
                </h2>
              </div>
              {filtersContent}
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Search and Controls */}
            <div className="bg-white rounded-2xl shadow-lg p-4 mb-6">
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Search */}
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="Buscar produtos..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-gray-50 border-0"
                  />
                </div>

                {/* Sort */}
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full sm:w-[200px] bg-gray-50 border-0">
                    <SelectValue placeholder={t("sort.title")} />
                  </SelectTrigger>
                  <SelectContent>
                    {sortOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* View Mode */}
                <div className="hidden sm:flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={cn(
                      "p-2 rounded-md transition-colors",
                      viewMode === "grid"
                        ? "bg-white shadow-sm"
                        : "hover:bg-white/50",
                    )}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={cn(
                      "p-2 rounded-md transition-colors",
                      viewMode === "list"
                        ? "bg-white shadow-sm"
                        : "hover:bg-white/50",
                    )}
                  >
                    <LayoutList className="w-4 h-4" />
                  </button>
                </div>

                {/* Mobile Filter Button */}
                <Sheet
                  open={mobileFiltersOpen}
                  onOpenChange={setMobileFiltersOpen}
                >
                  <SheetTrigger asChild>
                    <Button variant="outline" className="lg:hidden gap-2">
                      <SlidersHorizontal className="w-4 h-4" />
                      Filtros
                      {hasActiveFilters && (
                        <Badge className="bg-red-600 text-white ml-1">!</Badge>
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80">
                    <SheetHeader>
                      <SheetTitle className="flex items-center gap-2">
                        <Filter className="w-5 h-5 text-red-600" />
                        {t("filters.title")}
                      </SheetTitle>
                    </SheetHeader>
                    <div className="mt-6">{filtersContent}</div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>

            {/* Results Info */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                <span className="font-semibold text-gray-900">
                  {filteredProducts.length}
                </span>{" "}
                produtos encontrados
              </p>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-red-600 hover:text-red-700 text-sm font-medium flex items-center gap-1"
                >
                  <X className="w-4 h-4" />
                  Limpar filtros
                </button>
              )}
            </div>

            {/* Products Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedCategory}-${sortBy}-${searchQuery}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className={cn(
                  "grid gap-6",
                  viewMode === "grid"
                    ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                    : "grid-cols-1",
                )}
              >
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    {viewMode === "grid" ? (
                      <ProductCard product={product} />
                    ) : (
                      <ProductListItem product={product} />
                    )}
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Empty State */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Nenhum produto encontrado
                </h3>
                <p className="text-gray-600 mb-6">
                  Tente ajustar os filtros ou fazer uma nova busca
                </p>
                <Button
                  onClick={clearFilters}
                  className="bg-red-600 hover:bg-red-700"
                >
                  Limpar filtros
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

// Product Card Component (Grid View)
function ProductCard({ product }: { product: (typeof allProducts)[0] }) {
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
      category: product.category,
      priceB2C: product.price,
      priceB2B: product.price * 0.8,
      unit: product.unit as "250g" | "500g" | "1kg" | "2kg" | "unit",
      stockQuantity: 100,
      isActive: true,
      isFeatured: true,
      imageUrls: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  };

  return (
    <Card
      className={cn(
        "group h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden",
        !product.inStock && "opacity-75",
      )}
    >
      {/* Image Section */}
      <Link href={`/shop/produto/${product.slug}`}>
        <div className="relative bg-gradient-to-br from-red-50 to-white p-6 h-48">
          {product.badge && (
            <Badge
              className={cn(
                "absolute top-3 left-3",
                product.badge === "Popular" && "bg-red-600 text-white",
                product.badge === "Novo" && "bg-blue-600 text-white",
                product.badge === "Premium" && "bg-yellow-600 text-white",
                product.badge === "Pack Ahorro" && "bg-green-600 text-white",
                !["Popular", "Novo", "Premium", "Pack Ahorro"].includes(
                  product.badge,
                ) && "bg-gray-600 text-white",
              )}
            >
              {product.badge}
            </Badge>
          )}

          {!product.inStock && (
            <Badge className="absolute top-3 right-3 bg-gray-800 text-white">
              Esgotado
            </Badge>
          )}

          <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50">
            <Heart className="w-4 h-4 text-gray-400 hover:text-red-500 transition-colors" />
          </button>

          <div className="h-full flex items-center justify-center text-7xl group-hover:scale-110 transition-transform duration-300">
            {product.image}
          </div>
        </div>
      </Link>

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

        <Link href={`/shop/produto/${product.slug}`}>
          <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-red-600 transition-colors">
            {product.name}
          </h3>
        </Link>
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
            disabled={!product.inStock}
            className="rounded-full bg-red-600 hover:bg-red-700 disabled:bg-gray-300"
          >
            <ShoppingCart className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Product List Item Component (List View)
function ProductListItem({ product }: { product: (typeof allProducts)[0] }) {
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
      category: product.category,
      priceB2C: product.price,
      priceB2B: product.price * 0.8,
      unit: product.unit as "250g" | "500g" | "1kg" | "2kg" | "unit",
      stockQuantity: 100,
      isActive: true,
      isFeatured: true,
      imageUrls: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  };

  return (
    <Card
      className={cn(
        "group border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden",
        !product.inStock && "opacity-75",
      )}
    >
      <div className="flex flex-col sm:flex-row">
        {/* Image Section */}
        <Link
          href={`/shop/produto/${product.slug}`}
          className="sm:w-48 flex-shrink-0"
        >
          <div className="relative bg-gradient-to-br from-red-50 to-white p-6 h-40 sm:h-full">
            {product.badge && (
              <Badge className="absolute top-3 left-3 bg-red-600 text-white">
                {product.badge}
              </Badge>
            )}
            <div className="h-full flex items-center justify-center text-6xl">
              {product.image}
            </div>
          </div>
        </Link>

        {/* Content Section */}
        <div className="flex-1 p-5 flex flex-col justify-between">
          <div>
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
              <span className="text-xs text-gray-500">
                ({product.reviews} avaliações)
              </span>
            </div>

            <Link href={`/shop/produto/${product.slug}`}>
              <h3 className="font-semibold text-lg text-gray-900 mb-1 group-hover:text-red-600 transition-colors">
                {product.name}
              </h3>
            </Link>
            <p className="text-gray-500 mb-4">{product.description}</p>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-red-600">
                €{product.price.toFixed(2)}
              </span>
              {product.comparePrice && (
                <span className="text-sm text-gray-400 line-through">
                  €{product.comparePrice.toFixed(2)}
                </span>
              )}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="rounded-full">
                <Heart className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="rounded-full bg-red-600 hover:bg-red-700 disabled:bg-gray-300 gap-2"
              >
                <ShoppingCart className="w-4 h-4" />
                Adicionar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
