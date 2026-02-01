"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/i18n/routing";
import { ChevronRight, Clock, Cookie, Mail, Scale, Shield } from "lucide-react";

const lastUpdated = "2024-01-15";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-red-600">
              Inicio
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">Política de Privacidad</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <Shield className="w-8 h-8 text-red-600" />
            Política de Privacidad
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
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-4">
                <h3 className="font-semibold mb-4">Índice</h3>
                <nav className="space-y-2 text-sm">
                  <a
                    href="#responsable"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    1. Responsable
                  </a>
                  <a
                    href="#datos-recogidos"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    2. Datos Recogidos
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
                    href="#conservacion"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    5. Conservación
                  </a>
                  <a
                    href="#comparticion"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    6. Compartición de Datos
                  </a>
                  <a
                    href="#derechos"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    7. Tus Derechos
                  </a>
                  <a
                    href="#seguridad"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    8. Seguridad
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
                    href="#modificaciones"
                    className="block text-gray-600 hover:text-red-600"
                  >
                    11. Modificaciones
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
                  En Gota Vermelha, respetamos tu privacidad y estamos
                  comprometidos con la protección de tus datos personales. Esta
                  Política de Privacidad explica cómo recogemos, utilizamos y
                  protegemos tu información de conformidad con el Reglamento
                  General de Protección de Datos (RGPD).
                </p>

                <section id="responsable">
                  <h2>1. Responsable del Tratamiento</h2>
                  <p>
                    El responsable del tratamiento de tus datos personales es:
                  </p>
                  <ul>
                    <li>
                      <strong>Entidad:</strong> Gota Vermelha, S.L.
                    </li>
                    <li>
                      <strong>CIF:</strong> B12345678
                    </li>
                    <li>
                      <strong>Dirección:</strong> Calle de las Fresas, 123,
                      15001 A Coruña, Galicia, España
                    </li>
                    <li>
                      <strong>Email:</strong> privacidad@gotavermelha.com
                    </li>
                    <li>
                      <strong>DPO:</strong> dpo@gotavermelha.com
                    </li>
                  </ul>
                </section>

                <section id="datos-recogidos">
                  <h2>2. Datos Personales que Recogemos</h2>
                  <h3>2.1 Datos que nos proporcionas directamente</h3>
                  <ul>
                    <li>
                      <strong>Datos de identificación:</strong> Nombre,
                      apellidos, fecha de nacimiento
                    </li>
                    <li>
                      <strong>Datos de contacto:</strong> Email, teléfono,
                      dirección
                    </li>
                    <li>
                      <strong>Datos de pago:</strong> Procesados por Stripe (no
                      almacenamos datos de tarjeta)
                    </li>
                    <li>
                      <strong>Datos de cuenta:</strong> Contraseña (encriptada),
                      preferencias
                    </li>
                    <li>
                      <strong>Datos B2B:</strong> Nombre de empresa, CIF,
                      dirección fiscal
                    </li>
                  </ul>

                  <h3>2.2 Datos recogidos automáticamente</h3>
                  <ul>
                    <li>
                      <strong>Datos de navegación:</strong> Dirección IP, tipo
                      de navegador, sistema operativo
                    </li>
                    <li>
                      <strong>Datos de uso:</strong> Páginas visitadas,
                      productos visualizados, tiempo de sesión
                    </li>
                    <li>
                      <strong>Datos de dispositivo:</strong> Identificadores de
                      dispositivo, preferencias de idioma
                    </li>
                  </ul>
                </section>

                <section id="finalidades">
                  <h2>3. Finalidades del Tratamiento</h2>
                  <p>Utilizamos tus datos personales para:</p>
                  <ul>
                    <li>
                      <strong>Gestión de pedidos:</strong> Procesar compras,
                      entregas y pagos
                    </li>
                    <li>
                      <strong>Gestión de cuenta:</strong> Crear y mantener tu
                      cuenta de usuario
                    </li>
                    <li>
                      <strong>Comunicación:</strong> Enviar confirmaciones,
                      actualizaciones de pedidos y soporte
                    </li>
                    <li>
                      <strong>Marketing:</strong> Enviar newsletters y
                      promociones (con consentimiento)
                    </li>
                    <li>
                      <strong>Mejora de servicios:</strong> Analizar patrones de
                      uso y optimizar el Sitio Web
                    </li>
                    <li>
                      <strong>Obligaciones legales:</strong> Cumplir requisitos
                      fiscales y regulatorios
                    </li>
                    <li>
                      <strong>Programa de fidelidad:</strong> Gestionar puntos y
                      beneficios
                    </li>
                  </ul>
                </section>

                <section id="base-legal">
                  <h2>4. Base Legal del Tratamiento</h2>
                  <p>Tratamos tus datos basándonos en:</p>
                  <ul>
                    <li>
                      <strong>Ejecución de contrato:</strong> Para procesar
                      pedidos y entregas
                    </li>
                    <li>
                      <strong>Consentimiento:</strong> Para marketing y cookies
                      no esenciales
                    </li>
                    <li>
                      <strong>Intereses legítimos:</strong> Para mejorar
                      servicios y prevenir fraudes
                    </li>
                    <li>
                      <strong>Obligación legal:</strong> Para cumplimiento
                      fiscal y regulatorio
                    </li>
                  </ul>
                </section>

                <section id="conservacion">
                  <h2>5. Período de Conservación</h2>
                  <p>Conservamos tus datos durante:</p>
                  <ul>
                    <li>
                      <strong>Datos de cuenta:</strong> Mientras la cuenta esté
                      activa + 2 años
                    </li>
                    <li>
                      <strong>Datos de pedidos:</strong> 6 años (obligaciones
                      fiscales)
                    </li>
                    <li>
                      <strong>Datos de marketing:</strong> Hasta retirada del
                      consentimiento
                    </li>
                    <li>
                      <strong>Datos de navegación:</strong> 12 meses
                    </li>
                    <li>
                      <strong>Datos de cookies:</strong> Según política de
                      cookies
                    </li>
                  </ul>
                </section>

                <section id="comparticion">
                  <h2>6. Compartición de Datos</h2>
                  <p>Podemos compartir tus datos con:</p>
                  <ul>
                    <li>
                      <strong>Procesadores de pago:</strong> Stripe (certificado
                      PCI DSS)
                    </li>
                    <li>
                      <strong>Transportistas:</strong> Para entrega de pedidos
                    </li>
                    <li>
                      <strong>Servicios de email:</strong> Para comunicaciones
                      transaccionales
                    </li>
                    <li>
                      <strong>Herramientas de análisis:</strong> Google
                      Analytics, etc.
                    </li>
                    <li>
                      <strong>Autoridades:</strong> Cuando sea legalmente
                      obligatorio
                    </li>
                  </ul>
                  <p>
                    <strong>
                      No vendemos ni alquilamos tus datos personales a terceros.
                    </strong>
                  </p>
                </section>

                <section id="derechos">
                  <h2>7. Tus Derechos RGPD</h2>
                  <p>Tienes derecho a:</p>
                  <ul>
                    <li>
                      <strong>Acceso:</strong> Obtener confirmación y copia de
                      tus datos
                    </li>
                    <li>
                      <strong>Rectificación:</strong> Corregir datos inexactos o
                      incompletos
                    </li>
                    <li>
                      <strong>Supresión:</strong> Solicitar la eliminación de
                      tus datos (&quot;derecho al olvido&quot;)
                    </li>
                    <li>
                      <strong>Limitación:</strong> Restringir el tratamiento en
                      ciertas circunstancias
                    </li>
                    <li>
                      <strong>Portabilidad:</strong> Recibir tus datos en
                      formato estructurado
                    </li>
                    <li>
                      <strong>Oposición:</strong> Oponerte al tratamiento para
                      marketing directo
                    </li>
                    <li>
                      <strong>Retirar consentimiento:</strong> En cualquier
                      momento, sin afectar la licitud anterior
                    </li>
                  </ul>
                  <p>
                    Para ejercer tus derechos, contáctanos en{" "}
                    <a href="mailto:privacidad@gotavermelha.com">
                      privacidad@gotavermelha.com
                    </a>
                    o a través de tu cuenta de usuario.
                  </p>
                  <p>
                    También tienes derecho a presentar una reclamación ante la
                    autoridad de control:
                  </p>
                  <ul>
                    <li>
                      <strong>España:</strong> Agencia Española de Protección de
                      Datos (AEPD)
                    </li>
                  </ul>
                </section>

                <section id="seguridad">
                  <h2>8. Medidas de Seguridad</h2>
                  <p>
                    Implementamos medidas técnicas y organizativas para proteger
                    tus datos:
                  </p>
                  <ul>
                    <li>Encriptación SSL/TLS en todas las comunicaciones</li>
                    <li>Encriptación de contraseñas con algoritmos seguros</li>
                    <li>Acceso restringido a datos personales</li>
                    <li>Monitorización y detección de intrusiones</li>
                    <li>Copias de seguridad regulares y seguras</li>
                    <li>Formación de empleados en protección de datos</li>
                    <li>Procesamiento de pagos certificado PCI DSS</li>
                  </ul>
                </section>

                <section id="cookies">
                  <h2>9. Cookies</h2>
                  <p>
                    Utilizamos cookies y tecnologías similares. Para información
                    detallada, consulta nuestra{" "}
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
                    Nuestro Sitio Web no está dirigido a menores de 16 años. No
                    recogemos intencionadamente datos de menores. Si tenemos
                    conocimiento de que hemos recogido datos de un menor sin
                    consentimiento parental, eliminaremos dichos datos.
                  </p>
                </section>

                <section id="modificaciones">
                  <h2>11. Modificaciones de la Política</h2>
                  <p>
                    Podemos actualizar esta Política periódicamente. Los cambios
                    significativos se comunicarán por email o mediante aviso en
                    el Sitio Web. Recomendamos revisar esta página regularmente.
                  </p>
                </section>

                <section id="contacto">
                  <h2>12. Contacto</h2>
                  <p>Para preguntas sobre privacidad y protección de datos:</p>
                  <ul>
                    <li>
                      <strong>Email:</strong> privacidad@gotavermelha.com
                    </li>
                    <li>
                      <strong>DPO:</strong> dpo@gotavermelha.com
                    </li>
                    <li>
                      <strong>Correo:</strong> Gota Vermelha - Protección de
                      Datos, Calle de las Fresas, 123, 15001 A Coruña
                    </li>
                  </ul>
                </section>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Other Legal Pages */}
        <div className="mt-12">
          <h2 className="text-xl font-bold mb-6">Otras Políticas</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Link href="/terminos">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 flex items-center gap-4">
                  <Scale className="w-8 h-8 text-red-600" />
                  <div>
                    <h3 className="font-semibold">Términos y Condiciones</h3>
                    <p className="text-sm text-gray-500">Condiciones de uso</p>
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
