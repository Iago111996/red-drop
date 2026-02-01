"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Bookmark,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Facebook,
  Heart,
  Link2,
  Linkedin,
  MessageSquare,
  Share2,
  ThumbsUp,
  Twitter,
} from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";

// Dados mockados
const article = {
  id: "1",
  slug: "beneficios-morangos-saude",
  title: "10 Benefícios Surpreendentes dos Morangos para a Saúde",
  excerpt:
    "Descubra como esta fruta deliciosa pode melhorar a sua saúde cardiovascular, fortalecer o sistema imunitário e muito mais.",
  image: "/images/blog/featured.jpg",
  category: "Saúde",
  tags: ["morangos", "saúde", "nutrição", "vitaminas", "antioxidantes"],
  author: {
    name: "Dra. Maria Fernández",
    avatar: "/images/authors/maria.jpg",
    bio: "Nutricionista com 15 anos de experiência. Especialista em alimentação saudável e funcional.",
    social: {
      twitter: "@marianutricionista",
      linkedin: "maria-fernandez-nutricionista",
    },
  },
  publishedAt: "2024-01-20",
  updatedAt: "2024-01-22",
  readTime: 8,
  content: `
    <p class="lead">Os morangos são muito mais do que uma fruta deliciosa. Ricos em vitaminas, minerais e antioxidantes, oferecem uma impressionante variedade de benefícios para a saúde. Neste artigo, exploramos 10 razões científicas para incluir mais morangos na sua dieta.</p>

    <h2>1. Ricos em Antioxidantes</h2>
    <p>Os morangos são uma excelente fonte de antioxidantes, incluindo vitamina C, antocianinas e ácido elágico. Estes compostos ajudam a combater o stress oxidativo e protegem as células dos danos causados pelos radicais livres.</p>
    
    <p>Estudos demonstram que o consumo regular de morangos pode aumentar significativamente a capacidade antioxidante do sangue, reduzindo o risco de doenças crónicas.</p>

    <h2>2. Saúde Cardiovascular</h2>
    <p>As antocianinas presentes nos morangos têm sido associadas a uma melhor saúde cardiovascular. Estas substâncias ajudam a:</p>
    <ul>
      <li>Reduzir o colesterol LDL (mau colesterol)</li>
      <li>Melhorar a função dos vasos sanguíneos</li>
      <li>Diminuir a inflamação</li>
      <li>Regular a pressão arterial</li>
    </ul>

    <blockquote>
      "Consumir morangos regularmente pode reduzir o risco de doenças cardíacas em até 32%."
      <cite>— Estudo publicado no American Journal of Clinical Nutrition</cite>
    </blockquote>

    <h2>3. Controlo dos Níveis de Açúcar no Sangue</h2>
    <p>Apesar do seu sabor doce, os morangos têm um índice glicémico baixo (IG 41), o que significa que não causam picos rápidos nos níveis de açúcar no sangue.</p>
    
    <p>Além disso, contêm compostos que podem melhorar a sensibilidade à insulina, tornando-os uma excelente escolha para pessoas com diabetes tipo 2 ou pré-diabetes.</p>

    <h2>4. Fortalecimento do Sistema Imunitário</h2>
    <p>Uma porção de 150g de morangos fornece mais de 100% da dose diária recomendada de vitamina C. Esta vitamina é essencial para:</p>
    <ul>
      <li>A produção de glóbulos brancos</li>
      <li>A função dos anticorpos</li>
      <li>A cicatrização de feridas</li>
      <li>A absorção de ferro</li>
    </ul>

    <h2>5. Saúde da Pele</h2>
    <p>A vitamina C e os antioxidantes dos morangos contribuem para uma pele mais saudável e jovem. A vitamina C é essencial para a produção de colagénio, a proteína que dá firmeza e elasticidade à pele.</p>

    <h2>6. Prevenção do Cancro</h2>
    <p>Vários estudos sugerem que os compostos presentes nos morangos podem ajudar a prevenir certos tipos de cancro. O ácido elágico e as antocianinas demonstraram capacidade de:</p>
    <ul>
      <li>Inibir o crescimento de células tumorais</li>
      <li>Induzir a apoptose (morte celular programada) em células cancerígenas</li>
      <li>Reduzir a inflamação crónica associada ao desenvolvimento de tumores</li>
    </ul>

    <h2>7. Saúde Cerebral</h2>
    <p>Os flavonoides dos morangos podem melhorar a função cognitiva e proteger o cérebro do declínio relacionado com a idade. Estudos demonstraram que o consumo regular de bagas pode:</p>
    <ul>
      <li>Melhorar a memória</li>
      <li>Atrasar o declínio cognitivo</li>
      <li>Reduzir o risco de doenças neurodegenerativas</li>
    </ul>

    <h2>8. Gestão do Peso</h2>
    <p>Com apenas 32 calorias por 100g e um alto teor de fibra (2g por porção), os morangos são ideais para quem procura controlar o peso. A fibra ajuda a manter a sensação de saciedade, reduzindo a vontade de comer.</p>

    <h2>9. Saúde Digestiva</h2>
    <p>A fibra dos morangos também beneficia a saúde digestiva, alimentando as bactérias benéficas do intestino e promovendo movimentos intestinais regulares.</p>

    <h2>10. Propriedades Anti-inflamatórias</h2>
    <p>A inflamação crónica está na origem de muitas doenças modernas. Os compostos anti-inflamatórios dos morangos podem ajudar a reduzir marcadores de inflamação no corpo.</p>

    <h2>Como Incorporar Mais Morangos na Sua Dieta</h2>
    <p>Para obter o máximo benefício, considere estas sugestões:</p>
    <ul>
      <li><strong>Pequeno-almoço:</strong> Adicione morangos frescos aos cereais, iogurte ou smoothies</li>
      <li><strong>Snacks:</strong> Coma morangos sozinhos ou com um pouco de chocolate negro</li>
      <li><strong>Saladas:</strong> Combine morangos com espinafres, nozes e queijo de cabra</li>
      <li><strong>Sobremesas:</strong> Prepare mousses, tartes ou simplesmente com chantilly</li>
    </ul>

    <h2>Conclusão</h2>
    <p>Os morangos são uma adição deliciosa e nutritiva a qualquer dieta. Com os seus impressionantes benefícios para a saúde, desde a proteção cardiovascular até ao fortalecimento do sistema imunitário, há muitas razões para incluir esta fruta maravilhosa nas suas refeições diárias.</p>
    
    <p>Na Gota Vermelha, cultivamos os nossos morangos com o máximo cuidado, garantindo que chegam à sua mesa no pico da frescura e do sabor. Experimente os nossos morangos premium e descubra a diferença que a qualidade faz!</p>
  `,
  stats: {
    views: 1234,
    likes: 89,
    comments: 12,
    shares: 45,
  },
};

