"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/i18n/routing";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Calendar,
  ChevronRight,
  Eye,
  Heart,
  Leaf,
  MapPin,
  Quote,
  Sparkles,
  Target,
  Truck,
  Users,
} from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";

const stats = [
  { value: "15+", label: "Anos de experiência", icon: Calendar },
  { value: "50.000+", label: "Clientes satisfeitos", icon: Users },
  { value: "500+", label: "Toneladas anuais", icon: Truck },
  { value: "100%", label: "Produção local", icon: MapPin },
];

const values = [
  {
    icon: Leaf,
    title: "Sustentabilidade",
    description:
      "Práticas agrícolas responsáveis que respeitam o meio ambiente e promovem a biodiversidade.",
  },
  {
    icon: Award,
    title: "Qualidade Premium",
    description:
      "Seleção rigorosa dos melhores morangos, garantindo frescura e sabor incomparáveis.",
  },
  {
    icon: Heart,
    title: "Paixão Familiar",
    description:
      "Três gerações dedicadas ao cultivo de morangos com amor e dedicação.",
  },
  {
    icon: Users,
    title: "Comunidade Local",
    description:
      "Apoio à economia local e valorização do trabalho dos agricultores galegos.",
  },
];

const timeline = [
  {
    year: "1985",
    title: "O Início",
    description:
      "Manuel García planta os primeiros morangueiros na sua quinta em A Coruña.",
  },
  {
    year: "1995",
    title: "Crescimento",
    description:
      "A segunda geração junta-se ao negócio, expandindo a produção.",
  },
  {
    year: "2008",
    title: "Certificação Orgânica",
    description: "Obtemos a certificação de produção biológica europeia.",
  },
  {
    year: "2015",
    title: "Inovação",
    description:
      "Implementação de estufas inteligentes com controlo climático.",
  },
  {
    year: "2020",
    title: "Gota Vermelha Online",
    description:
      "Lançamento da loja online, levando os nossos morangos a toda a Península.",
  },
  {
    year: "2024",
    title: "Expansão Europeia",
    description: "Início das entregas para toda a União Europeia.",
  },
];

const team = [
  {
    name: "Manuel García",
    role: "Fundador",
    image: "/images/team/manuel.jpg",
    quote: "Cada morango conta uma história de dedicação.",
  },
  {
    name: "Ana García",
    role: "Diretora de Operações",
    image: "/images/team/ana.jpg",
    quote: "A qualidade não é um objetivo, é um hábito.",
  },
  {
    name: "Pedro García",
    role: "Diretor Agrícola",
    image: "/images/team/pedro.jpg",
    quote: "Respeitamos a terra que nos dá tanto.",
  },
];

