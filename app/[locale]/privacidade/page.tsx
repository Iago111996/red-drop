"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/i18n/routing";
import { ChevronRight, Clock, Cookie, Mail, Scale, Shield } from "lucide-react";
import { useTranslations } from "next-intl";

const lastUpdated = "2024-01-15";

export default function PrivacyPage() {
  const t = useTranslations("legal");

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
            <span className="text-gray-900">Política de Privacidade</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <Shield className="w-8 h-8 text-red-600" />
            Política de Privacidade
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
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-4">
                <h3 className="font-semibold mb-4">Índice</h3>
                <nav className="space-y-2 text-sm">
                  <a
                    href="#responsavel"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    1. Responsável
                  </a>
                  <a
                    href="#dados-recolhidos"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    2. Dados Recolhidos
                  </a>
                  <a
                    href="#finalidades"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    3. Finalidades
                  </a>
                  <a
                    href="#base-legal"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    4. Base Legal
                  </a>
                  <a
                    href="#conservacao"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    5. Conservação
                  </a>
                  <a
                    href="#partilha"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    6. Partilha de Dados
                  </a>
                  <a
                    href="#direitos"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    7. Os Seus Direitos
                  </a>
                  <a
                    href="#seguranca"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    8. Segurança
                  </a>
                  <a
                    href="#cookies"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    9. Cookies
                  </a>
                  <a
                    href="#menores"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    10. Menores
                  </a>
                  <a
                    href="#alteracoes"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    11. Alterações
                  </a>
                  <a
                    href="#contacto"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    12. Contacto
                  </a>
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card>
              <CardContent className="p-8 prose prose-red max-w-none">
                <p className="lead">
                  Na Gota Vermelha, respeitamos a sua privacidade e estamos
                  comprometidos em proteger os seus dados pessoais. Esta
                  Política de Privacidade explica como recolhemos, utilizamos e
                  protegemos as suas informações em conformidade com o
                  Regulamento Geral sobre a Proteção de Dados (RGPD).
                </p>

                <section id="responsavel">
                  <h2>1. Responsável pelo Tratamento</h2>
                  <p>
                    O responsável pelo tratamento dos seus dados pessoais é:
                  </p>
                  <ul>
                    <li>
                      <strong>Entidade:</strong> Gota Vermelha, Lda.
                    </li>
                    <li>
                      <strong>NIF:</strong> ESB12345678
                    </li>
                    <li>
                      <strong>Morada:</strong> Rua dos Morangos, 123, 15001 A
                      Coruña, Galiza, Espanha
                    </li>
                    <li>
                      <strong>Email:</strong> privacidade@gotavermelha.com
                    </li>
                    <li>
                      <strong>DPO:</strong> dpo@gotavermelha.com
                    </li>
                  </ul>
                </section>

                <section id="dados-recolhidos">
                  <h2>2. Dados Pessoais que Recolhemos</h2>
                  <h3>2.1 Dados que nos fornece diretamente</h3>
                  <ul>
                    <li>
                      <strong>Dados de identificação:</strong> Nome, apelido,
                      data de nascimento
                    </li>
                    <li>
                      <strong>Dados de contacto:</strong> Email, telefone,
                      morada
                    </li>
                    <li>
                      <strong>Dados de pagamento:</strong> Processados pelo
                      Stripe (não armazenamos dados de cartão)
                    </li>
                    <li>
                      <strong>Dados de conta:</strong> Password (encriptada),
                      preferências
                    </li>
                    <li>
                      <strong>Dados B2B:</strong> Nome da empresa, NIF, morada
                      fiscal
                    </li>
                  </ul>

                  <h3>2.2 Dados recolhidos automaticamente</h3>
                  <ul>
                    <li>
                      <strong>Dados de navegação:</strong> Endereço IP, tipo de
                      browser, sistema operativo
                    </li>
                    <li>
                      <strong>Dados de utilização:</strong> Páginas visitadas,
                      produtos visualizados, tempo de sessão
                    </li>
                    <li>
                      <strong>Dados de dispositivo:</strong> Identificadores de
                      dispositivo, preferências de idioma
                    </li>
                  </ul>
                </section>

                <section id="finalidades">
                  <h2>3. Finalidades do Tratamento</h2>
                  <p>Utilizamos os seus dados pessoais para:</p>
                  <ul>
                    <li>
                      <strong>Gestão de pedidos:</strong> Processar compras,
                      entregas e pagamentos
                    </li>
                    <li>
                      <strong>Gestão de conta:</strong> Criar e manter a sua
                      conta de utilizador
                    </li>
                    <li>
                      <strong>Comunicação:</strong> Enviar confirmações,
                      atualizações de pedidos e suporte
                    </li>
                    <li>
                      <strong>Marketing:</strong> Enviar newsletters e promoções
                      (com consentimento)
                    </li>
                    <li>
                      <strong>Melhoria de serviços:</strong> Analisar padrões de
                      utilização e otimizar o Website
                    </li>
                    <li>
                      <strong>Obrigações legais:</strong> Cumprir requisitos
                      fiscais e regulamentares
                    </li>
                    <li>
                      <strong>Programa de fidelidade:</strong> Gerir pontos e
                      benefícios
                    </li>
                  </ul>
                </section>

                <section id="base-legal">
                  <h2>4. Base Legal do Tratamento</h2>
                  <p>Tratamos os seus dados com base em:</p>
                  <ul>
                    <li>
                      <strong>Execução de contrato:</strong> Para processar
                      pedidos e entregas
                    </li>
                    <li>
                      <strong>Consentimento:</strong> Para marketing e cookies
                      não essenciais
                    </li>
                    <li>
                      <strong>Interesses legítimos:</strong> Para melhorar
                      serviços e prevenir fraudes
                    </li>
                    <li>
                      <strong>Obrigação legal:</strong> Para cumprimento fiscal
                      e regulamentar
                    </li>
                  </ul>
                </section>

                <section id="conservacao">
                  <h2>5. Período de Conservação</h2>
                  <p>Conservamos os seus dados durante:</p>
                  <ul>
                    <li>
                      <strong>Dados de conta:</strong> Enquanto a conta estiver
                      ativa + 2 anos
                    </li>
                    <li>
                      <strong>Dados de pedidos:</strong> 6 anos (obrigações
                      fiscais)
                    </li>
                    <li>
                      <strong>Dados de marketing:</strong> Até retirada do
                      consentimento
                    </li>
                    <li>
                      <strong>Dados de navegação:</strong> 12 meses
                    </li>
                    <li>
                      <strong>Dados de cookies:</strong> Conforme política de
                      cookies
                    </li>
                  </ul>
                </section>

                <section id="partilha">
                  <h2>6. Partilha de Dados</h2>
                  <p>Podemos partilhar os seus dados com:</p>
                  <ul>
                    <li>
                      <strong>Processadores de pagamento:</strong> Stripe
                      (certificado PCI DSS)
                    </li>
                    <li>
                      <strong>Transportadoras:</strong> Para entrega de pedidos
                    </li>
                    <li>
                      <strong>Serviços de email:</strong> Para comunicações
                      transacionais
                    </li>
                    <li>
                      <strong>Ferramentas de análise:</strong> Google Analytics,
                      etc.
                    </li>
                    <li>
                      <strong>Autoridades:</strong> Quando legalmente
                      obrigatório
                    </li>
                  </ul>
                  <p>
                    <strong>
                      Não vendemos nem alugamos os seus dados pessoais a
                      terceiros.
                    </strong>
                  </p>
                </section>

                <section id="direitos">
                  <h2>7. Os Seus Direitos RGPD</h2>
                  <p>Tem direito a:</p>
                  <ul>
                    <li>
                      <strong>Acesso:</strong> Obter confirmação e cópia dos
                      seus dados
                    </li>
                    <li>
                      <strong>Retificação:</strong> Corrigir dados inexatos ou
                      incompletos
                    </li>
                    <li>
                      <strong>Apagamento:</strong> Solicitar a eliminação dos
                      seus dados (&quot;direito ao esquecimento&quot;)
                    </li>
                    <li>
                      <strong>Limitação:</strong> Restringir o tratamento em
                      certas circunstâncias
                    </li>
                    <li>
                      <strong>Portabilidade:</strong> Receber os seus dados em
                      formato estruturado
                    </li>
                    <li>
                      <strong>Oposição:</strong> Opor-se ao tratamento para
                      marketing direto
                    </li>
                    <li>
                      <strong>Retirar consentimento:</strong> A qualquer
                      momento, sem afetar a licitude anterior
                    </li>
                  </ul>
                  <p>
                    Para exercer os seus direitos, contacte-nos em{" "}
                    <a href="mailto:privacidade@gotavermelha.com">
                      privacidade@gotavermelha.com
                    </a>
                    ou através da sua conta de utilizador.
                  </p>
                  <p>
                    Tem também o direito de apresentar reclamação à autoridade
                    de controlo:
                  </p>
                  <ul>
                    <li>
                      <strong>Espanha:</strong> Agencia Española de Protección
                      de Datos (AEPD)
                    </li>
                    <li>
                      <strong>Portugal:</strong> Comissão Nacional de Proteção
                      de Dados (CNPD)
                    </li>
                  </ul>
                </section>

                <section id="seguranca">
                  <h2>8. Medidas de Segurança</h2>
                  <p>
                    Implementamos medidas técnicas e organizativas para proteger
                    os seus dados:
                  </p>
                  <ul>
                    <li>Encriptação SSL/TLS em todas as comunicações</li>
                    <li>Encriptação de passwords com algoritmos seguros</li>
                    <li>Acesso restrito a dados pessoais</li>
                    <li>Monitorização e deteção de intrusões</li>
                    <li>Backups regulares e seguros</li>
                    <li>Formação de colaboradores em proteção de dados</li>
                    <li>Processamento de pagamentos certificado PCI DSS</li>
                  </ul>
                </section>

                <section id="cookies">
                  <h2>9. Cookies</h2>
                  <p>
                    Utilizamos cookies e tecnologias semelhantes. Para
                    informações detalhadas, consulte a nossa{" "}
                    <Link
                      href="/cookies"
                      className="text-red-600 hover:text-red-700"
                    >
                      Política de Cookies
                    </Link>
                    .
                  </p>
                </section>

                <section id="menores">
                  <h2>10. Menores</h2>
                  <p>
                    O nosso Website não se destina a menores de 16 anos. Não
                    recolhemos intencionalmente dados de menores. Se tivermos
                    conhecimento de que recolhemos dados de um menor sem
                    consentimento parental, eliminaremos esses dados.
                  </p>
                </section>

                <section id="alteracoes">
                  <h2>11. Alterações à Política</h2>
                  <p>
                    Podemos atualizar esta Política periodicamente. Alterações
                    significativas serão comunicadas por email ou notificação no
                    Website. Recomendamos que reveja esta página regularmente.
                  </p>
                </section>

                <section id="contacto">
                  <h2>12. Contacto</h2>
                  <p>Para questões sobre privacidade e proteção de dados:</p>
                  <ul>
                    <li>
                      <strong>Email:</strong> privacidade@gotavermelha.com
                    </li>
                    <li>
                      <strong>DPO:</strong> dpo@gotavermelha.com
                    </li>
                    <li>
                      <strong>Correio:</strong> Gota Vermelha - Proteção de
                      Dados, Rua dos Morangos, 123, 15001 A Coruña
                    </li>
                  </ul>
                </section>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Other Legal Pages */}
        <div className="mt-12">
          <h2 className="text-xl font-bold mb-6">Outras Políticas</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Link href="/termos">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 flex items-center gap-4">
                  <Scale className="w-8 h-8 text-red-600" />
                  <div>
                    <h3 className="font-semibold">Termos e Condições</h3>
                    <p className="text-sm text-gray-500">Condições de uso</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
            <Link href="/cookies">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 flex items-center gap-4">
                  <Cookie className="w-8 h-8 text-red-600" />
                  <div>
                    <h3 className="font-semibold">Política de Cookies</h3>
                    <p className="text-sm text-gray-500">
                      Utilização de cookies
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
            <Link href="/contacto">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 flex items-center gap-4">
                  <Mail className="w-8 h-8 text-red-600" />
                  <div>
                    <h3 className="font-semibold">Contacto</h3>
                    <p className="text-sm text-gray-500">Fale connosco</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