const relatedPosts = [
  {
    id: "2",
    slug: "receitas-sobremesas-morangos",
    title: "15 Receitas Irresistíveis de Sobremesas com Morangos",
    image: "/images/blog/desserts.jpg",
    category: "Receitas",
    readTime: 12,
  },
  {
    id: "3",
    slug: "morangos-organicos-diferenca",
    title: "Morangos Orgânicos vs. Convencionais: Qual a Diferença?",
    image: "/images/blog/organic.jpg",
    category: "Saúde",
    readTime: 7,
  },
  {
    id: "4",
    slug: "smoothies-morangos-receitas",
    title: "8 Smoothies de Morangos para Começar o Dia com Energia",
    image: "/images/blog/smoothies.jpg",
    category: "Receitas",
    readTime: 5,
  },
];

const comments = [
  {
    id: "1",
    author: {
      name: "Ana Sousa",
      avatar: null,
    },
    content:
      "Artigo muito informativo! Não fazia ideia que os morangos tinham tantos benefícios. Vou começar a comer mais!",
    date: "2024-01-21",
    likes: 5,
  },
  {
    id: "2",
    author: {
      name: "Pedro Costa",
      avatar: null,
    },
    content:
      "Excelente artigo! A secção sobre saúde cardiovascular foi particularmente interessante. Parabéns pelo conteúdo de qualidade.",
    date: "2024-01-20",
    likes: 3,
  },
];

