"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/i18n/routing";
import { ChevronRight, Clock, Cookie, Mail, Scale, Shield } from "lucide-react";
import { useTranslations } from "next-intl";

const lastUpdated = "2024-01-15";

export default function TermsPage() {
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
            <span className="text-gray-900">Termos e Condições</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <Scale className="w-8 h-8 text-red-600" />
            Termos e Condições de Uso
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
                    href="#introducao"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    1. Introdução
                  </a>
                  <a
                    href="#definicoes"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    2. Definições
                  </a>
                  <a
                    href="#conta"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    3. Conta de Utilizador
                  </a>
                  <a
                    href="#pedidos"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    4. Pedidos e Pagamentos
                  </a>
                  <a
                    href="#entregas"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    5. Entregas
                  </a>
                  <a
                    href="#devolucoes"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    6. Devoluções
                  </a>
                  <a
                    href="#subscricoes"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    7. Subscrições
                  </a>
                  <a
                    href="#propriedade"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    8. Propriedade Intelectual
                  </a>
                  <a
                    href="#responsabilidade"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    9. Responsabilidade
                  </a>
                  <a
                    href="#alteracoes"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    10. Alterações
                  </a>
                  <a
                    href="#contacto"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    11. Contacto
                  </a>
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card>
              <CardContent className="p-8 prose prose-red max-w-none">
                <section id="introducao">
                  <h2>1. Introdução</h2>
                  <p>
                    Bem-vindo à Gota Vermelha. Estes Termos e Condições de Uso
                    (&quot;Termos&quot;) regem a utilização do nosso website
                    www.gotavermelha.com (&quot;Website&quot;) e os serviços
                    oferecidos pela Gota Vermelha, Lda. (&quot;nós&quot;,
                    &quot;nosso&quot; ou &quot;Empresa&quot;).
                  </p>
                  <p>
                    Ao aceder ou utilizar o nosso Website, concorda em ficar
                    vinculado a estes Termos. Se não concordar com alguma parte
                    destes Termos, não deve utilizar o nosso Website.
                  </p>
                </section>

                <section id="definicoes">
                  <h2>2. Definições</h2>
                  <p>Para efeitos destes Termos:</p>
                  <ul>
                    <li>
                      <strong>&quot;Utilizador&quot;</strong> refere-se a
                      qualquer pessoa que aceda ao Website.
                    </li>
                    <li>
                      <strong>&quot;Cliente&quot;</strong> refere-se a qualquer
                      pessoa que efetue uma compra através do Website.
                    </li>
                    <li>
                      <strong>&quot;Produtos&quot;</strong> refere-se a todos os
                      artigos disponíveis para venda no Website.
                    </li>
                    <li>
                      <strong>&quot;Subscrição&quot;</strong> refere-se ao
                      serviço de entregas recorrentes.
                    </li>
                    <li>
                      <strong>&quot;Conta&quot;</strong> refere-se à conta de
                      utilizador registada no Website.
                    </li>
                  </ul>
                </section>

                <section id="conta">
                  <h2>3. Conta de Utilizador</h2>
                  <h3>3.1 Registo</h3>
                  <p>
                    Para efetuar compras no nosso Website, deve criar uma conta
                    fornecendo informações verdadeiras, completas e atualizadas.
                    É responsável por manter a confidencialidade das suas
                    credenciais de acesso.
                  </p>
                  <h3>3.2 Elegibilidade</h3>
                  <p>
                    Para criar uma conta, deve ter pelo menos 18 anos de idade
                    ou a maioridade legal na sua jurisdição. Contas B2B requerem
                    documentação empresarial válida.
                  </p>
                  <h3>3.3 Segurança da Conta</h3>
                  <p>
                    Deve notificar-nos imediatamente de qualquer uso não
                    autorizado da sua conta. Não seremos responsáveis por perdas
                    resultantes de uso não autorizado da sua conta.
                  </p>
                </section>

                <section id="pedidos">
                  <h2>4. Pedidos e Pagamentos</h2>
                  <h3>4.1 Processo de Compra</h3>
                  <p>
                    Ao submeter um pedido, está a fazer uma oferta de compra dos
                    Produtos selecionados. A aceitação do pedido ocorre quando
                    enviamos a confirmação por email.
                  </p>
                  <h3>4.2 Preços</h3>
                  <p>
                    Todos os preços são apresentados em Euros (€) e incluem IVA
                    à taxa aplicável. Reservamo-nos o direito de alterar os
                    preços a qualquer momento, exceto para pedidos já
                    confirmados.
                  </p>
                  <h3>4.3 Métodos de Pagamento</h3>
                  <p>Aceitamos os seguintes métodos de pagamento:</p>
                  <ul>
                    <li>
                      Cartões de crédito e débito (Visa, Mastercard, American
                      Express)
                    </li>
                    <li>PayPal</li>
                    <li>Apple Pay e Google Pay</li>
                    <li>Transferência bancária (apenas para pedidos B2B)</li>
                    <li>MB Way</li>
                  </ul>
                  <h3>4.4 Segurança de Pagamentos</h3>
                  <p>
                    Todos os pagamentos são processados de forma segura através
                    do Stripe. Nunca armazenamos os dados completos do seu
                    cartão de crédito.
                  </p>
                </section>

                <section id="entregas">
                  <h2>5. Entregas</h2>
                  <h3>5.1 Zona de Entrega</h3>
                  <p>
                    Efetuamos entregas em Portugal Continental, Espanha e outros
                    países da União Europeia. Os prazos e custos variam conforme
                    o destino.
                  </p>
                  <h3>5.2 Prazos de Entrega</h3>
                  <ul>
                    <li>Galiza: 24-48 horas úteis</li>
                    <li>Resto de Espanha: 48-72 horas úteis</li>
                    <li>Portugal: 48-72 horas úteis</li>
                    <li>Resto da UE: 3-5 dias úteis</li>
                  </ul>
                  <h3>5.3 Custos de Envio</h3>
                  <p>
                    Os custos de envio são calculados no checkout com base no
                    peso e destino. Oferecemos envio gratuito para pedidos
                    superiores a €35 na Galiza.
                  </p>
                </section>

                <section id="devolucoes">
                  <h2>6. Devoluções e Reembolsos</h2>
                  <h3>6.1 Direito de Retratação</h3>
                  <p>
                    Devido à natureza perecível dos nossos produtos, não é
                    possível exercer o direito de retratação para produtos
                    alimentares frescos, conforme o artigo 59.º, alínea d) do
                    Decreto-Lei n.º 24/2014.
                  </p>
                  <h3>6.2 Produtos Danificados</h3>
                  <p>
                    Se receber produtos danificados ou em más condições,
                    contacte-nos no prazo de 24 horas após a receção com
                    fotografias do estado dos produtos. Procederemos à reposição
                    ou reembolso.
                  </p>
                  <h3>6.3 Garantia de Qualidade</h3>
                  <p>
                    Garantimos a qualidade dos nossos produtos. Se não estiver
                    satisfeito com a frescura ou qualidade, contacte-nos e
                    encontraremos uma solução.
                  </p>
                </section>

                <section id="subscricoes">
                  <h2>7. Subscrições</h2>
                  <h3>7.1 Funcionamento</h3>
                  <p>
                    As subscrições são renovadas automaticamente no período
                    escolhido (semanal, quinzenal ou mensal). Será cobrado
                    automaticamente no método de pagamento registado.
                  </p>
                  <h3>7.2 Gestão da Subscrição</h3>
                  <p>
                    Pode pausar, modificar ou cancelar a sua subscrição a
                    qualquer momento através da sua conta, com pelo menos 48
                    horas de antecedência da próxima entrega.
                  </p>
                  <h3>7.3 Cancelamento</h3>
                  <p>
                    Não há período mínimo de compromisso. Pode cancelar a sua
                    subscrição a qualquer momento sem penalizações.
                  </p>
                </section>

                <section id="propriedade">
                  <h2>8. Propriedade Intelectual</h2>
                  <p>
                    Todo o conteúdo do Website, incluindo textos, imagens,
                    logótipos, gráficos e software, é propriedade da Gota
                    Vermelha ou dos seus licenciantes e está protegido por
                    direitos de autor e outras leis de propriedade intelectual.
                  </p>
                  <p>
                    Não está autorizado a copiar, modificar, distribuir ou
                    utilizar qualquer conteúdo do Website sem autorização prévia
                    por escrito.
                  </p>
                </section>

                <section id="responsabilidade">
                  <h2>9. Limitação de Responsabilidade</h2>
                  <p>
                    Na medida permitida por lei, não seremos responsáveis por
                    danos indiretos, incidentais, especiais ou consequenciais
                    resultantes da utilização do Website ou da compra dos nossos
                    produtos.
                  </p>
                  <p>
                    A nossa responsabilidade total não excederá o valor pago
                    pelo pedido em questão.
                  </p>
                </section>

                <section id="alteracoes">
                  <h2>10. Alterações aos Termos</h2>
                  <p>
                    Reservamo-nos o direito de modificar estes Termos a qualquer
                    momento. As alterações entram em vigor após a publicação no
                    Website. A utilização continuada do Website após as
                    alterações constitui aceitação dos novos Termos.
                  </p>
                </section>

                <section id="contacto">
                  <h2>11. Contacto</h2>
                  <p>
                    Para questões sobre estes Termos, contacte-nos através de:
                  </p>
                  <ul>
                    <li>
                      <strong>Email:</strong> legal@gotavermelha.com
                    </li>
                    <li>
                      <strong>Telefone:</strong> +34 981 234 567
                    </li>
                    <li>
                      <strong>Morada:</strong> Rua dos Morangos, 123, 15001 A
                      Coruña, Galiza, Espanha
                    </li>
                  </ul>
                </section>

                <section>
                  <h2>Lei Aplicável</h2>
                  <p>
                    Estes Termos são regidos pela lei espanhola. Qualquer
                    litígio será submetido à jurisdição exclusiva dos tribunais
                    da Corunha, Espanha.
                  </p>
                </section>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Other Legal Pages */}
        <div className="mt-12">
          <h2 className="text-xl font-bold mb-6">Outras Políticas</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Link href="/privacidade">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 flex items-center gap-4">
                  <Shield className="w-8 h-8 text-red-600" />
                  <div>
                    <h3 className="font-semibold">Política de Privacidade</h3>
                    <p className="text-sm text-gray-500">
                      Como tratamos os seus dados
                    </p>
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
