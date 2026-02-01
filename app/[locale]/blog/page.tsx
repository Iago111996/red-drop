"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronRight,
  Clock,
  Search,
  Tag,
  TrendingUp,
} from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";

// Dados mockados
const featuredPost = {
  id: "1",
  slug: "beneficios-morangos-saude",
  title: "10 Benefícios Surpreendentes dos Morangos para a Saúde",
  excerpt:
    "Descubra como esta fruta deliciosa pode melhorar a sua saúde cardiovascular, fortalecer o sistema imunitário e muito mais.",
  image: "/images/blog/featured.jpg",
  category: "Saúde",
  author: {
    name: "Dra. Maria Fernández",
    avatar: "/images/authors/maria.jpg",
  },
  publishedAt: "2024-01-20",
  readTime: 8,
};

const posts = [
  {
    id: "2",
    slug: "receitas-sobremesas-morangos",
    title: "15 Receitas Irresistíveis de Sobremesas com Morangos",
    excerpt:
      "Das tartes clássicas aos mousses mais sofisticados, inspire-se nestas receitas.",
    image: "/images/blog/desserts.jpg",
    category: "Receitas",
    author: {
      name: "Chef António García",
      avatar: "/images/authors/antonio.jpg",
    },
    publishedAt: "2024-01-18",
    readTime: 12,
  },
  {
    id: "3",
    slug: "como-cultivar-morangos-casa",
    title: "Guia Completo: Como Cultivar Morangos em Casa",
    excerpt:
      "Aprenda tudo sobre o cultivo de morangos no seu jardim ou varanda.",
    image: "/images/blog/growing.jpg",
    category: "Cultivo",
    author: {
      name: "Carlos Rodríguez",
      avatar: "/images/authors/carlos.jpg",
    },
    publishedAt: "2024-01-15",
    readTime: 15,
  },
  {
    id: "4",
    slug: "historia-morangos-galicia",
    title: "A Tradição do Cultivo de Morangos na Galiza",
    excerpt:
      "Conheça a história centenária do cultivo de morangos na nossa região.",
    image: "/images/blog/history.jpg",
    category: "História",
    author: {
      name: "Lucía Martínez",
      avatar: "/images/authors/lucia.jpg",
    },
    publishedAt: "2024-01-12",
    readTime: 6,
  },
  {
    id: "5",
    slug: "smoothies-morangos-receitas",
    title: "8 Smoothies de Morangos para Começar o Dia com Energia",
    excerpt: "Receitas saudáveis e deliciosas para o seu pequeno-almoço.",
    image: "/images/blog/smoothies.jpg",
    category: "Receitas",
    author: {
      name: "Chef António García",
      avatar: "/images/authors/antonio.jpg",
    },
    publishedAt: "2024-01-10",
    readTime: 5,
  },
  {
    id: "6",
    slug: "morangos-organicos-diferenca",
    title: "Morangos Orgânicos vs. Convencionais: Qual a Diferença?",
    excerpt: "Entenda as diferenças e faça escolhas mais informadas.",
    image: "/images/blog/organic.jpg",
    category: "Saúde",
    author: {
      name: "Dra. Maria Fernández",
      avatar: "/images/authors/maria.jpg",
    },
    publishedAt: "2024-01-08",
    readTime: 7,
  },
];

const categories = [
  { name: "Todos", count: 24, slug: "todos" },
  { name: "Receitas", count: 12, slug: "receitas" },
  { name: "Saúde", count: 6, slug: "saude" },
  { name: "Cultivo", count: 4, slug: "cultivo" },
  { name: "História", count: 2, slug: "historia" },
];

const popularTags = [
  "morangos",
  "receitas",
  "saúde",
  "orgânico",
  "smoothies",
  "sobremesas",
  "cultivo",
  "galiza",
  "nutrição",
  "vitaminas",
];

