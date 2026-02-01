"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Link } from "@/i18n/routing";
import { motion } from "framer-motion";
import {
  BarChart3,
  Check,
  ChevronRight,
  Clock,
  Cookie,
  Info,
  Mail,
  Scale,
  Settings,
  Shield,
  Target,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

const lastUpdated = "2024-01-15";

type CookieCategory = "necessary" | "functional" | "analytics" | "marketing";

interface CookiePreferences {
  necessary: boolean;
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
}

const cookieCategories = [
  {
    id: "necessary" as CookieCategory,
    name: "Cookies Essenciais",
    description:
      "Necessários para o funcionamento básico do website. Não podem ser desativados.",
    icon: Shield,
    required: true,
    cookies: [
      {
        name: "session_id",
        purpose: "Manter sessão de utilizador",
        duration: "Sessão",
      },
      {
        name: "csrf_token",
        purpose: "Segurança contra CSRF",
        duration: "Sessão",
      },
      {
        name: "cart",
        purpose: "Armazenar carrinho de compras",
        duration: "30 dias",
      },
      { name: "locale", purpose: "Preferência de idioma", duration: "1 ano" },
      {
        name: "cookie_consent",
        purpose: "Guardar preferências de cookies",
        duration: "1 ano",
      },
    ],
  },
  {
    id: "functional" as CookieCategory,
    name: "Cookies Funcionais",
    description:
      "Permitem funcionalidades melhoradas como preferências de visualização.",
    icon: Settings,
    required: false,
    cookies: [
      {
        name: "theme",
        purpose: "Preferência de tema (claro/escuro)",
        duration: "1 ano",
      },
      {
        name: "recent_products",
        purpose: "Produtos visualizados recentemente",
        duration: "30 dias",
      },
      { name: "wishlist", purpose: "Lista de favoritos", duration: "1 ano" },
    ],
  },
  {
    id: "analytics" as CookieCategory,
    name: "Cookies de Análise",
    description:
      "Ajudam-nos a entender como os visitantes interagem com o website.",
    icon: BarChart3,
    required: false,
    cookies: [
      {
        name: "_ga",
        purpose: "Google Analytics - identificador único",
        duration: "2 anos",
      },
      {
        name: "_ga_*",
        purpose: "Google Analytics - estado da sessão",
        duration: "2 anos",
      },
      {
        name: "_gid",
        purpose: "Google Analytics - distinguir utilizadores",
        duration: "24 horas",
      },
      {
        name: "hotjar",
        purpose: "Análise de comportamento",
        duration: "1 ano",
      },
    ],
  },
  {
    id: "marketing" as CookieCategory,
    name: "Cookies de Marketing",
    description:
      "Utilizados para mostrar anúncios relevantes e medir a eficácia de campanhas.",
    icon: Target,
    required: false,
    cookies: [
      { name: "_fbp", purpose: "Facebook Pixel", duration: "3 meses" },
      { name: "fr", purpose: "Facebook - publicidade", duration: "3 meses" },
      {
        name: "_gcl_au",
        purpose: "Google Ads - conversões",
        duration: "3 meses",
      },
    ],
  },
];

export default function CookiesPage() {
  const t = useTranslations("legal");
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    functional: true,
    analytics: false,
    marketing: false,
  });
  const [saved, setSaved] = useState(false);

  const handleToggle = (category: CookieCategory) => {
    if (category === "necessary") return;
    setPreferences((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
    setSaved(false);
  };

  const handleSave = () => {
    // Guardar preferências
    localStorage.setItem("cookie_preferences", JSON.stringify(preferences));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleAcceptAll = () => {
    setPreferences({
      necessary: true,
      functional: true,
      analytics: true,
      marketing: true,
    });
    localStorage.setItem(
      "cookie_preferences",
      JSON.stringify({
        necessary: true,
        functional: true,
        analytics: true,
        marketing: true,
      }),
    );
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleRejectAll = () => {
    setPreferences({
      necessary: true,
      functional: false,
      analytics: false,
      marketing: false,
    });
    localStorage.setItem(
      "cookie_preferences",
      JSON.stringify({
        necessary: true,
        functional: false,
        analytics: false,
        marketing: false,
      }),
    );
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-red-600">
              Início
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Política de Cookies</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <Cookie className="w-8 h-8 text-red-600" />
            Política de Cookies
          </h1>
          <p className="text-gray-500 mt-2 flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Última atualização:{" "}
            {new Date(lastUpdated).toLocaleDateString("pt-PT", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Introduction */}
            <Card>
              <CardContent className="p-6 prose prose-red max-w-none">
                <h2>O que são cookies?</h2>
                <p>
                  Cookies são pequenos ficheiros de texto armazenados no seu
                  dispositivo quando visita um website. São amplamente
                  utilizados para fazer os websites funcionarem, melhorar a
                  experiência de utilização e fornecer informações aos
                  proprietários do site.
                </p>

                <h2>Como utilizamos cookies</h2>
                <p>
                  Na Gota Vermelha utilizamos cookies para várias finalidades,
                  incluindo:
                </p>
                <ul>
                  <li>Manter a sua sessão quando está autenticado</li>
                  <li>Lembrar o conteúdo do seu carrinho de compras</li>
                  <li>Guardar as suas preferências de idioma e visualização</li>
                  <li>Analisar como os visitantes utilizam o nosso website</li>
                  <li>Mostrar publicidade relevante</li>
                </ul>
              </CardContent>
            </Card>

            {/* Cookie Categories */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold">
                Gerir preferências de cookies
              </h2>
              <p className="text-gray-600">
                Pode personalizar as suas preferências de cookies abaixo. Note
                que desativar alguns cookies pode afetar a sua experiência no
                website.
              </p>

              {cookieCategories.map((category) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <category.icon className="w-5 h-5 text-red-600" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold">{category.name}</h3>
                              {category.required && (
                                <Badge variant="secondary" className="text-xs">
                                  Obrigatório
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-600 mb-4">
                              {category.description}
                            </p>

                            {/* Cookie List */}
                            <div className="bg-gray-50 rounded-lg p-4">
                              <p className="text-xs font-medium text-gray-500 mb-2">
                                Cookies nesta categoria:
                              </p>
                              <div className="space-y-2">
                                {category.cookies.map((cookie) => (
                                  <div
                                    key={cookie.name}
                                    className="flex items-start justify-between text-sm"
                                  >
                                    <div>
                                      <code className="bg-gray-200 px-1 rounded text-xs">
                                        {cookie.name}
                                      </code>
                                      <span className="text-gray-600 ml-2">
                                        {cookie.purpose}
                                      </span>
                                    </div>
                                    <span className="text-gray-400 text-xs whitespace-nowrap ml-2">
                                      {cookie.duration}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                        <Switch
                          checked={preferences[category.id]}
                          onCheckedChange={() => handleToggle(category.id)}
                          disabled={category.required}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Additional Info */}
            <Card>
              <CardContent className="p-6 prose prose-red max-w-none">
                <h2>Como gerir cookies no seu navegador</h2>
                <p>
                  A maioria dos navegadores permite controlar cookies através
                  das definições. Pode bloquear ou eliminar cookies, mas isso
                  pode afetar o funcionamento de alguns websites.
                </p>
                <ul>
                  <li>
                    <a
                      href="https://support.google.com/chrome/answer/95647"
                      target="_blank"
                      rel="noopener"
                    >
                      Chrome
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://support.mozilla.org/pt-PT/kb/cookies-informacao-websites-guardam-computador"
                      target="_blank"
                      rel="noopener"
                    >
                      Firefox
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://support.apple.com/pt-pt/guide/safari/sfri11471/mac"
                      target="_blank"
                      rel="noopener"
                    >
                      Safari
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://support.microsoft.com/pt-pt/microsoft-edge/eliminar-cookies-no-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
                      target="_blank"
                      rel="noopener"
                    >
                      Edge
                    </a>
                  </li>
                </ul>

                <h2>Cookies de terceiros</h2>
                <p>
                  Alguns cookies são colocados por serviços de terceiros que
                  aparecem nas nossas páginas. Não controlamos a colocação
                  destes cookies. Para mais informações, consulte as políticas
                  de privacidade dos respetivos serviços:
                </p>
                <ul>
                  <li>
                    <a
                      href="https://policies.google.com/privacy"
                      target="_blank"
                      rel="noopener"
                    >
                      Google Analytics
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.facebook.com/privacy/explanation"
                      target="_blank"
                      rel="noopener"
                    >
                      Facebook
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.hotjar.com/legal/policies/privacy/"
                      target="_blank"
                      rel="noopener"
                    >
                      Hotjar
                    </a>
                  </li>
                </ul>

                <h2>Contacto</h2>
                <p>
                  Para questões sobre a nossa utilização de cookies,
                  contacte-nos:
                </p>
                <ul>
                  <li>
                    <strong>Email:</strong> privacidade@gotavermelha.com
                  </li>
                  <li>
                    <strong>Telefone:</strong> +34 981 234 567
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              {/* Save Preferences Card */}
              <Card className="border-red-200 bg-red-50">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">As suas preferências</h3>

                  <div className="space-y-2 mb-6">
                    {cookieCategories.map((category) => (
                      <div
                        key={category.id}
                        className="flex items-center justify-between text-sm"
                      >
                        <span>{category.name}</span>
                        <Badge
                          variant={
                            preferences[category.id] ? "default" : "outline"
                          }
                          className={
                            preferences[category.id] ? "bg-green-600" : ""
                          }
                        >
                          {preferences[category.id] ? "Ativo" : "Inativo"}
                        </Badge>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <Button
                      className="w-full bg-red-600 hover:bg-red-700"
                      onClick={handleSave}
                    >
                      {saved ? (
                        <>
                          <Check className="w-4 h-4 mr-2" />
                          Guardado!
                        </>
                      ) : (
                        "Guardar preferências"
                      )}
                    </Button>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" onClick={handleAcceptAll}>
                        Aceitar todos
                      </Button>
                      <Button variant="outline" onClick={handleRejectAll}>
                        Rejeitar opcionais
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Info Box */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-600">
                      As suas preferências são guardadas localmente no seu
                      dispositivo e aplicadas automaticamente nas suas próximas
                      visitas.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Other Legal Pages */}
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-4">Outras Políticas</h3>
                  <div className="space-y-2">
                    <Link
                      href="/termos"
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-red-600"
                    >
                      <Scale className="w-4 h-4" />
                      Termos e Condições
                    </Link>
                    <Link
                      href="/privacidade"
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-red-600"
                    >
                      <Shield className="w-4 h-4" />
                      Política de Privacidade
                    </Link>
                    <Link
                      href="/contacto"
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-red-600"
                    >
                      <Mail className="w-4 h-4" />
                      Contacto
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
