"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  Award,
  Calendar,
  Check,
  Clock,
  Gift,
  Leaf,
  Package,
  Pause,
  Percent,
  RefreshCw,
  ShoppingCart,
  Star,
  Truck,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

export default function AssinaturasPage() {
  const t = useTranslations("subscriptionsPage");
  const [selectedPlan, setSelectedPlan] = useState<string>("familiar");
  const [selectedFrequency, setSelectedFrequency] = useState<string>("weekly");
  const [selectedDay, setSelectedDay] = useState<string>("wednesday");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("morning");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Translated benefits
  const benefits = [
    {
      icon: Percent,
      title: t("discount"),
      description: t("discountDesc"),
    },
    {
      icon: Truck,
      title: t("priorityDelivery"),
      description: t("priorityDeliveryDesc"),
    },
    {
      icon: Pause,
      title: t("flexibility"),
      description: t("flexibilityDesc"),
    },
    {
      icon: Gift,
      title: t("gifts"),
      description: t("giftsDesc"),
    },
    {
      icon: Leaf,
      title: t("freshest"),
      description: t("freshestDesc"),
    },
    {
      icon: Award,
      title: t("doublePoints"),
      description: t("doublePointsDesc"),
    },
  ];

  // Translated plans
  const plans = [
    {
      id: "basico",
      name: t("basic"),
      description: t("basicDesc"),
      price: 12.99,
      originalPrice: 14.99,
      discount: 15,
      features: [
        `250g ${t("freshStrawberries")}`,
        t("weeklyDelivery"),
        t("totalFlexibility"),
        t("cancelAnytime"),
      ],
      popular: false,
      color: "bg-green-500",
    },
    {
      id: "familiar",
      name: t("family"),
      description: t("familyDesc"),
      price: 22.99,
      originalPrice: 27.99,
      discount: 18,
      features: [
        `500g ${t("freshStrawberries")}`,
        t("weeklyDelivery"),
        t("priorityDeliveryFeature"),
        t("exclusiveRecipes"),
        t("surpriseGifts"),
      ],
      popular: true,
      color: "bg-red-500",
    },
    {
      id: "premium",
      name: t("premium"),
      description: t("premiumDesc"),
      price: 39.99,
      originalPrice: 49.99,
      discount: 20,
      features: [
        `1kg ${t("freshStrawberries")}`,
        t("weeklyDelivery"),
        t("freeDelivery"),
        t("exclusiveProducts"),
        t("earlyAccess"),
        t("dedicatedSupport"),
      ],
      popular: false,
      color: "bg-purple-500",
    },
  ];

  // Translated frequencies
  const freqs = [
    { id: "weekly", label: t("weekly"), discount: 0 },
    { id: "biweekly", label: t("biweekly"), discount: 5 },
    { id: "monthly", label: t("monthly"), discount: 10 },
  ];

  // Translated days
  const days = [
    { id: "monday", label: t("monday") },
    { id: "wednesday", label: t("wednesday") },
    { id: "friday", label: t("friday") },
    { id: "saturday", label: t("saturday") },
  ];

  // Translated time slots
  const slots = [
    { id: "morning", label: t("morningTime") },
    { id: "afternoon", label: t("afternoonTime") },
    { id: "evening", label: t("eveningTime") },
  ];

  // Translated FAQs
  const faqs = [
    {
      question: t("faqCancel"),
      answer: t("faqCancelAnswer"),
    },
    {
      question: t("faqDelivery"),
      answer: t("faqDeliveryAnswer"),
    },
    {
      question: t("faqChangePlan"),
      answer: t("faqChangePlanAnswer"),
    },
    {
      question: t("faqNotHome"),
      answer: t("faqNotHomeAnswer"),
    },
    {
      question: t("faqFresh"),
      answer: t("faqFreshAnswer"),
    },
  ];

  const selectedPlanData = plans.find((p) => p.id === selectedPlan);
  const selectedFreqData = freqs.find((f) => f.id === selectedFrequency);

  // Calcular preço final com desconto de frequência
  const calculateFinalPrice = () => {
    if (!selectedPlanData || !selectedFreqData) return 0;
    const frequencyDiscount = selectedFreqData.discount / 100;
    return selectedPlanData.price * (1 - frequencyDiscount);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <Badge className="mb-4 bg-red-100 text-red-700 hover:bg-red-100">
              <RefreshCw className="w-3 h-3 mr-1" />
              {t("title")}
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {t("title")}{" "}
              <span className="text-red-600">{t("titleHighlight")}</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">{t("subtitle")}</p>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-red-200 rounded-full opacity-20 blur-xl" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-red-300 rounded-full opacity-20 blur-xl" />
      </section>

      {/* Benefits Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-10">
            {t("benefits")}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 mx-auto mb-3 bg-red-100 rounded-full flex items-center justify-center">
                  <benefit.icon className="w-7 h-7 text-red-600" />
                </div>
                <h3 className="font-semibold text-sm mb-1">{benefit.title}</h3>
                <p className="text-xs text-gray-500">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">
            {t("choosePlan")}
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            {t("choosePlanSubtitle")}
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card
                  className={cn(
                    "relative cursor-pointer transition-all duration-300 hover:shadow-xl",
                    selectedPlan === plan.id
                      ? "ring-2 ring-red-500 shadow-lg"
                      : "hover:shadow-md",
                    plan.popular && "border-red-500",
                  )}
                  onClick={() => setSelectedPlan(plan.id)}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-red-500 text-white">
                        <Star className="w-3 h-3 mr-1 fill-current" />
                        {t("mostPopular")}
                      </Badge>
                    </div>
                  )}

                  <CardHeader className="text-center pb-2">
                    <div
                      className={cn(
                        "w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center",
                        plan.color,
                      )}
                    >
                      <Package className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-xl">{plan.name}</CardTitle>
                    <p className="text-sm text-gray-500">{plan.description}</p>
                  </CardHeader>

                  <CardContent className="text-center">
                    <div className="mb-4">
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-3xl font-bold text-gray-900">
                          €{plan.price.toFixed(2)}
                        </span>
                        <span className="text-gray-500">{t("perWeek")}</span>
                      </div>
                      <div className="flex items-center justify-center gap-2 mt-1">
                        <span className="text-sm text-gray-400 line-through">
                          €{plan.originalPrice.toFixed(2)}
                        </span>
                        <Badge
                          variant="secondary"
                          className="bg-green-100 text-green-700"
                        >
                          -{plan.discount}%
                        </Badge>
                      </div>
                    </div>

                    <Separator className="my-4" />

                    <ul className="space-y-3 text-left">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      className={cn(
                        "w-full mt-6",
                        selectedPlan === plan.id
                          ? "bg-red-600 hover:bg-red-700"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200",
                      )}
                    >
                      {selectedPlan === plan.id ? t("selected") : t("select")}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Configuration Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">
              {t("configureSubscription")}
            </h2>

            <Card>
              <CardContent className="p-6 space-y-8">
                {/* Frequência */}
                <div>
                  <Label className="text-base font-semibold mb-4 block">
                    <Calendar className="w-4 h-4 inline mr-2" />
                    {t("deliveryFrequency")}
                  </Label>
                  <RadioGroup
                    value={selectedFrequency}
                    onValueChange={setSelectedFrequency}
                    className="grid grid-cols-3 gap-4"
                  >
                    {freqs.map((freq) => (
                      <Label
                        key={freq.id}
                        htmlFor={freq.id}
                        className={cn(
                          "flex flex-col items-center justify-center p-4 rounded-lg border-2 cursor-pointer transition-all",
                          selectedFrequency === freq.id
                            ? "border-red-500 bg-red-50"
                            : "border-gray-200 hover:border-gray-300",
                        )}
                      >
                        <RadioGroupItem
                          value={freq.id}
                          id={freq.id}
                          className="sr-only"
                        />
                        <span className="font-medium">{freq.label}</span>
                        {freq.discount > 0 && (
                          <Badge
                            variant="secondary"
                            className="mt-2 bg-green-100 text-green-700"
                          >
                            +{freq.discount}% {t("extraDiscount")}
                          </Badge>
                        )}
                      </Label>
                    ))}
                  </RadioGroup>
                </div>

                <Separator />

                {/* Dia de entrega */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-base font-semibold mb-3 block">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      {t("deliveryDay")}
                    </Label>
                    <Select value={selectedDay} onValueChange={setSelectedDay}>
                      <SelectTrigger>
                        <SelectValue placeholder={t("deliveryDay")} />
                      </SelectTrigger>
                      <SelectContent>
                        {days.map((day) => (
                          <SelectItem key={day.id} value={day.id}>
                            {day.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-base font-semibold mb-3 block">
                      <Clock className="w-4 h-4 inline mr-2" />
                      {t("deliveryTime")}
                    </Label>
                    <Select
                      value={selectedTimeSlot}
                      onValueChange={setSelectedTimeSlot}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={t("deliveryTime")} />
                      </SelectTrigger>
                      <SelectContent>
                        {slots.map((slot) => (
                          <SelectItem key={slot.id} value={slot.id}>
                            {slot.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Separator />

                {/* Resumo */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="font-semibold mb-4">{t("summary")}</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">{t("plan")}:</span>
                      <span className="font-medium">
                        {selectedPlanData?.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">{t("frequency")}:</span>
                      <span className="font-medium">
                        {selectedFreqData?.label}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">{t("delivery")}:</span>
                      <span className="font-medium">
                        {days.find((d) => d.id === selectedDay)?.label},{" "}
                        {slots.find((s) => s.id === selectedTimeSlot)?.label}
                      </span>
                    </div>
                    <Separator className="my-3" />
                    <div className="flex justify-between text-base">
                      <span className="font-semibold">
                        {t("totalPerDelivery")}:
                      </span>
                      <span className="font-bold text-red-600">
                        €{calculateFinalPrice().toFixed(2)}
                      </span>
                    </div>
                    {selectedFreqData && selectedFreqData.discount > 0 && (
                      <p className="text-xs text-green-600">
                        {t("additionalSavings", {
                          percent: selectedFreqData.discount,
                          frequency: selectedFreqData.label.toLowerCase(),
                        })}
                      </p>
                    )}
                  </div>
                </div>

                <Button className="w-full bg-red-600 hover:bg-red-700 text-lg py-6">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  {t("startSubscription")}
                </Button>

                <p className="text-center text-xs text-gray-500">
                  {t("termsAccept")}{" "}
                  <Link href="/termos" className="underline">
                    {t("termsOfService")}
                  </Link>{" "}
                  {t("and")}{" "}
                  <Link href="/privacidade" className="underline">
                    {t("privacyPolicy")}
                  </Link>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">{t("faq")}</h2>
          <p className="text-gray-600 text-center mb-12">{t("faqSubtitle")}</p>

          <div className="max-w-2xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <Card
                key={index}
                className={cn(
                  "cursor-pointer transition-all",
                  expandedFaq === index && "ring-1 ring-red-200",
                )}
                onClick={() =>
                  setExpandedFaq(expandedFaq === index ? null : index)
                }
              >
                <CardContent className="p-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-medium">{faq.question}</h3>
                    <div
                      className={cn(
                        "w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center transition-transform",
                        expandedFaq === index && "rotate-45",
                      )}
                    >
                      <X className="w-4 h-4 text-gray-500" />
                    </div>
                  </div>
                  {expandedFaq === index && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="text-gray-600 text-sm mt-3"
                    >
                      {faq.answer}
                    </motion.p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">{t("ctaTitle")}</h2>
          <p className="text-red-100 mb-8 max-w-xl mx-auto">
            {t("ctaSubtitle")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-red-600 hover:bg-gray-100"
            >
              {t("startNow")}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-red-700"
            >
              <Link href="/contacto">{t("talkToUs")}</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