export default function BlogPage() {
  const t = useTranslations("blog");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("todos");

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      activeCategory === "todos" ||
      post.category.toLowerCase() === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-red-600 to-pink-600 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-3xl">
            <Badge className="bg-white/20 text-white mb-4">
              <BookOpen className="w-3 h-3 mr-1" />
              Blog
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Descubra o Mundo dos Morangos
            </h1>
            <p className="text-xl text-white/80 mb-8">
              Receitas deliciosas, dicas de cultivo, benefícios para a saúde e
              muito mais sobre a nossa fruta favorita.
            </p>
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Pesquisar artigos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 py-6 text-gray-900 bg-white"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Featured Post */}
        {!searchQuery && activeCategory === "todos" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-red-600" />
                Artigo em Destaque
              </h2>
            </div>
            <Link href={`/blog/${featuredPost.slug}`}>
              <Card className="overflow-hidden group hover:shadow-xl transition-shadow">
                <div className="grid md:grid-cols-2">
                  <div className="relative aspect-video md:aspect-auto bg-gray-200">
                    <Image
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <Badge className="absolute top-4 left-4 bg-red-600">
                      {featuredPost.category}
                    </Badge>
                  </div>
                  <CardContent className="p-8 flex flex-col justify-center">
                    <h3 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-red-600 transition-colors">
                      {featuredPost.title}
                    </h3>
                    <p className="text-gray-600 mb-6 text-lg">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-200" />
                        <div>
                          <p className="font-medium text-sm">
                            {featuredPost.author.name}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Calendar className="w-3 h-3" />
                            {new Date(
                              featuredPost.publishedAt,
                            ).toLocaleDateString("pt-PT")}
                            <span>·</span>
                            <Clock className="w-3 h-3" />
                            {featuredPost.readTime} min
                          </div>
                        </div>
                      </div>
                      <Button className="bg-red-600 hover:bg-red-700">
                        Ler mais
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </Link>
          </motion.div>
        )}

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Categories Tabs */}
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((cat) => (
                <Button
                  key={cat.slug}
                  variant={activeCategory === cat.slug ? "default" : "outline"}
                  onClick={() => setActiveCategory(cat.slug)}
                  className={cn(
                    activeCategory === cat.slug &&
                      "bg-red-600 hover:bg-red-700",
                  )}
                >
                  {cat.name}
                  <Badge variant="secondary" className="ml-2 text-xs">
                    {cat.count}
                  </Badge>
                </Button>
              ))}
            </div>

            {/* Posts Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link href={`/blog/${post.slug}`}>
                    <Card className="overflow-hidden group hover:shadow-lg transition-all h-full">
                      <div className="relative aspect-video bg-gray-200">
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <Badge className="absolute top-3 left-3 bg-white text-gray-700">
                          {post.category}
                        </Badge>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-lg font-bold mb-2 group-hover:text-red-600 transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gray-200" />
                            <span className="text-sm text-gray-600">
                              {post.author.name}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Clock className="w-3 h-3" />
                            {post.readTime} min
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="text-center py-16">
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Nenhum artigo encontrado
                </h3>
                <p className="text-gray-500">
                  Tente uma pesquisa diferente ou explore outras categorias.
                </p>
              </div>
            )}

            {/* Load More */}
            {filteredPosts.length > 0 && (
              <div className="text-center mt-8">
                <Button variant="outline" size="lg">
                  Carregar mais artigos
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            {/* Newsletter */}
            <Card className="bg-gradient-to-br from-red-50 to-pink-50 border-red-100">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-2">📬 Newsletter</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Receba as últimas receitas e dicas diretamente no seu email.
                </p>
                <Input placeholder="O seu email" className="mb-3" />
                <Button className="w-full bg-red-600 hover:bg-red-700">
                  Subscrever
                </Button>
                <p className="text-xs text-gray-500 mt-2">
                  Sem spam. Pode cancelar a qualquer momento.
                </p>
              </CardContent>
            </Card>

            {/* Popular Tags */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Tag className="w-5 h-5 text-red-600" />
                  Tags Populares
                </h3>
                <div className="flex flex-wrap gap-2">
                  {popularTags.map((tag) => (
                    <Link key={tag} href={`/blog?tag=${tag}`}>
                      <Badge
                        variant="outline"
                        className="hover:bg-red-50 hover:border-red-200 cursor-pointer"
                      >
                        #{tag}
                      </Badge>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Social Links */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4">Siga-nos</h3>
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="justify-start">
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Facebook
                  </Button>
                  <Button variant="outline" className="justify-start">
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" />
                    </svg>
                    Pinterest
                  </Button>
                  <Button variant="outline" className="justify-start">
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    Instagram
                  </Button>
                  <Button variant="outline" className="justify-start">
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                    </svg>
                    YouTube
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
