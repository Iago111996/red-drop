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
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@/i18n/routing";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle,
  Info,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";

const categories = [
  { value: "frescos", label: "Frescos" },
  { value: "cajas", label: "Cajas" },
  { value: "derivados", label: "Derivados" },
  { value: "congelados", label: "Congelados" },
  { value: "bebidas", label: "Bebidas" },
  { value: "packs", label: "Packs" },
];

export default function AdminNewProductPage() {
  const t = useTranslations("admin");
  const [isSaving, setIsSaving] = useState(false);
  const [showSavedMessage, setShowSavedMessage] = useState(false);

  // Estado do produto
  const [product, setProduct] = useState({
    name: "",
    slug: "",
    description: "",
    shortDescription: "",
    sku: "",
    category: "",
    price: "",
    comparePrice: "",
    costPrice: "",
    stock: "",
    lowStockThreshold: "10",
    weight: "",
    isActive: true,
    isFeatured: false,
    isOrganic: false,
    metaTitle: "",
    metaDescription: "",
  });

  // Estado das imagens
  const [images, setImages] = useState<
    { id: string; url: string; alt: string }[]
  >([]);

  // Estado das variantes
  const [hasVariants, setHasVariants] = useState(false);
  const [variants, setVariants] = useState([
    { id: "1", name: "", sku: "", price: "", stock: "" },
  ]);

  // Gerar slug automaticamente
  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  const handleNameChange = (name: string) => {
    setProduct({
      ...product,
      name,
      slug: generateSlug(name),
    });
  };

  const handleAddImage = () => {
    // Simular upload de imagem
    const newImage = {
      id: Date.now().toString(),
      url: `/images/products/placeholder-${(images.length % 3) + 1}.jpg`,
      alt: product.name || "Imagem do produto",
    };
    setImages([...images, newImage]);
  };

  const handleRemoveImage = (id: string) => {
    setImages(images.filter((img) => img.id !== id));
  };

  const handleAddVariant = () => {
    setVariants([
      ...variants,
      { id: Date.now().toString(), name: "", sku: "", price: "", stock: "" },
    ]);
  };

  const handleRemoveVariant = (id: string) => {
    if (variants.length > 1) {
      setVariants(variants.filter((v) => v.id !== id));
    }
  };

  const handleSave = async (publish = false) => {
    setIsSaving(true);
    // Simular guardado
    await new Promise((resolve) => setTimeout(resolve, 1500));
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
            <Link href="/admin/produtos">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <h1 className="font-bold text-gray-900">Novo Produto</h1>
              <p className="text-sm text-gray-500">
                Adicionar um novo produto ao catálogo
              </p>
            </div>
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
                <span className="text-sm">Guardado!</span>
              </motion.div>
            )}
            <Button
              variant="outline"
              onClick={() => handleSave(false)}
              disabled={isSaving}
            >
              <Save className="w-4 h-4 mr-2" />
              Guardar Rascunho
            </Button>
            <Button
              className="bg-red-600 hover:bg-red-700"
              onClick={() => handleSave(true)}
              disabled={isSaving}
            >
              {isSaving ? "A guardar..." : "Publicar Produto"}
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Info */}
            <Card>
              <CardHeader>
                <CardTitle>Informações Básicas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome do Produto *</Label>
                  <Input
                    id="name"
                    placeholder="Ex: Morangos Frescos Premium"
                    value={product.name}
                    onChange={(e) => handleNameChange(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="slug">URL (slug)</Label>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">/produtos/</span>
                    <Input
                      id="slug"
                      placeholder="morangos-frescos-premium"
                      value={product.slug}
                      onChange={(e) =>
                        setProduct({ ...product, slug: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="shortDescription">Descrição Curta</Label>
                  <Textarea
                    id="shortDescription"
                    placeholder="Breve descrição do produto (máx. 160 caracteres)"
                    rows={2}
                    maxLength={160}
                    value={product.shortDescription}
                    onChange={(e) =>
                      setProduct({
                        ...product,
                        shortDescription: e.target.value,
                      })
                    }
                  />
                  <p className="text-xs text-gray-400 text-right">
                    {product.shortDescription.length}/160
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Descrição Completa</Label>
                  <Textarea
                    id="description"
                    placeholder="Descrição detalhada do produto..."
                    rows={6}
                    value={product.description}
                    onChange={(e) =>
                      setProduct({ ...product, description: e.target.value })
                    }
                  />
                </div>
              </CardContent>
            </Card>

            {/* Images */}
            <Card>
              <CardHeader>
                <CardTitle>Imagens</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {images.map((image, index) => (
                    <motion.div
                      key={image.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="relative aspect-square rounded-lg bg-gray-100 overflow-hidden group"
                    >
                      <Image
                        src={image.url}
                        alt={image.alt}
                        fill
                        className="object-cover"
                      />
                      {index === 0 && (
                        <Badge className="absolute top-2 left-2 bg-red-600">
                          Principal
                        </Badge>
                      )}
                      <Button
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => handleRemoveImage(image.id)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </motion.div>
                  ))}

                  <button
                    onClick={handleAddImage}
                    className="aspect-square rounded-lg border-2 border-dashed border-gray-300 hover:border-red-400 hover:bg-red-50 transition-colors flex flex-col items-center justify-center gap-2"
                  >
                    <Upload className="w-8 h-8 text-gray-400" />
                    <span className="text-sm text-gray-500">Adicionar</span>
                  </button>
                </div>

                <p className="text-xs text-gray-500 mt-4">
                  Arraste para reordenar. A primeira imagem será a principal.
                  Formatos: JPG, PNG, WebP. Máx: 5MB
                </p>
              </CardContent>
            </Card>

            {/* Pricing */}
            <Card>
              <CardHeader>
                <CardTitle>Preços</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">Preço de Venda (€) *</Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={product.price}
                      onChange={(e) =>
                        setProduct({ ...product, price: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="comparePrice">Preço Original (€)</Label>
                    <Input
                      id="comparePrice"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={product.comparePrice}
                      onChange={(e) =>
                        setProduct({ ...product, comparePrice: e.target.value })
                      }
                    />
                    <p className="text-xs text-gray-500">
                      Para mostrar desconto
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="costPrice">Preço de Custo (€)</Label>
                    <Input
                      id="costPrice"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={product.costPrice}
                      onChange={(e) =>
                        setProduct({ ...product, costPrice: e.target.value })
                      }
                    />
                    <p className="text-xs text-gray-500">Só visível no admin</p>
                  </div>
                </div>

                {product.price &&
                  product.comparePrice &&
                  parseFloat(product.comparePrice) >
                    parseFloat(product.price) && (
                    <div className="p-3 bg-green-50 rounded-lg flex items-center gap-2">
                      <Info className="w-4 h-4 text-green-600" />
                      <p className="text-sm text-green-700">
                        Desconto de{" "}
                        {Math.round(
                          (1 -
                            parseFloat(product.price) /
                              parseFloat(product.comparePrice)) *
                            100,
                        )}
                        % será exibido
                      </p>
                    </div>
                  )}
              </CardContent>
            </Card>

            {/* Inventory */}
            <Card>
              <CardHeader>
                <CardTitle>Inventário</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="sku">SKU</Label>
                    <Input
                      id="sku"
                      placeholder="MOR-001"
                      value={product.sku}
                      onChange={(e) =>
                        setProduct({ ...product, sku: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="stock">Quantidade em Stock *</Label>
                    <Input
                      id="stock"
                      type="number"
                      placeholder="0"
                      value={product.stock}
                      onChange={(e) =>
                        setProduct({ ...product, stock: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lowStock">Alerta de Stock Baixo</Label>
                    <Input
                      id="lowStock"
                      type="number"
                      placeholder="10"
                      value={product.lowStockThreshold}
                      onChange={(e) =>
                        setProduct({
                          ...product,
                          lowStockThreshold: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="weight">Peso (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    className="max-w-[200px]"
                    value={product.weight}
                    onChange={(e) =>
                      setProduct({ ...product, weight: e.target.value })
                    }
                  />
                  <p className="text-xs text-gray-500">
                    Usado para calcular custos de envio
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Variants */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Variantes</CardTitle>
                <Switch
                  checked={hasVariants}
                  onCheckedChange={setHasVariants}
                />
              </CardHeader>
              {hasVariants && (
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-500">
                    Adicione variantes como tamanhos ou pesos diferentes
                  </p>

                  <div className="space-y-3">
                    {variants.map((variant, index) => (
                      <motion.div
                        key={variant.id}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="grid grid-cols-5 gap-3 items-end p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="space-y-1">
                          <Label className="text-xs">Nome</Label>
                          <Input
                            placeholder="500g"
                            value={variant.name}
                            onChange={(e) => {
                              const newVariants = [...variants];
                              newVariants[index].name = e.target.value;
                              setVariants(newVariants);
                            }}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">SKU</Label>
                          <Input
                            placeholder="MOR-001-500"
                            value={variant.sku}
                            onChange={(e) => {
                              const newVariants = [...variants];
                              newVariants[index].sku = e.target.value;
                              setVariants(newVariants);
                            }}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">Preço (€)</Label>
                          <Input
                            type="number"
                            step="0.01"
                            placeholder="0.00"
                            value={variant.price}
                            onChange={(e) => {
                              const newVariants = [...variants];
                              newVariants[index].price = e.target.value;
                              setVariants(newVariants);
                            }}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">Stock</Label>
                          <Input
                            type="number"
                            placeholder="0"
                            value={variant.stock}
                            onChange={(e) => {
                              const newVariants = [...variants];
                              newVariants[index].stock = e.target.value;
                              setVariants(newVariants);
                            }}
                          />
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-red-500 hover:text-red-600"
                          onClick={() => handleRemoveVariant(variant.id)}
                          disabled={variants.length === 1}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </motion.div>
                    ))}
                  </div>

                  <Button variant="outline" onClick={handleAddVariant}>
                    <Plus className="w-4 h-4 mr-2" />
                    Adicionar Variante
                  </Button>
                </CardContent>
              )}
            </Card>

            {/* SEO */}
            <Card>
              <CardHeader>
                <CardTitle>SEO</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="metaTitle">Título SEO</Label>
                  <Input
                    id="metaTitle"
                    placeholder={product.name || "Título do produto"}
                    maxLength={60}
                    value={product.metaTitle}
                    onChange={(e) =>
                      setProduct({ ...product, metaTitle: e.target.value })
                    }
                  />
                  <p className="text-xs text-gray-400 text-right">
                    {product.metaTitle.length}/60
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="metaDescription">Meta Descrição</Label>
                  <Textarea
                    id="metaDescription"
                    placeholder={
                      product.shortDescription ||
                      "Descrição para motores de busca..."
                    }
                    rows={3}
                    maxLength={160}
                    value={product.metaDescription}
                    onChange={(e) =>
                      setProduct({
                        ...product,
                        metaDescription: e.target.value,
                      })
                    }
                  />
                  <p className="text-xs text-gray-400 text-right">
                    {product.metaDescription.length}/160
                  </p>
                </div>

                {/* Preview */}
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium text-blue-600 truncate">
                    {product.metaTitle || product.name || "Título do Produto"} |
                    Gota Vermelha
                  </p>
                  <p className="text-xs text-green-700 truncate">
                    gotavermelha.es/produtos/{product.slug || "produto"}
                  </p>
                  <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                    {product.metaDescription ||
                      product.shortDescription ||
                      "Descrição do produto aparecerá aqui nos resultados de pesquisa..."}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Status */}
            <Card>
              <CardHeader>
                <CardTitle>Estado</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Produto Ativo</p>
                    <p className="text-sm text-gray-500">Visível na loja</p>
                  </div>
                  <Switch
                    checked={product.isActive}
                    onCheckedChange={(checked) =>
                      setProduct({ ...product, isActive: checked })
                    }
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Destaque</p>
                    <p className="text-sm text-gray-500">Mostrar na homepage</p>
                  </div>
                  <Switch
                    checked={product.isFeatured}
                    onCheckedChange={(checked) =>
                      setProduct({ ...product, isFeatured: checked })
                    }
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Produto Orgânico</p>
                    <p className="text-sm text-gray-500">Adicionar selo bio</p>
                  </div>
                  <Switch
                    checked={product.isOrganic}
                    onCheckedChange={(checked) =>
                      setProduct({ ...product, isOrganic: checked })
                    }
                  />
                </div>
              </CardContent>
            </Card>

            {/* Category */}
            <Card>
              <CardHeader>
                <CardTitle>Categoria</CardTitle>
              </CardHeader>
              <CardContent>
                <Select
                  value={product.category}
                  onValueChange={(value) =>
                    setProduct({ ...product, category: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecionar categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            {/* Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Resumo</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Imagens</span>
                  <span className="font-medium">{images.length}</span>
                </div>
                {hasVariants && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Variantes</span>
                    <span className="font-medium">{variants.length}</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Stock total</span>
                  <span className="font-medium">
                    {hasVariants
                      ? variants.reduce(
                          (sum, v) => sum + (parseInt(v.stock) || 0),
                          0,
                        )
                      : product.stock || 0}
                  </span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Preço</span>
                  <span className="font-bold text-lg text-red-600">
                    {product.price
                      ? `€${parseFloat(product.price).toFixed(2)}`
                      : "—"}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Quick Tips */}
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div className="space-y-2">
                    <p className="font-medium text-blue-900">Dicas</p>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>• Adicione pelo menos 3 imagens</li>
                      <li>• Use descrições detalhadas</li>
                      <li>• Configure alertas de stock</li>
                      <li>• Otimize para SEO</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