export default function AboutPage() {
  const t = useTranslations("about");

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-red-600 to-red-700 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute w-96 h-96 rounded-full bg-white -top-20 -left-20" />
          <div className="absolute w-64 h-64 rounded-full bg-white -bottom-10 right-20" />
        </div>
        <div className="container mx-auto px-4 relative">
          <div className="flex items-center gap-2 text-sm text-white/70 mb-4">
            <Link href="/" className="hover:text-white">
              Início
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span>Sobre Nós</span>
          </div>
          <div className="max-w-3xl">
            <Badge className="bg-white/20 text-white mb-6">
              <Heart className="w-3 h-3 mr-1 fill-white" />
              Desde 1985
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Da Terra à Sua Mesa com Amor e Dedicação
            </h1>
            <p className="text-xl text-white/80">
              Somos uma família galega com mais de três décadas de paixão pelo
              cultivo de morangos. Cada fruto que produzimos é resultado de
              tradição, inovação e muito carinho.
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="container mx-auto px-4 -mt-10 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="w-6 h-6 text-red-600" />
                  </div>
                  <p className="text-3xl font-bold text-red-600">
                    {stat.value}
                  </p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge className="mb-4 bg-red-100 text-red-700">
                <Sparkles className="w-3 h-3 mr-1" />A Nossa História
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Uma Paixão que Atravessa Gerações
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Tudo começou em 1985, quando Manuel García, o nosso fundador,
                  decidiu transformar as terras da família numa quinta dedicada
                  ao cultivo de morangos. Com apenas uma pequena parcela e muita
                  determinação, plantou os primeiros morangueiros.
                </p>
                <p>
                  Hoje, três gerações depois, a Gota Vermelha cresceu para se
                  tornar uma referência na produção de morangos premium na
                  Galiza. Mantemos os mesmos valores que nos guiaram desde o
                  início: respeito pela terra, dedicação à qualidade e
                  compromisso com os nossos clientes.
                </p>
                <p>
                  Os nossos campos, banhados pelo clima ameno da Galiza,
                  produzem morangos com um sabor único e intenso, reconhecidos
                  pela sua doçura natural e textura perfeita.
                </p>
              </div>
              <Link href="/shop/produtos">
                <Button className="mt-6 bg-red-600 hover:bg-red-700">
                  Conhecer os nossos produtos
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden bg-gray-200">
                <Image
                  src="/images/about/farm.jpg"
                  alt="Nossa quinta"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg">
                <p className="text-4xl font-bold text-red-600">39</p>
                <p className="text-sm text-gray-500">Anos de história</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="overflow-hidden">
              <div className="h-2 bg-red-600" />
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-2xl font-bold mb-4">A Nossa Missão</h3>
                <p className="text-gray-600">
                  Levar morangos frescos e de qualidade superior a todas as
                  mesas, promovendo práticas agrícolas sustentáveis e apoiando a
                  economia local galega. Queremos que cada cliente experimente o
                  verdadeiro sabor do morango, cultivado com paixão e
                  responsabilidade.
                </p>
              </CardContent>
            </Card>
            <Card className="overflow-hidden">
              <div className="h-2 bg-green-600" />
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Eye className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold mb-4">A Nossa Visão</h3>
                <p className="text-gray-600">
                  Ser reconhecidos como a principal referência em morangos
                  premium na Península Ibérica, liderando a inovação no sector
                  agrícola e inspirando outras famílias a seguirem práticas de
                  cultivo sustentável e de excelência.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-red-100 text-red-700">
              Os Nossos Valores
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              O Que Nos Move
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <value.icon className="w-8 h-8 text-red-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                    <p className="text-gray-600 text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-red-100 text-red-700">
              <Calendar className="w-3 h-3 mr-1" />A Nossa Jornada
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Marcos da Nossa História
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-red-200 hidden md:block" />
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div
                    className={`flex-1 ${index % 2 === 0 ? "md:text-right" : ""}`}
                  >
                    <Card>
                      <CardContent className="p-6">
                        <Badge className="mb-2 bg-red-600">{item.year}</Badge>
                        <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                        <p className="text-gray-600">{item.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="hidden md:flex w-4 h-4 rounded-full bg-red-600 relative z-10 flex-shrink-0" />
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-red-100 text-red-700">
              <Users className="w-3 h-3 mr-1" />A Família
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Conheça a Nossa Equipa
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Por detrás de cada morango, há uma equipa dedicada que trabalha
              diariamente para garantir a melhor qualidade.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center overflow-hidden">
                  <div className="aspect-square relative bg-gray-200">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold">{member.name}</h3>
                    <p className="text-red-600 mb-4">{member.role}</p>
                    <div className="flex items-start gap-2 text-gray-500 text-sm italic">
                      <Quote className="w-4 h-4 flex-shrink-0 mt-1" />
                      <p>{member.quote}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-pink-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Experimente o Sabor Autêntico da Galiza
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Descubra por que milhares de famílias escolhem os nossos morangos.
            Qualidade premium, do campo à sua mesa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop/produtos">
              <Button
                size="lg"
                className="bg-white text-red-600 hover:bg-gray-100"
              >
                Comprar agora
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/contacto">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                Contactar-nos
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
