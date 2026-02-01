"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/i18n/routing";
import {
  AlertCircle,
  ArrowRight,
  Camera,
  CheckCircle,
  ChevronRight,
  Clock,
  Gift,
  Mail,
  MessageCircle,
  Package,
  Phone,
  RefreshCw,
  RotateCcw,
  Shield,
} from "lucide-react";
import { useTranslations } from "next-intl";

const lastUpdated = "2024-01-15";

export default function ReturnsPage() {
  const t = useTranslations("legal.returns");

  const steps = [
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: t("sections.howTo.steps.step1.title"),
      description: t("sections.howTo.steps.step1.description"),
    },
    {
      icon: <Camera className="w-6 h-6" />,
      title: t("sections.howTo.steps.step2.title"),
      description: t("sections.howTo.steps.step2.description"),
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: t("sections.howTo.steps.step3.title"),
      description: t("sections.howTo.steps.step3.description"),
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: t("sections.howTo.steps.step4.title"),
      description: t("sections.howTo.steps.step4.description"),
    },
  ];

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
              <RotateCcw className="w-8 h-8 text-red-600" />
              {t("title")}
            </h1>
            <p className="text-gray-500 mt-2">{t("subtitle")}</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Guarantee Banner */}
        <Card className="max-w-3xl mx-auto mb-8 bg-gradient-to-r from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-green-500 rounded-full text-white">
              <Shield className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-green-800">
                {t("guarantee.title")}
              </h2>
              <p className="text-green-700">{t("guarantee.description")}</p>
            </div>
          </CardContent>
        </Card>

        <div className="max-w-3xl mx-auto space-y-8">
          {/* Fresh Products Section */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-red-100">
                  <Package className="w-5 h-5 text-red-600" />
                </div>
                <h2 className="text-xl font-semibold">
                  {t("sections.freshProducts.title")}
                </h2>
              </div>
              <p className="text-gray-600 mb-4">
                {t("sections.freshProducts.content")}
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-sm">
                    {t("sections.freshProducts.options.refund")}
                  </span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <RefreshCw className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span className="text-sm">
                    {t("sections.freshProducts.options.replacement")}
                  </span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <Gift className="w-5 h-5 text-purple-600 flex-shrink-0" />
                  <span className="text-sm">
                    {t("sections.freshProducts.options.credit")}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* How to Request Section */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-6">
                {t("sections.howTo.title")}
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {steps.map((step, index) => (
                  <div key={index} className="relative">
                    <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-lg h-full">
                      <div className="p-3 bg-red-100 rounded-full text-red-600 mb-3">
                        {step.icon}
                      </div>
                      <Badge className="mb-2 bg-red-600">
                        Paso {index + 1}
                      </Badge>
                      <h3 className="font-semibold mb-2">{step.title}</h3>
                      <p className="text-sm text-gray-600">
                        {step.description}
                      </p>
                    </div>
                    {index < steps.length - 1 && (
                      <ArrowRight className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-gray-300 w-6 h-6" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Other Products Section */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-blue-100">
                  <Package className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-xl font-semibold">
                  {t("sections.otherProducts.title")}
                </h2>
              </div>
              <p className="text-gray-600">
                {t("sections.otherProducts.content")}
              </p>
            </CardContent>
          </Card>

          {/* Subscriptions Section */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-purple-100">
                  <RefreshCw className="w-5 h-5 text-purple-600" />
                </div>
                <h2 className="text-xl font-semibold">
                  {t("sections.subscriptions.title")}
                </h2>
              </div>
              <p className="text-gray-600">
                {t("sections.subscriptions.content")}
              </p>
            </CardContent>
          </Card>

          {/* Exclusions Section */}
          <Card className="border-orange-200 bg-orange-50">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-orange-100">
                  <AlertCircle className="w-5 h-5 text-orange-600" />
                </div>
                <h2 className="text-xl font-semibold text-orange-800">
                  {t("sections.exclusions.title")}
                </h2>
              </div>
              <p className="text-orange-700">
                {t("sections.exclusions.content")}
              </p>
            </CardContent>
          </Card>

          {/* Contact Section */}
          <Card className="bg-gradient-to-r from-red-50 to-red-100 border-red-200">
            <CardContent className="p-8 text-center">
              <h3 className="text-xl font-semibold mb-2">
                {t("contact.title")}
              </h3>
              <p className="text-gray-600 mb-6">{t("contact.description")}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
                <Button asChild className="bg-red-600 hover:bg-red-700">
                  <a
                    href={`mailto:${t("contact.email")}`}
                    className="flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    {t("contact.email")}
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a
                    href={`tel:${t("contact.phone").replace(/\s/g, "")}`}
                    className="flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    {t("contact.phone")}
                  </a>
                </Button>
              </div>
              <p className="text-sm text-gray-500">{t("contact.hours")}</p>
            </CardContent>
          </Card>

          {/* Related Links */}
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/termos"
              className="text-red-600 hover:text-red-700 underline"
            >
              Términos y Condiciones
            </Link>
            <span className="text-gray-300">|</span>
            <Link
              href="/privacidade"
              className="text-red-600 hover:text-red-700 underline"
            >
              Política de Privacidad
            </Link>
            <span className="text-gray-300">|</span>
            <Link
              href="/faq"
              className="text-red-600 hover:text-red-700 underline"
            >
              Preguntas Frecuentes
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
