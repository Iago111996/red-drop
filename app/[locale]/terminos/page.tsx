"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/i18n/routing";
import { ChevronRight, Clock, Cookie, Mail, Scale, Shield } from "lucide-react";

const lastUpdated = "2024-01-15";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-red-600">
              Inicio
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Términos y Condiciones</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <Scale className="w-8 h-8 text-red-600" />
            Términos y Condiciones de Uso
          </h1>
          <p className="text-gray-500 mt-2 flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Última actualización:{" "}
            {new Date(lastUpdated).toLocaleDateString("es-ES", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-4">
                <h3 className="font-semibold mb-4">Índice</h3>
                <nav className="space-y-2 text-sm">
                  <a
                    href="#introduccion"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    1. Introducción
                  </a>
                  <a
                    href="#definiciones"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    2. Definiciones
                  </a>
                  <a
                    href="#cuenta"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    3. Cuenta de Usuario
                  </a>
                  <a
                    href="#pedidos"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    4. Pedidos y Pagos
                  </a>
                  <a
                    href="#entregas"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    5. Entregas
                  </a>
                  <a
                    href="#devoluciones"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    6. Devoluciones
                  </a>
                  <a
                    href="#suscripciones"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    7. Suscripciones
                  </a>
                  <a
                    href="#propiedad"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    8. Propiedad Intelectual
                  </a>
                  <a
                    href="#responsabilidad"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    9. Responsabilidad
                  </a>
                  <a
                    href="#modificaciones"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    10. Modificaciones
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

          <div className="lg:col-span-3">
            <Card>
              <CardContent className="p-8 prose prose-red max-w-none">
                <section id="introduccion">
                  <h2>1. Introducción</h2>
                  <p>
                    Bienvenido a Gota Vermelha. Estos Términos y Condiciones de
                    Uso (&quot;Términos&quot;) rigen el uso de nuestro sitio web
                    www.gotavermelha.com (&quot;Sitio Web&quot;) y los servicios
                    ofrecidos por Gota Vermelha, S.L.
                  </p>
                  <p>
                    Al acceder o utilizar nuestro Sitio Web, acepta quedar
                    vinculado por estos Términos. Si no está de acuerdo con
                    alguna parte de estos Términos, no debe utilizar nuestro
                    Sitio Web.
                  </p>
                </section>

                <section id="definiciones">
                  <h2>2. Definiciones</h2>
                  <p>A efectos de estos Términos:</p>
                  <ul>
                    <li>
                      <strong>&quot;Usuario&quot;</strong> se refiere a
                      cualquier persona que acceda al Sitio Web.
                    </li>
                    <li>
                      <strong>&quot;Cliente&quot;</strong> se refiere a
                      cualquier persona que realice una compra.
                    </li>
                    <li>
                      <strong>&quot;Productos&quot;</strong> se refiere a todos
                      los artículos disponibles para la venta.
                    </li>
                    <li>
                      <strong>&quot;Suscripción&quot;</strong> se refiere al
                      servicio de entregas recurrentes.
                    </li>
                    <li>
                      <strong>&quot;Cuenta&quot;</strong> se refiere a la cuenta
                      de usuario registrada.
                    </li>
                  </ul>
                </section>

                <section id="cuenta">
                  <h2>3. Cuenta de Usuario</h2>
                  <h3>3.1 Registro</h3>
                  <p>
                    Para realizar compras debe crear una cuenta proporcionando
                    información verdadera y actualizada. Es responsable de
                    mantener la confidencialidad de sus credenciales.
                  </p>
                  <h3>3.2 Elegibilidad</h3>
                  <p>
                    Debe tener al menos 18 años. Las cuentas B2B requieren
                    documentación empresarial válida.
                  </p>
                  <h3>3.3 Seguridad</h3>
                  <p>
                    Debe notificarnos inmediatamente cualquier uso no autorizado
                    de su cuenta.
                  </p>
                </section>

                <section id="pedidos">
                  <h2>4. Pedidos y Pagos</h2>
                  <h3>4.1 Proceso de Compra</h3>
                  <p>
                    Al enviar un pedido, está haciendo una oferta de compra. La
                    aceptación se produce cuando enviamos la confirmación por
                    email.
                  </p>
                  <h3>4.2 Precios</h3>
                  <p>
                    Todos los precios se muestran en Euros (€) e incluyen IVA.
                  </p>
                  <h3>4.3 Métodos de Pago</h3>
                  <p>
                    Aceptamos: Tarjetas de crédito/débito (Visa, Mastercard),
                    PayPal, Apple Pay, Google Pay, Bizum y transferencia
                    bancaria (solo B2B).
                  </p>
                  <h3>4.4 Seguridad</h3>
                  <p>
                    Todos los pagos se procesan de forma segura a través de
                    Stripe.
                  </p>
                </section>

                <section id="entregas">
                  <h2>5. Entregas</h2>
                  <h3>5.1 Zona de Entrega</h3>
                  <p>
                    Realizamos entregas en España, Portugal y otros países de la
                    UE.
                  </p>
                  <h3>5.2 Plazos de Entrega</h3>
                  <ul>
                    <li>A Coruña ciudad: 24 horas</li>
                    <li>Resto de Galicia: 24-48 horas hábiles</li>
                    <li>Resto de España: 48-72 horas hábiles</li>
                    <li>Portugal: 48-72 horas hábiles</li>
                    <li>Resto de la UE: 3-5 días hábiles</li>
                  </ul>
                  <h3>5.3 Costes de Envío</h3>
                  <p>
                    Los costes se calculan en el checkout. Envío gratuito para
                    pedidos superiores a 25€ en A Coruña ciudad.
                  </p>
                </section>

                <section id="devoluciones">
                  <h2>6. Devoluciones y Reembolsos</h2>
                  <h3>6.1 Derecho de Desistimiento</h3>
                  <p>
                    Debido a la naturaleza perecedera de nuestros productos, no
                    es posible ejercer el derecho de desistimiento para
                    productos alimentarios frescos.
                  </p>
                  <h3>6.2 Productos Dañados</h3>
                  <p>
                    Si recibe productos dañados, contacte con nosotros en 24
                    horas con fotografías. Procederemos a la reposición o
                    reembolso.
                  </p>
                  <h3>6.3 Garantía de Calidad</h3>
                  <p>
                    Garantizamos la calidad de nuestros productos. Si no está
                    satisfecho, encontraremos una solución.
                  </p>
                </section>

                <section id="suscripciones">
                  <h2>7. Suscripciones</h2>
                  <h3>7.1 Funcionamiento</h3>
                  <p>
                    Las suscripciones se renuevan automáticamente (semanal,
                    quincenal o mensual).
                  </p>
                  <h3>7.2 Gestión</h3>
                  <p>
                    Puede pausar, modificar o cancelar su suscripción en
                    cualquier momento, con al menos 48 horas de antelación.
                  </p>
                  <h3>7.3 Cancelación</h3>
                  <p>
                    No hay período mínimo de compromiso. Puede cancelar sin
                    penalizaciones.
                  </p>
                </section>

                <section id="propiedad">
                  <h2>8. Propiedad Intelectual</h2>
                  <p>
                    Todo el contenido del Sitio Web es propiedad de Gota
                    Vermelha y está protegido por derechos de autor.
                  </p>
                </section>

                <section id="responsabilidad">
                  <h2>9. Limitación de Responsabilidad</h2>
                  <p>
                    No seremos responsables de daños indirectos derivados del
                    uso del Sitio Web. Nuestra responsabilidad total no excederá
                    el valor pagado por el pedido.
                  </p>
                </section>

                <section id="modificaciones">
                  <h2>10. Modificaciones</h2>
                  <p>
                    Nos reservamos el derecho de modificar estos Términos. Los
                    cambios entrarán en vigor tras su publicación.
                  </p>
                </section>

                <section id="contacto">
                  <h2>11. Contacto</h2>
                  <ul>
                    <li>
                      <strong>Email:</strong> legal@gotavermelha.com
                    </li>
                    <li>
                      <strong>Teléfono:</strong> +34 981 234 567
                    </li>
                    <li>
                      <strong>Dirección:</strong> Calle de las Fresas, 123,
                      15001 A Coruña, Galicia, España
                    </li>
                  </ul>
                </section>

                <section>
                  <h2>Ley Aplicable</h2>
                  <p>
                    Estos Términos se rigen por la ley española. Cualquier
                    litigio será sometido a los tribunales de A Coruña, España.
                  </p>
                </section>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-xl font-bold mb-6">Otras Políticas</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Link href="/privacidad">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 flex items-center gap-4">
                  <Shield className="w-8 h-8 text-red-600" />
                  <div>
                    <h3 className="font-semibold">Política de Privacidad</h3>
                    <p className="text-sm text-gray-500">
                      Cómo tratamos tus datos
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
                    <p className="text-sm text-gray-500">Uso de cookies</p>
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
                    <p className="text-sm text-gray-500">Habla con nosotros</p>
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
