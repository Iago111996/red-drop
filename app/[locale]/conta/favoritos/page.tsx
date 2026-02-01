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
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store";
import type { Product } from "@/types";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  Grid3X3,
  Heart,
  List,
  Package,
  Search,
  Share2,
  ShoppingCart,
  Star,
  Trash2,
} from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";

// Dados mockados
const favoriteProducts = [
  {
    id: "1",
    name: "Morangos Frescos Premium",
    slug: "morangos-frescos-premium",
    price: 4.99,
    originalPrice: 5.99,
    image: "/images/products/strawberries-1.jpg",
    rating: 4.8,
    reviews: 124,
    inStock: true,
    addedAt: "2024-01-15",
    category: "Frescos",
  },
  {
    id: "2",
    name: "Caixa Familiar 2kg",
    slug: "caixa-familiar-2kg",
    price: 18.99,
    image: "/images/products/strawberries-2.jpg",
    rating: 4.9,
    reviews: 89,
    inStock: true,
    addedAt: "2024-01-10",
    category: "Cajas",
  },
  {
    id: "3",
    name: "Geleia de Morango Artesanal",
    slug: "geleia-morango-artesanal",
    price: 7.5,
    image: "/images/products/jam-1.jpg",
    rating: 4.7,
    reviews: 56,
    inStock: true,
    addedAt: "2024-01-08",
    category: "Derivados",
  },
  {
    id: "4",
    name: "Morangos Congelados 1kg",
    slug: "morangos-congelados-1kg",
    price: 12.99,
    image: "/images/products/frozen-1.jpg",
    rating: 4.5,
    reviews: 34,
    inStock: false,
    addedAt: "2024-01-05",
    category: "Congelados",
  },
  {
    id: "5",
    name: "Licor de Morango Premium",
    slug: "licor-morango-premium",
    price: 24.99,
    image: "/images/products/liqueur-1.jpg",
    rating: 4.9,
    reviews: 78,
    inStock: true,
    addedAt: "2023-12-20",
    category: "Bebidas",
  },
];

type ViewMode = "grid" | "list";
type SortOption = "recent" | "name" | "price-asc" | "price-desc" | "rating";

