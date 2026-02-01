"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  MapPin,
  Package,
  Search,
  Truck,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

// Zonas de entrega
const deliveryZones = [
  {
    id: "corunha-cidade",
    name: "A Coruña Cidade",
    description: "Centro e áreas urbanas",
    deliveryTime: "24h",
    minOrder: 15,
    deliveryFee: 0,
    freeFrom: 15,
    available: true,
    days: ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"],
    postalCodes: [
      "15001",
      "15002",
      "15003",
      "15004",
      "15005",
      "15006",
      "15007",
      "15008",
      "15009",
      "15010",
      "15011",
    ],
    highlight: true,
  },
  {
    id: "corunha-arredores",
    name: "A Coruña Arredores",
    description: "Arteixo, Culleredo, Oleiros, Cambre",
    deliveryTime: "24-48h",
    minOrder: 25,
    deliveryFee: 2.5,
    freeFrom: 40,
    available: true,
    days: ["Terça", "Quinta", "Sábado"],
    postalCodes: [
      "15142",
      "15143",
      "15144",
      "15165",
      "15166",
      "15172",
      "15173",
      "15174",
      "15175",
      "15176",
      "15177",
      "15178",
      "15179",
      "15180",
      "15181",
      "15182",
      "15183",
      "15184",
      "15185",
      "15186",
      "15187",
      "15188",
      "15189",
      "15190",
      "15191",
      "15192",
      "15193",
      "15194",
      "15195",
      "15196",
      "15197",
      "15198",
      "15199",
    ],
    highlight: false,
  },
  {
    id: "ferrol",
    name: "Ferrol",
    description: "Ferrol e Narón",
    deliveryTime: "48h",
    minOrder: 30,
    deliveryFee: 3.5,
    freeFrom: 50,
    available: true,
    days: ["Quarta", "Sábado"],
    postalCodes: [
      "15401",
      "15402",
      "15403",
      "15404",
      "15405",
      "15406",
      "15407",
      "15408",
      "15409",
      "15410",
      "15411",
      "15570",
      "15571",
      "15572",
      "15573",
      "15574",
      "15575",
      "15576",
      "15577",
      "15578",
      "15579",
      "15580",
    ],
    highlight: false,
  },
  {
    id: "santiago",
    name: "Santiago de Compostela",
    description: "Santiago e arredores",
    deliveryTime: "48h",
    minOrder: 30,
    deliveryFee: 3.5,
    freeFrom: 50,
    available: true,
    days: ["Terça", "Sexta"],
    postalCodes: [
      "15701",
      "15702",
      "15703",
      "15704",
      "15705",
      "15706",
      "15707",
      "15708",
      "15709",
      "15710",
      "15711",
      "15712",
      "15713",
      "15714",
      "15715",
      "15716",
      "15717",
      "15718",
      "15719",
      "15720",
      "15721",
      "15722",
      "15780",
      "15781",
      "15782",
      "15783",
      "15784",
      "15785",
      "15786",
      "15787",
      "15788",
      "15789",
      "15790",
      "15791",
      "15792",
      "15793",
      "15794",
      "15795",
      "15796",
      "15797",
      "15798",
      "15799",
      "15800",
      "15801",
      "15802",
      "15803",
      "15804",
      "15805",
      "15806",
      "15807",
      "15808",
      "15809",
      "15810",
      "15811",
      "15812",
      "15813",
      "15814",
      "15815",
      "15816",
      "15817",
      "15818",
      "15819",
      "15820",
      "15821",
      "15822",
    ],
    highlight: false,
  },
  {
    id: "lugo",
    name: "Lugo",
    description: "Cidade de Lugo",
    deliveryTime: "48-72h",
    minOrder: 40,
    deliveryFee: 4.5,
    freeFrom: 60,
    available: true,
    days: ["Quinta"],
    postalCodes: [
      "27001",
      "27002",
      "27003",
      "27004",
      "27005",
      "27006",
      "27007",
      "27008",
      "27009",
      "27010",
    ],
    highlight: false,
  },
  {
    id: "resto-galicia",
    name: "Resto da Galiza",
    description: "Outras localidades",
    deliveryTime: "72h+",
    minOrder: 50,
    deliveryFee: 5.99,
    freeFrom: 80,
    available: true,
    days: ["Consultar"],
    postalCodes: [],
    highlight: false,
  },
];

