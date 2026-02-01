"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  Award,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Gift,
  Percent,
  ShoppingBag,
  Star,
  TrendingUp,
  Truck,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

// Dados mockados
const loyaltyData = {
  points: 1250,
  level: "Prata",
  levelIndex: 1,
  nextLevel: "Ouro",
  pointsToNext: 750,
  totalPointsForNext: 2000,
  lifetimePoints: 3500,
  lifetimeSavings: 45.0,
};

const levels = [
  {
    name: "Bronze",
    minPoints: 0,
    discount: 3,
    color: "bg-amber-700",
    benefits: ["3% desconto em pedidos", "Acesso a promoções"],
  },
  {
    name: "Prata",
    minPoints: 500,
    discount: 5,
    color: "bg-gray-400",
    benefits: [
      "5% desconto em pedidos",
      "Entrega prioritária",
      "Ofertas exclusivas",
    ],
  },
  {
    name: "Ouro",
    minPoints: 2000,
    discount: 10,
    color: "bg-yellow-500",
    benefits: [
      "10% desconto em pedidos",
      "Entrega grátis",
      "Amostras grátis",
      "Suporte prioritário",
    ],
  },
  {
    name: "Platina",
    minPoints: 5000,
    discount: 15,
    color: "bg-purple-500",
    benefits: [
      "15% desconto em pedidos",
      "Entrega express grátis",
      "Produtos exclusivos",
      "Gestor de conta dedicado",
    ],
  },
];

const pointsHistory = [
  {
    id: "1",
    date: "2024-01-25",
    type: "earned",
    points: 50,
    description: "Pedido GV-2024-001234",
    orderId: "GV-2024-001234",
  },
  {
    id: "2",
    date: "2024-01-18",
    type: "earned",
    points: 35,
    description: "Pedido GV-2024-001198",
    orderId: "GV-2024-001198",
  },
  {
    id: "3",
    date: "2024-01-15",
    type: "redeemed",
    points: -200,
    description: "Cupão 10% desconto",
  },
  {
    id: "4",
    date: "2024-01-10",
    type: "earned",
    points: 90,
    description: "Pedido GV-2024-001156",
    orderId: "GV-2024-001156",
  },
  {
    id: "5",
    date: "2024-01-05",
    type: "bonus",
    points: 100,
    description: "Bónus de aniversário 🎂",
  },
  {
    id: "6",
    date: "2023-12-20",
    type: "earned",
    points: 65,
    description: "Pedido GV-2023-001089",
    orderId: "GV-2023-001089",
  },
];

const rewards = [
  {
    id: "1",
    name: "5% Desconto",
    points: 200,
    type: "discount",
    value: 5,
    available: true,
  },
  {
    id: "2",
    name: "10% Desconto",
    points: 400,
    type: "discount",
    value: 10,
    available: true,
  },
  {
    id: "3",
    name: "Entrega Grátis",
    points: 300,
    type: "shipping",
    available: true,
  },
  {
    id: "4",
    name: "Geleia Grátis",
    points: 500,
    type: "product",
    available: true,
  },
  {
    id: "5",
    name: "€5 Desconto",
    points: 600,
    type: "cash",
    value: 5,
    available: true,
  },
  {
    id: "6",
    name: "€10 Desconto",
    points: 1000,
    type: "cash",
    value: 10,
    available: true,
  },
];

const howToEarn = [
  {
    icon: ShoppingBag,
    title: "Comprar",
    description: "1 ponto por cada €1 gasto",
    multiplier: "1x",
  },
  {
    icon: Star,
    title: "Avaliar",
    description: "10 pontos por cada avaliação",
    multiplier: "+10",
  },
  {
    icon: Calendar,
    title: "Subscrever",
    description: "2x pontos em subscrições",
    multiplier: "2x",
  },
  {
    icon: Gift,
    title: "Aniversário",
    description: "Bónus especial no seu dia",
    multiplier: "+100",
  },
];

