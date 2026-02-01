"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link } from "@/i18n/routing";
import {
  ChevronRight,
  CreditCard,
  HelpCircle,
  Mail,
  Package,
  Phone,
  RefreshCw,
  Search,
  ShoppingBag,
  Truck,
  User,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";

const categoryIcons: Record<string, React.ReactNode> = {
  orders: <ShoppingBag className="w-5 h-5" />,
  delivery: <Truck className="w-5 h-5" />,
  products: <Package className="w-5 h-5" />,
  subscriptions: <RefreshCw className="w-5 h-5" />,
  account: <User className="w-5 h-5" />,
  payment: <CreditCard className="w-5 h-5" />,
};

const categoryColors: Record<string, string> = {
  orders: "bg-blue-100 text-blue-700 hover:bg-blue-200",
  delivery: "bg-green-100 text-green-700 hover:bg-green-200",
  products: "bg-red-100 text-red-700 hover:bg-red-200",
  subscriptions: "bg-purple-100 text-purple-700 hover:bg-purple-200",
  account: "bg-orange-100 text-orange-700 hover:bg-orange-200",
  payment: "bg-yellow-100 text-yellow-700 hover:bg-yellow-200",
};

type CategoryKey =
  | "orders"
  | "delivery"
  | "products"
  | "subscriptions"
  | "account"
  | "payment";

export default function FAQPage() {
  const t = useTranslations("legal.faq");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories: CategoryKey[] = [
    "orders",
    "delivery",
    "products",
    "subscriptions",
    "account",
    "payment",
  ];

  const allQuestions = useMemo(() => {
    const questions: Array<{
      category: CategoryKey;
      question: string;
      answer: string;
      id: string;
    }> = [];

    categories.forEach((category) => {
      for (let i = 1; i <= 3; i++) {
        questions.push({
          category,
          question: t(`questions.${category}.q${i}`),
          answer: t(`questions.${category}.a${i}`),
          id: `${category}-q${i}`,
        });
      }
    });

    return questions;
  }, [t]);

  const filteredQuestions = useMemo(() => {
    return allQuestions.filter((q) => {
      const matchesSearch =
        searchTerm === "" ||
        q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.answer.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        activeCategory === null || q.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [allQuestions, searchTerm, activeCategory]);

  const groupedQuestions = useMemo(() => {
    const grouped: Record<CategoryKey, typeof filteredQuestions> = {
      orders: [],
      delivery: [],
      products: [],
      subscriptions: [],
      account: [],
      payment: [],
    };

    filteredQuestions.forEach((q) => {
      grouped[q.category].push(q);
    });

    return grouped;
  }, [filteredQuestions]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-red-600">
              Inicio
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">{t("breadcrumb")}</span>
          </div>
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 flex items-center justify-center gap-3">
              <HelpCircle className="w-8 h-8 text-red-600" />
              {t("title")}
            </h1>
            <p className="text-gray-500 mt-2">{t("subtitle")}</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search Bar */}
        <div className="max-w-xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder={t("searchPlaceholder")}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 py-6 text-lg"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          <Badge
            variant={activeCategory === null ? "default" : "outline"}
            className={`cursor-pointer px-4 py-2 text-sm ${
              activeCategory === null ? "bg-red-600 hover:bg-red-700" : ""
            }`}
            onClick={() => setActiveCategory(null)}
          >
            Todos
          </Badge>
          {categories.map((category) => (
            <Badge
              key={category}
              variant="outline"
              className={`cursor-pointer px-4 py-2 text-sm flex items-center gap-2 ${
                activeCategory === category
                  ? categoryColors[category]
                  : "hover:bg-gray-100"
              }`}
              onClick={() =>
                setActiveCategory(activeCategory === category ? null : category)
              }
            >
              {categoryIcons[category]}
              {t(`categories.${category}`)}
            </Badge>
          ))}
        </div>

        {/* FAQ Content */}
        <div className="max-w-3xl mx-auto space-y-6">
          {categories.map((category) => {
            const categoryQuestions = groupedQuestions[category];
            if (categoryQuestions.length === 0) return null;

            return (
              <Card key={category}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`p-2 rounded-lg ${categoryColors[category].split(" ").slice(0, 2).join(" ")}`}
                    >
                      {categoryIcons[category]}
                    </div>
                    <h2 className="text-xl font-semibold">
                      {t(`categories.${category}`)}
                    </h2>
                  </div>
                  <Accordion type="single" collapsible className="w-full">
                    {categoryQuestions.map((item, index) => (
                      <AccordionItem key={item.id} value={item.id}>
                        <AccordionTrigger className="text-left">
                          {item.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-600">
                          {item.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            );
          })}

          {filteredQuestions.length === 0 && (
            <Card>
              <CardContent className="p-8 text-center">
                <HelpCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  No se encontraron resultados para tu búsqueda.
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Contact Section */}
        <div className="mt-12 max-w-2xl mx-auto">
          <Card className="bg-gradient-to-r from-red-50 to-red-100 border-red-200">
            <CardContent className="p-8 text-center">
              <h3 className="text-xl font-semibold mb-2">
                {t("stillHaveQuestions")}
              </h3>
              <p className="text-gray-600 mb-6">{t("contactDescription")}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button asChild className="bg-red-600 hover:bg-red-700">
                  <Link href="/contacto" className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    {t("contactUs")}
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <a
                    href="tel:+34981000000"
                    className="flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    +34 981 XXX XXX
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