export default function BlogPostPage() {
  const t = useTranslations("blog");
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [newComment, setNewComment] = useState("");

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link
              href="/blog"
              className="hover:text-red-600 flex items-center gap-1"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar ao blog
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link
              href={`/blog?category=${article.category.toLowerCase()}`}
              className="hover:text-red-600"
            >
              {article.category}
            </Link>
          </div>
        </div>
      </div>

      <article className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Article Header */}
          <header className="mb-8">
            <Badge className="mb-4 bg-red-100 text-red-700">
              {article.category}
            </Badge>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              {article.title}
            </h1>
            <p className="text-xl text-gray-600 mb-6">{article.excerpt}</p>

            {/* Author & Meta */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={article.author.avatar} />
                  <AvatarFallback>MF</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{article.author.name}</p>
                  <div className="flex items-center gap-3 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(article.publishedAt).toLocaleDateString(
                        "pt-PT",
                        {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        },
                      )}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {article.readTime} min de leitura
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setIsLiked(!isLiked)}
                  className={cn(isLiked && "text-red-600 border-red-200")}
                >
                  <Heart className={cn("w-5 h-5", isLiked && "fill-red-600")} />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setIsSaved(!isSaved)}
                  className={cn(isSaved && "text-yellow-600 border-yellow-200")}
                >
                  <Bookmark
                    className={cn("w-5 h-5", isSaved && "fill-yellow-600")}
                  />
                </Button>
                <div className="relative">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setShowShareMenu(!showShareMenu)}
                  >
                    <Share2 className="w-5 h-5" />
                  </Button>
                  {showShareMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-lg border p-3 z-10 w-48"
                    >
                      <p className="text-sm font-medium mb-2">Partilhar</p>
                      <div className="space-y-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="w-full justify-start"
                        >
                          <Facebook className="w-4 h-4 mr-2 text-blue-600" />
                          Facebook
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="w-full justify-start"
                        >
                          <Twitter className="w-4 h-4 mr-2 text-sky-500" />
                          Twitter
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="w-full justify-start"
                        >
                          <Linkedin className="w-4 h-4 mr-2 text-blue-700" />
                          LinkedIn
                        </Button>
                        <Separator className="my-2" />
                        <Button
                          variant="ghost"
                          size="sm"
                          className="w-full justify-start"
                          onClick={handleCopyLink}
                        >
                          {copiedLink ? (
                            <>
                              <Check className="w-4 h-4 mr-2 text-green-600" />
                              Copiado!
                            </>
                          ) : (
                            <>
                              <Link2 className="w-4 h-4 mr-2" />
                              Copiar link
                            </>
                          )}
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          <div className="relative aspect-video rounded-2xl overflow-hidden mb-8 bg-gray-200">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Article Content */}
          <div
            className="prose prose-lg prose-red max-w-none mb-12"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {article.tags.map((tag) => (
              <Link key={tag} href={`/blog?tag=${tag}`}>
                <Badge
                  variant="outline"
                  className="hover:bg-red-50 cursor-pointer"
                >
                  #{tag}
                </Badge>
              </Link>
            ))}
          </div>

          {/* Stats */}
          <div className="flex items-center gap-6 text-sm text-gray-500 mb-8">
            <span className="flex items-center gap-1">
              <Heart className="w-4 h-4" />
              {article.stats.likes} gostos
            </span>
            <span className="flex items-center gap-1">
              <MessageSquare className="w-4 h-4" />
              {article.stats.comments} comentários
            </span>
            <span className="flex items-center gap-1">
              <Share2 className="w-4 h-4" />
              {article.stats.shares} partilhas
            </span>
          </div>

          <Separator className="mb-8" />

          {/* Author Box */}
          <Card className="mb-12">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <Avatar className="w-20 h-20">
                  <AvatarImage src={article.author.avatar} />
                  <AvatarFallback className="text-2xl">MF</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm text-gray-500 mb-1">Escrito por</p>
                  <h3 className="text-xl font-bold mb-2">
                    {article.author.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{article.author.bio}</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      Ver todos os artigos
                    </Button>
                    <Button variant="outline" size="sm">
                      Seguir
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Comments */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <MessageSquare className="w-6 h-6 text-red-600" />
              Comentários ({comments.length})
            </h2>

            {/* Comment Form */}
            <Card className="mb-6">
              <CardContent className="p-4">
                <Textarea
                  placeholder="Escreva um comentário..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="mb-3"
                  rows={3}
                />
                <div className="flex justify-end">
                  <Button
                    className="bg-red-600 hover:bg-red-700"
                    disabled={!newComment.trim()}
                  >
                    Publicar comentário
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Comments List */}
            <div className="space-y-4">
              {comments.map((comment) => (
                <Card key={comment.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Avatar>
                        <AvatarImage src={comment.author.avatar || ""} />
                        <AvatarFallback>
                          {comment.author.name[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-medium">{comment.author.name}</p>
                          <span className="text-sm text-gray-500">
                            {new Date(comment.date).toLocaleDateString("pt-PT")}
                          </span>
                        </div>
                        <p className="text-gray-600 mb-3">{comment.content}</p>
                        <div className="flex items-center gap-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-gray-500"
                          >
                            <ThumbsUp className="w-4 h-4 mr-1" />
                            {comment.likes}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-gray-500"
                          >
                            Responder
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Related Posts */}
          <section>
            <h2 className="text-2xl font-bold mb-6">Artigos Relacionados</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`}>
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
                    <CardContent className="p-4">
                      <h3 className="font-bold group-hover:text-red-600 transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <div className="flex items-center gap-1 text-sm text-gray-500 mt-2">
                        <Clock className="w-4 h-4" />
                        {post.readTime} min
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