export default function FavoritesPage() {
  const t = useTranslations("favorites");
  const [favorites, setFavorites] = useState(favoriteProducts);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [sortBy, setSortBy] = useState<SortOption>("recent");
  const [searchQuery, setSearchQuery] = useState("");
  const addItem = useCartStore((state) => state.addItem);

  // Filtrar e ordenar
  const filteredFavorites = favorites
    .filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        default:
          return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime();
      }
    });

  const handleSelectAll = () => {
    if (selectedItems.length === favorites.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(favorites.map((f) => f.id));
    }
  };

  const handleSelectItem = (id: string) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  const handleRemoveFavorite = (id: string) => {
    setFavorites((prev) => prev.filter((f) => f.id !== id));
    setSelectedItems((prev) => prev.filter((i) => i !== id));
  };

  const handleRemoveSelected = () => {
    setFavorites((prev) => prev.filter((f) => !selectedItems.includes(f.id)));
    setSelectedItems([]);
  };

  const handleAddToCart = (product: (typeof favoriteProducts)[0]) => {
    // Converter para o tipo Product esperado pelo cart
    const productForCart: Product = {
      id: product.id,
      sku: product.id,
      nameEs: product.name,
      nameGl: product.name,
      nameEn: product.name,
      slug: product.slug,
      descriptionEs: "",
      descriptionGl: "",
      descriptionEn: "",
      category: "fresh",
      priceB2C: product.price,
      priceB2B: product.price,
      unit: "500g",
      stockQuantity: 100,
      isActive: true,
      isFeatured: false,
      imageUrls: [product.image],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    addItem(productForCart, 1);
  };

  const handleAddAllToCart = () => {
    const itemsToAdd =
      selectedItems.length > 0
        ? favorites.filter((f) => selectedItems.includes(f.id) && f.inStock)
        : favorites.filter((f) => f.inStock);

    itemsToAdd.forEach((product) => {
      const productForCart: Product = {
        id: product.id,
        sku: product.id,
        nameEs: product.name,
        nameGl: product.name,
        nameEn: product.name,
        slug: product.slug,
        descriptionEs: "",
        descriptionGl: "",
        descriptionEn: "",
        category: "fresh",
        priceB2C: product.price,
        priceB2B: product.price,
        unit: "500g",
        stockQuantity: 100,
        isActive: true,
        isFeatured: false,
        imageUrls: [product.image],
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      addItem(productForCart, 1);
    });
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
            <span className="text-gray-900">Favoritos</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Heart className="w-6 h-6 text-red-600 fill-red-600" />
                Os Meus Favoritos
              </h1>
              <p className="text-gray-500 mt-1">
                {favorites.length} produtos guardados
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handleAddAllToCart}
                disabled={favorites.filter((f) => f.inStock).length === 0}
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Adicionar todos ao carrinho
              </Button>
              <Button variant="outline">
                <Share2 className="w-4 h-4 mr-2" />
                Partilhar lista
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {favorites.length === 0 ? (
          /* Empty State */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-12 h-12 text-gray-300" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Ainda não tem favoritos
            </h2>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              Explore a nossa loja e adicione os seus produtos preferidos aos
              favoritos para encontrá-los facilmente mais tarde.
            </p>
            <Link href="/shop/produtos">
              <Button className="bg-red-600 hover:bg-red-700">
                Explorar produtos
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>
        ) : (
          <>
            {/* Toolbar */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Pesquisar nos favoritos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <div className="flex gap-2">
                <Select
                  value={sortBy}
                  onValueChange={(v) => setSortBy(v as SortOption)}
                >
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Ordenar por" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">Mais recentes</SelectItem>
                    <SelectItem value="name">Nome</SelectItem>
                    <SelectItem value="price-asc">
                      Preço: menor a maior
                    </SelectItem>
                    <SelectItem value="price-desc">
                      Preço: maior a menor
                    </SelectItem>
                    <SelectItem value="rating">Avaliação</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex border rounded-md">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setViewMode("grid")}
                    className={cn(viewMode === "grid" && "bg-gray-100")}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setViewMode("list")}
                    className={cn(viewMode === "list" && "bg-gray-100")}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Selection Actions */}
            <div className="flex items-center justify-between bg-white rounded-lg p-4 mb-6 border">
              <div className="flex items-center gap-4">
                <Checkbox
                  checked={
                    selectedItems.length === favorites.length &&
                    favorites.length > 0
                  }
                  onCheckedChange={handleSelectAll}
                />
                <span className="text-sm text-gray-600">
                  {selectedItems.length > 0
                    ? `${selectedItems.length} selecionados`
                    : "Selecionar todos"}
                </span>
              </div>
              {selectedItems.length > 0 && (
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleAddAllToCart}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Adicionar selecionados
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-red-600 hover:text-red-700"
                    onClick={handleRemoveSelected}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Remover
                  </Button>
                </div>
              )}
            </div>

            {/* Products Grid/List */}
            <AnimatePresence mode="popLayout">
              {viewMode === "grid" ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                >
                  {filteredFavorites.map((product) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                    >
                      <Card
                        className={cn(
                          "group overflow-hidden transition-all hover:shadow-lg",
                          selectedItems.includes(product.id) &&
                            "ring-2 ring-red-500",
                        )}
                      >
                        <div className="relative aspect-square bg-gray-100">
                          <div className="absolute top-3 left-3 z-10">
                            <Checkbox
                              checked={selectedItems.includes(product.id)}
                              onCheckedChange={() =>
                                handleSelectItem(product.id)
                              }
                              className="bg-white"
                            />
                          </div>
                          <div className="absolute top-3 right-3 z-10">
                            <Button
                              size="icon"
                              variant="secondary"
                              className="bg-white/80 hover:bg-white"
                              onClick={() => handleRemoveFavorite(product.id)}
                            >
                              <Heart className="w-4 h-4 text-red-600 fill-red-600" />
                            </Button>
                          </div>
                          <Link href={`/shop/produto/${product.slug}`}>
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform"
                            />
                          </Link>
                          {!product.inStock && (
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                              <Badge variant="secondary" className="bg-white">
                                Esgotado
                              </Badge>
                            </div>
                          )}
                          {product.originalPrice && (
                            <Badge className="absolute bottom-3 left-3 bg-red-600">
                              -
                              {Math.round(
                                (1 - product.price / product.originalPrice) *
                                  100,
                              )}
                              %
                            </Badge>
                          )}
                        </div>
                        <CardContent className="p-4">
                          <Badge variant="outline" className="text-xs mb-2">
                            {product.category}
                          </Badge>
                          <Link href={`/shop/produto/${product.slug}`}>
                            <h3 className="font-semibold text-gray-900 hover:text-red-600 transition-colors line-clamp-2">
                              {product.name}
                            </h3>
                          </Link>
                          <div className="flex items-center gap-1 mt-2">
                            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                            <span className="text-sm font-medium">
                              {product.rating}
                            </span>
                            <span className="text-sm text-gray-400">
                              ({product.reviews})
                            </span>
                          </div>
                          <div className="flex items-center justify-between mt-3">
                            <div>
                              <span className="text-lg font-bold text-red-600">
                                €{product.price.toFixed(2)}
                              </span>
                              {product.originalPrice && (
                                <span className="text-sm text-gray-400 line-through ml-2">
                                  €{product.originalPrice.toFixed(2)}
                                </span>
                              )}
                            </div>
                            <Button
                              size="sm"
                              className="bg-red-600 hover:bg-red-700"
                              disabled={!product.inStock}
                              onClick={() => handleAddToCart(product)}
                            >
                              <ShoppingCart className="w-4 h-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-4"
                >
                  {filteredFavorites.map((product) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <Card
                        className={cn(
                          "transition-all hover:shadow-lg",
                          selectedItems.includes(product.id) &&
                            "ring-2 ring-red-500",
                        )}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center gap-4">
                            <Checkbox
                              checked={selectedItems.includes(product.id)}
                              onCheckedChange={() =>
                                handleSelectItem(product.id)
                              }
                            />
                            <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                              <Link href={`/shop/produto/${product.slug}`}>
                                <Image
                                  src={product.image}
                                  alt={product.name}
                                  fill
                                  className="object-cover"
                                />
                              </Link>
                              {!product.inStock && (
                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                  <Package className="w-6 h-6 text-white" />
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <Badge variant="outline" className="text-xs mb-1">
                                {product.category}
                              </Badge>
                              <Link href={`/shop/produto/${product.slug}`}>
                                <h3 className="font-semibold text-gray-900 hover:text-red-600 transition-colors">
                                  {product.name}
                                </h3>
                              </Link>
                              <div className="flex items-center gap-1 mt-1">
                                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                <span className="text-sm font-medium">
                                  {product.rating}
                                </span>
                                <span className="text-sm text-gray-400">
                                  ({product.reviews} avaliações)
                                </span>
                              </div>
                              <p className="text-xs text-gray-400 mt-1">
                                Adicionado em{" "}
                                {new Date(product.addedAt).toLocaleDateString(
                                  "pt-PT",
                                )}
                              </p>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                              <div className="text-right">
                                <span className="text-xl font-bold text-red-600">
                                  €{product.price.toFixed(2)}
                                </span>
                                {product.originalPrice && (
                                  <span className="text-sm text-gray-400 line-through ml-2">
                                    €{product.originalPrice.toFixed(2)}
                                  </span>
                                )}
                              </div>
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  className="bg-red-600 hover:bg-red-700"
                                  disabled={!product.inStock}
                                  onClick={() => handleAddToCart(product)}
                                >
                                  <ShoppingCart className="w-4 h-4 mr-2" />
                                  {product.inStock ? "Adicionar" : "Esgotado"}
                                </Button>
                                <Button
                                  size="icon"
                                  variant="outline"
                                  className="text-red-600"
                                  onClick={() =>
                                    handleRemoveFavorite(product.id)
                                  }
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {filteredFavorites.length === 0 && searchQuery && (
              <div className="text-center py-12">
                <p className="text-gray-500">
                  Nenhum favorito encontrado para &quot;{searchQuery}&quot;
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