// FAQs
const faqs = [
  {
    question: "Quanto tempo demora a entrega?",
    answer:
      "Na cidade de A Coruña, entregamos em 24 horas. Nas zonas periféricas e outras cidades, o prazo varia entre 24 e 72 horas dependendo da localização.",
  },
  {
    question: "Posso escolher o horário de entrega?",
    answer:
      "Sim! Durante o checkout pode escolher entre três faixas horárias: manhã (9h-13h), tarde (14h-18h) ou noite (18h-21h).",
  },
  {
    question: "E se não estiver em casa?",
    answer:
      "Pode deixar instruções especiais no checkout (ex: entregar ao vizinho, portaria). Se não for possível entregar, contactamos para reagendar.",
  },
  {
    question: "A entrega é gratuita?",
    answer:
      "Sim! Na cidade de A Coruña a entrega é gratuita para pedidos a partir de 15€. Nas outras zonas, consulte os valores mínimos para entrega gratuita.",
  },
  {
    question: "Entregam ao fim de semana?",
    answer:
      "Sim, entregamos aos sábados na maioria das zonas. Domingos e feriados não há entregas.",
  },
];

export default function ZonasEntregaPage() {
  const t = useTranslations("deliveryZones");
  const [postalCode, setPostalCode] = useState("");
  const [searchResult, setSearchResult] = useState<
    (typeof deliveryZones)[0] | null
  >(null);
  const [notFound, setNotFound] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const handleSearch = () => {
    if (!postalCode.trim()) return;

    const normalizedCode = postalCode.trim().replace(/\s/g, "");

    // Procurar zona pelo código postal
    const zone = deliveryZones.find((z) =>
      z.postalCodes.some((code) => normalizedCode.startsWith(code.slice(0, 3))),
    );

    if (zone) {
      setSearchResult(zone);
      setNotFound(false);
    } else {
      // Verificar se é código postal galego (27xxx, 15xxx, 32xxx, 36xxx)
      if (/^(15|27|32|36)\d{3}$/.test(normalizedCode)) {
        setSearchResult(
          deliveryZones.find((z) => z.id === "resto-galicia") || null,
        );
        setNotFound(false);
      } else {
        setSearchResult(null);
        setNotFound(true);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-red-600 to-red-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-white/70 mb-4">
            <Link href="/" className="hover:text-white">
              Início
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span>Zonas de Entrega</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <Badge className="bg-white/20 text-white mb-4">
              <Truck className="w-3 h-3 mr-1" />
              Entregas
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {t("title")}
            </h1>
            <p className="text-xl text-white/80 mb-8">{t("subtitle")}</p>

            {/* Search by postal code */}
            <Card className="bg-white text-gray-900">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-red-600" />
                  {t("checkZone")}
                </h3>
                <div className="flex gap-2">
                  <Input
                    type="text"
                    placeholder={t("postalPlaceholder")}
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    className="flex-1"
                  />
                  <Button
                    onClick={handleSearch}
                    className="bg-red-600 hover:bg-red-700"
                  >
                    <Search className="w-4 h-4 mr-2" />
                    {t("verify")}
                  </Button>
                </div>

                {/* Search Result */}
                {searchResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg"
                  >
                    <div className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-semibold text-green-800">
                          {t("weDeliver")}
                        </p>
                        <p className="text-sm text-green-700 mt-1">
                          <strong>{searchResult.name}</strong> -{" "}
                          {t("deliveryIn")} {searchResult.deliveryTime}
                        </p>
                        <p className="text-sm text-green-600 mt-1">
                          {searchResult.deliveryFee === 0
                            ? `${t("freeFrom")} €${searchResult.freeFrom}`
                            : `${t("deliveryFee")}: €${searchResult.deliveryFee} (${t("freeAbove")} €${searchResult.freeFrom})`}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {notFound && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                      <div>
                        <p className="font-semibold text-yellow-800">
                          {t("zoneNotFound")}
                        </p>
                        <p className="text-sm text-yellow-700 mt-1">
                          {t("zoneNotFoundMsg")}
                        </p>
                        <Link href="/contacto">
                          <Button variant="outline" size="sm" className="mt-2">
                            Contactar
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Delivery Zones */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">
            {t("ourZones")}
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            {t("ourZonesSubtitle")}
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deliveryZones.map((zone, index) => (
              <motion.div
                key={zone.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card
                  className={cn(
                    "h-full transition-shadow hover:shadow-lg",
                    zone.highlight && "ring-2 ring-red-500",
                  )}
                >
                  {zone.highlight && (
                    <div className="bg-red-600 text-white text-center text-sm py-1 font-medium">
                      {t("preferredZone")}
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-red-600" />
                        {zone.name}
                      </span>
                      {zone.available ? (
                        <Badge className="bg-green-100 text-green-700">
                          {t("active")}
                        </Badge>
                      ) : (
                        <Badge variant="secondary">{t("comingSoon")}</Badge>
                      )}
                    </CardTitle>
                    <p className="text-sm text-gray-500">{zone.description}</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span>{zone.deliveryTime}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Package className="w-4 h-4 text-gray-400" />
                        <span>
                          {t("minOrder")} €{zone.minOrder}
                        </span>
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <p className="text-sm font-medium mb-2">
                        {t("deliveryFee")}:
                      </p>
                      {zone.deliveryFee === 0 ? (
                        <p className="text-green-600 font-semibold">
                          {t("freeFrom")} €{zone.freeFrom}
                        </p>
                      ) : (
                        <p className="text-gray-700">
                          €{zone.deliveryFee}{" "}
                          <span className="text-sm text-gray-500">
                            ({t("freeAbove")} €{zone.freeFrom})
                          </span>
                        </p>
                      )}
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">
                        {t("deliveryDays")}:
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {zone.days.map((day) => (
                          <Badge
                            key={day}
                            variant="outline"
                            className="text-xs"
                          >
                            {day}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Time Slots */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">
            {t("deliveryTimes")}
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            {t("deliveryTimesSubtitle")}
          </p>

          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { id: "morning", label: t("morning"), time: "9:00 - 13:00" },
              { id: "afternoon", label: t("afternoon"), time: "14:00 - 18:00" },
              { id: "evening", label: t("evening"), time: "18:00 - 21:00" },
            ].map((slot, index) => (
              <motion.div
                key={slot.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
                      <Clock className="w-8 h-8 text-red-600" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{slot.label}</h3>
                    <p className="text-2xl font-bold text-red-600">
                      {slot.time}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            {t("howItWorks")}
          </h2>

          <div className="grid md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Package, title: t("step1"), desc: t("step1Desc") },
              { icon: Calendar, title: t("step2"), desc: t("step2Desc") },
              { icon: Truck, title: t("step3"), desc: t("step3Desc") },
              { icon: Check, title: t("step4"), desc: t("step4Desc") },
            ].map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="relative">
                  <div className="w-16 h-16 mx-auto mb-4 bg-red-600 rounded-full flex items-center justify-center text-white">
                    <step.icon className="w-8 h-8" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-white border-2 border-red-600 rounded-full flex items-center justify-center font-bold text-red-600">
                    {index + 1}
                  </div>
                </div>
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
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

      {/* CTA */}
      <section className="py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">{t("readyToOrder")}</h2>
          <p className="text-red-100 mb-8 max-w-xl mx-auto">
            {t("readyToOrderSubtitle")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop/produtos">
              <Button
                size="lg"
                className="bg-white text-red-600 hover:bg-gray-100"
              >
                {t("viewProducts")}
              </Button>
            </Link>
            <Link href="/contacto">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-red-700"
              >
                Contactar
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