export default function LoyaltyPointsPage() {
  const t = useTranslations("loyalty");
  const [selectedTab, setSelectedTab] = useState("rewards");

  const currentLevelData = levels[loyaltyData.levelIndex];
  const nextLevelData = levels[loyaltyData.levelIndex + 1];
  const progressPercent =
    ((loyaltyData.points - currentLevelData.minPoints) /
      (loyaltyData.totalPointsForNext - currentLevelData.minPoints)) *
    100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/conta" className="hover:text-red-600">
              A Minha Conta
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Pontos de Fidelidade</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Gift className="w-6 h-6 text-red-600" />
            Programa de Fidelidade
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Points Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Card className="overflow-hidden">
            <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 p-8 text-white">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div>
                  <p className="text-white/80 mb-1">Os seus pontos</p>
                  <div className="flex items-baseline gap-3">
                    <span className="text-5xl font-bold">
                      {loyaltyData.points.toLocaleString()}
                    </span>
                    <span className="text-xl text-white/80">pontos</span>
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <Badge
                      className={cn(
                        "text-white border-white/30",
                        currentLevelData.color,
                      )}
                    >
                      <Award className="w-3 h-3 mr-1" />
                      Nível {loyaltyData.level}
                    </Badge>
                    <Badge
                      variant="outline"
                      className="text-white border-white/30"
                    >
                      {currentLevelData.discount}% desconto
                    </Badge>
                  </div>
                </div>

                {nextLevelData && (
                  <div className="lg:text-right">
                    <p className="text-white/80 text-sm mb-2">
                      Faltam{" "}
                      <span className="font-bold text-white">
                        {loyaltyData.pointsToNext}
                      </span>{" "}
                      pontos para {nextLevelData.name}
                    </p>
                    <div className="w-full lg:w-64">
                      <Progress
                        value={progressPercent}
                        className="h-3 bg-white/30"
                      />
                    </div>
                    <p className="text-xs text-white/60 mt-1">
                      {loyaltyData.points} / {loyaltyData.totalPointsForNext}{" "}
                      pontos
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Stats */}
            <CardContent className="p-0">
              <div className="grid grid-cols-3 divide-x">
                <div className="p-4 text-center">
                  <p className="text-2xl font-bold text-gray-900">
                    {loyaltyData.lifetimePoints.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-500">Pontos acumulados</p>
                </div>
                <div className="p-4 text-center">
                  <p className="text-2xl font-bold text-green-600">
                    €{loyaltyData.lifetimeSavings.toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-500">Total poupado</p>
                </div>
                <div className="p-4 text-center">
                  <p className="text-2xl font-bold text-gray-900">
                    {currentLevelData.discount}%
                  </p>
                  <p className="text-sm text-gray-500">Desconto atual</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* How to Earn */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h2 className="text-xl font-bold mb-4">Como ganhar pontos</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {howToEarn.map((item, index) => (
              <Card key={index} className="text-center p-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <item.icon className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-500 mb-2">{item.description}</p>
                <Badge className="bg-green-100 text-green-700">
                  {item.multiplier}
                </Badge>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="rewards" className="gap-2">
              <Gift className="w-4 h-4" />
              Recompensas
            </TabsTrigger>
            <TabsTrigger value="history" className="gap-2">
              <Clock className="w-4 h-4" />
              Histórico
            </TabsTrigger>
            <TabsTrigger value="levels" className="gap-2">
              <Award className="w-4 h-4" />
              Níveis
            </TabsTrigger>
          </TabsList>

          {/* Rewards Tab */}
          <TabsContent value="rewards">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {rewards.map((reward) => {
                const canAfford = loyaltyData.points >= reward.points;

                return (
                  <Card
                    key={reward.id}
                    className={cn(
                      "transition-all",
                      canAfford ? "hover:shadow-lg" : "opacity-60",
                    )}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                          {reward.type === "discount" && (
                            <Percent className="w-6 h-6 text-yellow-600" />
                          )}
                          {reward.type === "shipping" && (
                            <Truck className="w-6 h-6 text-yellow-600" />
                          )}
                          {reward.type === "product" && (
                            <Gift className="w-6 h-6 text-yellow-600" />
                          )}
                          {reward.type === "cash" && (
                            <span className="text-xl">€</span>
                          )}
                        </div>
                        <Badge variant="outline">{reward.points} pts</Badge>
                      </div>
                      <h3 className="font-semibold text-lg mb-2">
                        {reward.name}
                      </h3>
                      <Button
                        className={cn(
                          "w-full",
                          canAfford
                            ? "bg-red-600 hover:bg-red-700"
                            : "bg-gray-300 cursor-not-allowed",
                        )}
                        disabled={!canAfford}
                      >
                        {canAfford
                          ? "Resgatar"
                          : `Faltam ${reward.points - loyaltyData.points} pts`}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history">
            <Card>
              <CardContent className="p-0">
                <div className="divide-y">
                  {pointsHistory.map((entry) => (
                    <div
                      key={entry.id}
                      className="flex items-center justify-between p-4"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center",
                            entry.type === "earned" && "bg-green-100",
                            entry.type === "redeemed" && "bg-red-100",
                            entry.type === "bonus" && "bg-yellow-100",
                          )}
                        >
                          {entry.type === "earned" && (
                            <TrendingUp className="w-5 h-5 text-green-600" />
                          )}
                          {entry.type === "redeemed" && (
                            <Gift className="w-5 h-5 text-red-600" />
                          )}
                          {entry.type === "bonus" && (
                            <Star className="w-5 h-5 text-yellow-600" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">{entry.description}</p>
                          <p className="text-sm text-gray-500">
                            {new Date(entry.date).toLocaleDateString("pt-PT")}
                          </p>
                        </div>
                      </div>
                      <span
                        className={cn(
                          "font-bold",
                          entry.points > 0 ? "text-green-600" : "text-red-600",
                        )}
                      >
                        {entry.points > 0 ? "+" : ""}
                        {entry.points} pts
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Levels Tab */}
          <TabsContent value="levels">
            <div className="space-y-4">
              {levels.map((level, index) => {
                const isCurrentLevel = index === loyaltyData.levelIndex;
                const isUnlocked = index <= loyaltyData.levelIndex;

                return (
                  <Card
                    key={level.name}
                    className={cn(
                      "overflow-hidden transition-all",
                      isCurrentLevel && "ring-2 ring-yellow-500",
                    )}
                  >
                    <div className={cn("h-2", level.color)} />
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                          <div
                            className={cn(
                              "w-14 h-14 rounded-full flex items-center justify-center",
                              isUnlocked ? level.color : "bg-gray-200",
                              isUnlocked && "text-white",
                            )}
                          >
                            {isUnlocked ? (
                              <Award className="w-7 h-7" />
                            ) : (
                              <Award className="w-7 h-7 text-gray-400" />
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="text-xl font-bold">
                                {level.name}
                              </h3>
                              {isCurrentLevel && (
                                <Badge className="bg-yellow-100 text-yellow-700">
                                  Nível Atual
                                </Badge>
                              )}
                              {isUnlocked && !isCurrentLevel && (
                                <Check className="w-5 h-5 text-green-500" />
                              )}
                            </div>
                            <p className="text-gray-500">
                              {level.minPoints === 0
                                ? "Nível inicial"
                                : `A partir de ${level.minPoints.toLocaleString()} pontos`}
                            </p>
                          </div>
                        </div>
                        <Badge
                          className={cn(
                            "text-lg px-3 py-1",
                            level.color,
                            "text-white",
                          )}
                        >
                          {level.discount}%
                        </Badge>
                      </div>

                      <div className="mt-4 pt-4 border-t">
                        <p className="text-sm text-gray-500 mb-2">
                          Benefícios:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {level.benefits.map((benefit, i) => (
                            <Badge
                              key={i}
                              variant="outline"
                              className={cn(
                                isUnlocked
                                  ? "border-green-200 text-green-700"
                                  : "text-gray-400",
                              )}
                            >
                              {isUnlocked && <Check className="w-3 h-3 mr-1" />}
                              {benefit}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
