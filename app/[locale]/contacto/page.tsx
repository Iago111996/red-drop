"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@/i18n/routing";
import { motion } from "framer-motion";
import {
  Building2,
  Check,
  ChevronRight,
  Clock,
  CreditCard,
  HelpCircle,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Package,
  Phone,
  Send,
  Truck,
  Users,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "info@gotavermelha.com",
    subtitle: "Resposta em 24 horas",
    href: "mailto:info@gotavermelha.com",
  },
  {
    icon: Phone,
    title: "Telefone",
    value: "+34 981 234 567",
    subtitle: "Segunda a Sexta, 9h-18h",
    href: "tel:+34981234567",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp",
    value: "+34 600 123 456",
    subtitle: "Resposta rápida",
    href: "https://wa.me/34600123456",
  },
  {
    icon: MapPin,
    title: "Morada",
    value: "Rua dos Morangos, 123",
    subtitle: "15001 A Coruña, Galiza",
    href: "https://maps.google.com",
  },
];

const faqs = [
  {
    question: "Qual é o prazo de entrega?",
    answer:
      "Entregamos em 24-48 horas na Galiza, 48-72 horas no resto de Espanha e Portugal, e 3-5 dias úteis para outros países da UE.",
  },
  {
    question: "Posso alterar ou cancelar o meu pedido?",
    answer:
      "Pode alterar ou cancelar o seu pedido até 2 horas após a confirmação. Após esse período, o pedido já estará em processamento.",
  },
  {
    question: "Como funciona a subscrição?",
    answer:
      "A subscrição permite receber morangos frescos regularmente (semanal, quinzenal ou mensal). Pode pausar, modificar ou cancelar a qualquer momento.",
  },
  {
    question: "Os produtos são frescos?",
    answer:
      "Sim! Os nossos morangos são colhidos no máximo 24 horas antes do envio, garantindo frescura e qualidade máxima.",
  },
  {
    question: "Fazem entregas para empresas (B2B)?",
    answer:
      "Sim, temos um programa especial para clientes empresariais com preços por grosso, faturação mensal e entregas programadas. Contacte-nos para mais informações.",
  },
  {
    question: "Qual é a política de devolução?",
    answer:
      "Devido à natureza perecível dos produtos, não aceitamos devoluções. No entanto, se receber produtos danificados, contacte-nos em 24 horas com fotografias para reposição ou reembolso.",
  },
];

const subjects = [
  { value: "pedido", label: "Sobre o meu pedido", icon: Package },
  { value: "pagamento", label: "Pagamentos", icon: CreditCard },
  { value: "entrega", label: "Entregas", icon: Truck },
  { value: "b2b", label: "Vendas por grosso (B2B)", icon: Building2 },
  { value: "parceria", label: "Parcerias", icon: Users },
  { value: "outro", label: "Outro assunto", icon: HelpCircle },
];

export default function ContactPage() {
  const t = useTranslations("contact");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    orderNumber: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simular envio
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Mensagem Enviada!
          </h1>
          <p className="text-gray-600 mb-8">
            Obrigado pelo seu contacto. Responderemos o mais brevemente
            possível, normalmente dentro de 24 horas úteis.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/">
              <Button variant="outline">Voltar ao início</Button>
            </Link>
            <Button
              className="bg-red-600 hover:bg-red-700"
              onClick={() => {
                setIsSubmitted(false);
                setFormData({
                  name: "",
                  email: "",
                  phone: "",
                  subject: "",
                  orderNumber: "",
                  message: "",
                });
              }}
            >
              Enviar outra mensagem
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-pink-600 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center gap-2 text-sm text-white/70 mb-4">
            <Link href="/" className="hover:text-white">
              Início
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span>Contacto</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Fale Connosco</h1>
          <p className="text-xl text-white/80 max-w-2xl">
            Estamos aqui para ajudar! Entre em contacto connosco através de
            qualquer um dos canais abaixo ou envie-nos uma mensagem.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Contact Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 -mt-20 mb-12">
          {contactInfo.map((info, index) => (
            <motion.a
              key={info.title}
              href={info.href}
              target={info.href.startsWith("http") ? "_blank" : undefined}
              rel={
                info.href.startsWith("http") ? "noopener noreferrer" : undefined
              }
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="text-center hover:shadow-lg transition-shadow h-full">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <info.icon className="w-6 h-6 text-red-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">
                    {info.title}
                  </h3>
                  <p className="text-red-600 font-medium text-sm mb-1">
                    {info.value}
                  </p>
                  <p className="text-xs text-gray-500">{info.subtitle}</p>
                </CardContent>
              </Card>
            </motion.a>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Send className="w-5 h-5 text-red-600" />
                  Envie-nos uma mensagem
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nome completo *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Telefone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Assunto *</Label>
                      <Select
                        value={formData.subject}
                        onValueChange={(v) =>
                          setFormData({ ...formData, subject: v })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione um assunto" />
                        </SelectTrigger>
                        <SelectContent>
                          {subjects.map((subject) => (
                            <SelectItem
                              key={subject.value}
                              value={subject.value}
                            >
                              <div className="flex items-center gap-2">
                                <subject.icon className="w-4 h-4" />
                                {subject.label}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {formData.subject === "pedido" && (
                    <div className="space-y-2">
                      <Label htmlFor="orderNumber">Número do pedido</Label>
                      <Input
                        id="orderNumber"
                        placeholder="GV-2024-XXXXXX"
                        value={formData.orderNumber}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            orderNumber: e.target.value,
                          })
                        }
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="message">Mensagem *</Label>
                    <Textarea
                      id="message"
                      rows={5}
                      placeholder="Descreva a sua questão ou pedido..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-red-600 hover:bg-red-700"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />A
                        enviar...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Enviar mensagem
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-red-600" />
                  Perguntas Frequentes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-left">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-600">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>

                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">
                    Não encontrou a resposta que procurava?
                    <br />
                    Entre em contacto connosco e teremos todo o gosto em ajudar!
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Map */}
            <Card className="mt-6 overflow-hidden">
              <div className="aspect-video bg-gray-200 relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2904.4867689815815!2d-8.412841523475098!3d43.370834471114945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd2e7cfcb0c39517%3A0x6e7e8e5a5f8c5c5c!2sA%20Coru%C3%B1a%2C%20Spain!5e0!3m2!1sen!2spt!4v1705329600000!5m2!1sen!2spt"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                />
              </div>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">Gota Vermelha</p>
                    <p className="text-sm text-gray-500">
                      Rua dos Morangos, 123, 15001 A Coruña
                    </p>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MapPin className="w-4 h-4 mr-2" />
                      Direções
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Business Hours */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12"
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-red-600" />
                <h3 className="font-semibold">Horário de Atendimento</h3>
              </div>
              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="font-medium text-green-800">Segunda a Sexta</p>
                  <p className="text-green-600">09:00 - 18:00</p>
                </div>
                <div className="p-4 bg-yellow-50 rounded-lg">
                  <p className="font-medium text-yellow-800">Sábado</p>
                  <p className="text-yellow-600">10:00 - 14:00</p>
                </div>
                <div className="p-4 bg-red-50 rounded-lg">
                  <p className="font-medium text-red-800">Domingo</p>
                  <p className="text-red-600">Fechado</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="font-medium text-blue-800">WhatsApp</p>
                  <p className="text-blue-600">
                    24/7 (resposta no dia útil seguinte)
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
