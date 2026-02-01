"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@/i18n/routing";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building,
  Building2,
  Calculator,
  Check,
  ChevronRight,
  Clock,
  Factory,
  FileText,
  Loader2,
  Mail,
  Package,
  Percent,
  Phone,
  Shield,
  Star,
  Store,
  Truck,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";

const benefitIcons = [Percent, Truck, FileText, Users, Shield, Clock];
const businessTypeIcons = {
  restaurant: UtensilsCrossed,
  hotel: Building,
  retail: Store,
  wholesale: Package,
  foodIndustry: Factory,
  other: Building2,
};

const priceTable = [
  { quantity: "5-10 kg", discount: "5%", pricePerKg: "€9.49" },
  { quantity: "10-25 kg", discount: "10%", pricePerKg: "€8.99" },
  { quantity: "25-50 kg", discount: "15%", pricePerKg: "€8.49" },
  { quantity: "50-100 kg", discount: "20%", pricePerKg: "€7.99" },
  { quantity: "100+ kg", discount: "30%", pricePerKg: "consult" },
];

export default function B2BPage() {
  const t = useTranslations("b2b");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    companyName: "",
    nif: "",
    contactName: "",
    email: "",
    phone: "",
    businessType: "",
    estimatedVolume: "",
    message: "",
  });

  const benefits = [
    { key: "wholesale", icon: Percent },
    { key: "delivery", icon: Truck },
    { key: "invoice", icon: FileText },
    { key: "manager", icon: Users },
    { key: "quality", icon: Shield },
    { key: "availability", icon: Clock },
  ];

  const businessTypes = [
    { value: "restaurant", key: "restaurant", icon: UtensilsCrossed },
    { value: "hotel", key: "hotel", icon: Building },
    { value: "retail", key: "retail", icon: Store },
    { value: "wholesale", key: "wholesale", icon: Package },
    { value: "food-industry", key: "foodIndustry", icon: Factory },
    { value: "other", key: "other", icon: Building2 },
  ];

  const volumes = [
    { value: "5-10", key: "small" },
    { value: "10-25", key: "medium" },
    { value: "25-50", key: "large" },
    { value: "50-100", key: "xlarge" },
    { value: "100+", key: "xxlarge" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <Image
            src="/images/b2b/hero-bg.jpg"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative">
          <div className="flex items-center gap-2 text-sm text-white/70 mb-4">
            <Link href="/" className="hover:text-white">
              {t("hero.home")}
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span>{t("hero.breadcrumb")}</span>
          </div>
          <div className="max-w-3xl">
            <Badge className="bg-red-600 text-white mb-6">
              <Building2 className="w-3 h-3 mr-1" />
              {t("hero.badge")}
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {t("hero.title")}
            </h1>
            <p className="text-xl text-white/80 mb-8">
              {t("hero.description")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <Phone className="w-4 h-4 mr-2" />
                {t("hero.salesBtn")}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                <Calculator className="w-4 h-4 mr-2" />
                {t("hero.quoteBtn")}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-red-100 text-red-700">
              {t("benefits.badge")}
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t("benefits.title")}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t("benefits.subtitle")}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                      <benefit.icon className="w-6 h-6 text-red-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">
                      {t(`benefits.items.${benefit.key}.title`)}
                    </h3>
                    <p className="text-gray-600">
                      {t(`benefits.items.${benefit.key}.description`)}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Price Table */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-red-100 text-red-700">
              <Calculator className="w-3 h-3 mr-1" />
              {t("priceTable.badge")}
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t("priceTable.title")}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t("priceTable.subtitle")}
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-900 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left font-semibold">
                        {t("priceTable.headers.volume")}
                      </th>
                      <th className="px-6 py-4 text-center font-semibold">
                        {t("priceTable.headers.discount")}
                      </th>
                      <th className="px-6 py-4 text-right font-semibold">
                        {t("priceTable.headers.price")}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {priceTable.map((row, index) => (
                      <tr
                        key={row.quantity}
                        className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                      >
                        <td className="px-6 py-4 font-medium">
                          {row.quantity}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <Badge className="bg-green-100 text-green-700">
                            {row.discount}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-right font-bold text-red-600">
                          {row.pricePerKg === "consult"
                            ? t("priceTable.consult")
                            : row.pricePerKg}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="p-4 bg-yellow-50 border-t border-yellow-200">
                <p className="text-sm text-yellow-800 flex items-start gap-2">
                  <Star className="w-4 h-4 shrink-0 mt-0.5" />
                  {t("priceTable.note")}
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-red-100 text-red-700">
              <Star className="w-3 h-3 mr-1" />
              {t("testimonials.badge")}
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              {t("testimonials.title")}
            </h2>
            <p className="text-gray-600 mt-2">{t("testimonials.subtitle")}</p>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <Badge className="bg-red-600 text-white mb-6">
                {t("form.badge")}
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                {t("form.title")}
              </h2>
              <p className="text-gray-400 mb-8">{t("form.subtitle")}</p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center">
                    <Phone className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <p className="font-semibold">{t("cta.title")}</p>
                    <p className="text-gray-400">{t("cta.phone")}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center">
                    <Mail className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-gray-400">{t("cta.email")}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <p className="font-semibold">{t("cta.subtitle")}</p>
                    <p className="text-gray-400">{t("cta.hours")}</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-2xl p-8 text-center text-gray-900"
                >
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">
                    {t("form.success.title")}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {t("form.success.message")}
                  </p>
                  <Button
                    onClick={() => setIsSubmitted(false)}
                    className="bg-red-600 hover:bg-red-700"
                  >
                    {t("form.success.returnBtn")}
                  </Button>
                </motion.div>
              ) : (
                <Card className="bg-white text-gray-900">
                  <CardContent className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="companyName">
                            {t("form.companyName")} *
                          </Label>
                          <Input
                            id="companyName"
                            placeholder={t("form.companyNamePlaceholder")}
                            value={formData.companyName}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                companyName: e.target.value,
                              })
                            }
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="nif">{t("form.nif")} *</Label>
                          <Input
                            id="nif"
                            placeholder={t("form.nifPlaceholder")}
                            value={formData.nif}
                            onChange={(e) =>
                              setFormData({ ...formData, nif: e.target.value })
                            }
                            required
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="contactName">
                            {t("form.contactName")} *
                          </Label>
                          <Input
                            id="contactName"
                            placeholder={t("form.contactNamePlaceholder")}
                            value={formData.contactName}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                contactName: e.target.value,
                              })
                            }
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="businessType">
                            {t("form.businessType")} *
                          </Label>
                          <Select
                            value={formData.businessType}
                            onValueChange={(v) =>
                              setFormData({ ...formData, businessType: v })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue
                                placeholder={t("form.businessTypePlaceholder")}
                              />
                            </SelectTrigger>
                            <SelectContent>
                              {businessTypes.map((type) => (
                                <SelectItem key={type.value} value={type.value}>
                                  <div className="flex items-center gap-2">
                                    <type.icon className="w-4 h-4" />
                                    {t(`businessTypes.${type.key}`)}
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="email">{t("form.email")} *</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder={t("form.emailPlaceholder")}
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                email: e.target.value,
                              })
                            }
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">{t("form.phone")} *</Label>
                          <Input
                            id="phone"
                            type="tel"
                            placeholder={t("form.phonePlaceholder")}
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                phone: e.target.value,
                              })
                            }
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="estimatedVolume">
                          {t("form.volume")}
                        </Label>
                        <Select
                          value={formData.estimatedVolume}
                          onValueChange={(v) =>
                            setFormData({ ...formData, estimatedVolume: v })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue
                              placeholder={t("form.volumePlaceholder")}
                            />
                          </SelectTrigger>
                          <SelectContent>
                            {volumes.map((vol) => (
                              <SelectItem key={vol.value} value={vol.value}>
                                {t(`volumes.${vol.key}`)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">{t("form.message")}</Label>
                        <Textarea
                          id="message"
                          rows={4}
                          placeholder={t("form.messagePlaceholder")}
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              message: e.target.value,
                            })
                          }
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-red-600 hover:bg-red-700"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            {t("form.submitting")}
                          </>
                        ) : (
                          <>
                            {t("form.submit")}
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </>
                        )}
                      </Button>

                      <p className="text-xs text-gray-500 text-center">
                        {t("form.privacy")}
                      </p>
                    </form>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
