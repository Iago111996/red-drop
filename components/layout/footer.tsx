"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Link } from "@/i18n/routing";
import {
  Clock,
  CreditCard,
  Facebook,
  Instagram,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Send,
  Shield,
  Truck,
  Twitter,
} from "lucide-react";
import { useTranslations } from "next-intl";

const footerLinks = {
  shop: [
    { href: "/shop/produtos", labelKey: "shop" },
    { href: "/shop/assinaturas", labelKey: "subscriptions" },
    { href: "/b2b/dashboard", labelKey: "b2b" },
    { href: "/zonas-entrega", labelKey: "delivery" },
  ],
  company: [
    { href: "/sobre", labelKey: "about" },
    { href: "/blog", labelKey: "blog" },
    { href: "/contacto", labelKey: "contact" },
    { href: "/faq", labelKey: "faq" },
  ],
  legal: [
    { href: "/terminos", labelKey: "terms" },
    { href: "/privacidad", labelKey: "privacy" },
    { href: "/cookies", labelKey: "cookies" },
    { href: "/devoluciones", labelKey: "returns" },
  ],
};

const trustBadges = [
  { icon: CreditCard, label: "Pago Seguro" },
  { icon: Truck, label: "Envío 24h" },
  { icon: Shield, label: "Garantía" },
  { icon: Leaf, label: "Ecológico" },
];

export default function Footer() {
  const t = useTranslations("footer");
  const tCommon = useTranslations("common");
  const tNav = useTranslations("nav");

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Trust Badges */}
      <div className="border-y bg-white">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {trustBadges.map((badge, index) => (
              <div
                key={index}
                className="flex items-center justify-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="p-2 bg-red-50 rounded-full">
                  <badge.icon className="h-5 w-5 text-red-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🍓</span>
              <span className="font-bold text-xl text-gray-900">
                Gota <span className="text-red-600">Vermelha</span>
              </span>
            </Link>
            <p className="text-gray-600 mb-6 leading-relaxed">
              {t("description")}
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href="tel:+34981000000"
                className="flex items-center gap-3 text-gray-600 hover:text-red-600 transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>+34 981 000 000</span>
              </a>
              <a
                href="mailto:info@gotavermelha.es"
                className="flex items-center gap-3 text-gray-600 hover:text-red-600 transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>info@gotavermelha.es</span>
              </a>
              <div className="flex items-center gap-3 text-gray-600">
                <MapPin className="h-4 w-4" />
                <span>A Coruña, Galicia</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Clock className="h-4 w-4" />
                <span>Lun - Vie: 9:00 - 18:00</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">
              <span className="text-sm text-gray-500">{t("social")}:</span>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white rounded-full shadow-sm hover:shadow-md hover:scale-110 transition-all"
              >
                <Instagram className="h-5 w-5 text-pink-600" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white rounded-full shadow-sm hover:shadow-md hover:scale-110 transition-all"
              >
                <Facebook className="h-5 w-5 text-blue-600" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white rounded-full shadow-sm hover:shadow-md hover:scale-110 transition-all"
              >
                <Twitter className="h-5 w-5 text-sky-500" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">
              {t("links.shop")}
            </h3>
            <ul className="space-y-3">
              {footerLinks.shop.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-red-600 transition-colors"
                  >
                    {link.labelKey === "shop"
                      ? tCommon("products")
                      : link.labelKey === "subscriptions"
                        ? tNav("subscriptions")
                        : link.labelKey === "b2b"
                          ? tNav("b2b")
                          : tNav("delivery")}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-4">
              {t("links.about")}
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-red-600 transition-colors"
                  >
                    {link.labelKey === "about"
                      ? tCommon("about")
                      : link.labelKey === "blog"
                        ? tCommon("blog")
                        : link.labelKey === "contact"
                          ? tCommon("contact")
                          : t(`links.${link.labelKey}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-4">
              {t("legal.title")}
            </h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-red-600 transition-colors"
                  >
                    {t(`legal.${link.labelKey}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-12 p-6 bg-gradient-to-r from-red-600 to-red-500 rounded-2xl text-white">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-bold text-lg mb-1">
                {t("newsletter.title")}
              </h3>
              <p className="text-red-100 text-sm">
                {t("newsletter.description")}
              </p>
            </div>
            <form className="flex w-full md:w-auto gap-2">
              <Input
                type="email"
                placeholder={t("newsletter.placeholder")}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:bg-white/20 min-w-[200px]"
              />
              <Button
                type="submit"
                className="bg-white text-red-600 hover:bg-red-50 gap-2"
              >
                <Send className="h-4 w-4" />
                <span className="hidden sm:inline">
                  {t("newsletter.submit")}
                </span>
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <Separator />
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>{t("copyright", { year: currentYear })}</p>
          <div className="flex items-center gap-4">
            <span>Pagos seguros con:</span>
            <div className="flex items-center gap-2">
              <div className="px-2 py-1 bg-white rounded shadow-sm text-xs font-bold text-blue-900">
                VISA
              </div>
              <div className="px-2 py-1 bg-white rounded shadow-sm text-xs font-bold text-red-600">
                MC
              </div>
              <div className="px-2 py-1 bg-white rounded shadow-sm text-xs font-bold text-purple-600">
                Stripe
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
