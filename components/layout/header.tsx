"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link, usePathname } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { useAuthStore, useCartStore } from "@/store";
import {
  Building2,
  ChevronDown,
  CreditCard,
  FileText,
  Globe,
  Heart,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  Package,
  Search,
  Settings,
  ShoppingCart,
  Star,
  User,
  Users,
  X,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/shop/produtos", labelKey: "products" },
  { href: "/shop/assinaturas", labelKey: "subscriptions" },
  { href: "/blog", labelKey: "blog" },
  { href: "/sobre", labelKey: "about" },
  { href: "/contacto", labelKey: "contact" },
];

export default function Header() {
  const t = useTranslations("common");
  const tNav = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const cartItemCount = useCartStore((state) => state.getItemCount());
  const { user, isAuthenticated, logout, isB2B, isAdmin } = useAuthStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const switchLocale = (newLocale: string) => {
    router.push(`/${newLocale}${pathname}`);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(
        `/${locale}/shop/produtos?search=${encodeURIComponent(searchQuery)}`,
      );
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  // Check user types
  const userIsB2B = isB2B();
  const userIsAdmin = isAdmin();

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b"
          : "bg-white",
      )}
    >
      {/* Top bar with language selector */}
      <div className="hidden lg:block bg-gradient-to-r from-red-600 to-red-500 text-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-8 text-xs">
            <p className="flex items-center gap-2">
              🍓 <span>Entrega gratis en A Coruña a partir de 15€</span>
            </p>
            <div className="flex items-center gap-4">
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 hover:opacity-80 transition-opacity">
                  <Globe className="h-3 w-3" />
                  <span className="uppercase">{locale}</span>
                  <ChevronDown className="h-3 w-3" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => switchLocale("es")}>
                    🇪🇸 Español
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => switchLocale("gl")}>
                    🏴 Galego
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => switchLocale("en")}>
                    🇬🇧 English
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <span className="text-3xl lg:text-4xl group-hover:scale-110 transition-transform duration-300 inline-block">
                🍓
              </span>
              <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl lg:text-2xl text-gray-900 tracking-tight">
                Gota <span className="text-red-600">Vermelha</span>
              </span>
              <span className="hidden lg:block text-[10px] text-gray-500 -mt-1">
                Morangos Frescos da Galicia
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-2 text-sm font-medium rounded-full transition-all duration-200",
                    isActive
                      ? "bg-red-50 text-red-600"
                      : "text-gray-700 hover:bg-gray-50 hover:text-red-600",
                  )}
                >
                  {link.labelKey === "products"
                    ? t("products")
                    : link.labelKey === "subscriptions"
                      ? tNav("subscriptions")
                      : link.labelKey === "blog"
                        ? t("blog")
                        : link.labelKey === "about"
                          ? t("about")
                          : t("contact")}
                </Link>
              );
            })}

            {/* B2B Link - Show for non-authenticated users OR B2B users (not admins who see admin panel) */}
            {(!isAuthenticated || userIsB2B) && !userIsAdmin && (
              <Link
                href={userIsB2B ? "/b2b/dashboard" : "/b2b"}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-full transition-all duration-200",
                  pathname.startsWith("/b2b")
                    ? "bg-green-50 text-green-600"
                    : "text-gray-700 hover:bg-green-50 hover:text-green-600",
                )}
              >
                <span className="flex items-center gap-1">
                  <Building2 className="w-4 h-4" />
                  {userIsB2B ? tNav("b2bDashboard") : tNav("b2b")}
                </span>
              </Link>
            )}

            {/* Admin Link - Only for authenticated admins */}
            {isAuthenticated && userIsAdmin && (
              <Link
                href="/admin"
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-full transition-all duration-200",
                  pathname.startsWith("/admin")
                    ? "bg-purple-50 text-purple-600"
                    : "text-gray-700 hover:bg-purple-50 hover:text-purple-600",
                )}
              >
                <span className="flex items-center gap-1">
                  <Settings className="w-4 h-4" />
                  Admin
                </span>
              </Link>
            )}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Search - Desktop */}
            <Button
              variant="ghost"
              size="icon"
              className="hidden lg:flex rounded-full hover:bg-red-50 hover:text-red-600"
              onClick={() => setSearchOpen(true)}
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* Favorites - Desktop */}
            <Link href="/conta/favoritos" className="hidden lg:block">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full hover:bg-red-50 hover:text-red-600"
              >
                <Heart className="h-5 w-5" />
              </Button>
            </Link>

            {/* Cart */}
            <Link href="/shop/carrinho">
              <Button
                variant="ghost"
                size="icon"
                className="relative rounded-full hover:bg-red-50 hover:text-red-600"
              >
                <ShoppingCart className="h-5 w-5" />
                {cartItemCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-600 text-[10px] font-bold animate-in zoom-in duration-200">
                    {cartItemCount > 99 ? "99+" : cartItemCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* User Menu - Desktop */}
            <div className="hidden lg:block">
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="rounded-full gap-2 hover:bg-red-50 hover:text-red-600"
                    >
                      <div
                        className={cn(
                          "w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold",
                          userIsAdmin
                            ? "bg-purple-600"
                            : userIsB2B
                              ? "bg-green-600"
                              : "bg-red-600",
                        )}
                      >
                        {user?.fullName?.charAt(0) || "U"}
                      </div>
                      <span className="max-w-[100px] truncate text-sm">
                        {user?.fullName?.split(" ")[0]}
                      </span>
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    {/* User Info Header */}
                    <div className="px-3 py-2 border-b">
                      <p className="font-medium text-sm">{user?.fullName}</p>
                      <p className="text-xs text-gray-500">{user?.email}</p>
                      <Badge
                        className={cn(
                          "mt-1 text-xs",
                          userIsAdmin
                            ? "bg-purple-100 text-purple-700"
                            : userIsB2B
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700",
                        )}
                      >
                        {userIsAdmin
                          ? "Admin"
                          : userIsB2B
                            ? tNav("businessAccount")
                            : tNav("personalAccount")}
                      </Badge>
                    </div>

                    {/* Common Options */}
                    <DropdownMenuItem asChild>
                      <Link
                        href="/conta"
                        className="cursor-pointer flex items-center gap-2"
                      >
                        <User className="w-4 h-4" />
                        {t("account")}
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link
                        href="/conta/pedidos"
                        className="cursor-pointer flex items-center gap-2"
                      >
                        <Package className="w-4 h-4" />
                        {tNav("myOrders")}
                      </Link>
                    </DropdownMenuItem>

                    {/* B2C Specific Options */}
                    {!userIsB2B && !userIsAdmin && (
                      <>
                        <DropdownMenuItem asChild>
                          <Link
                            href="/conta/favoritos"
                            className="cursor-pointer flex items-center gap-2"
                          >
                            <Heart className="w-4 h-4" />
                            {tNav("favorites")}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link
                            href="/conta/subscricoes"
                            className="cursor-pointer flex items-center gap-2"
                          >
                            <Star className="w-4 h-4" />
                            {tNav("subscriptions")}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link
                            href="/conta/pontos"
                            className="cursor-pointer flex items-center gap-2"
                          >
                            <Star className="w-4 h-4" />
                            {tNav("points")}
                          </Link>
                        </DropdownMenuItem>
                      </>
                    )}

                    {/* B2B Specific Options */}
                    {userIsB2B && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                          <Link
                            href="/b2b/dashboard"
                            className="cursor-pointer flex items-center gap-2"
                          >
                            <LayoutDashboard className="w-4 h-4" />
                            {tNav("b2bDashboard")}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link
                            href="/conta/facturas"
                            className="cursor-pointer flex items-center gap-2"
                          >
                            <FileText className="w-4 h-4" />
                            {tNav("invoices")}
                          </Link>
                        </DropdownMenuItem>
                      </>
                    )}

                    {/* Admin Specific Options */}
                    {userIsAdmin && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                          <Link
                            href="/admin"
                            className="cursor-pointer flex items-center gap-2 text-purple-600"
                          >
                            <LayoutDashboard className="w-4 h-4" />
                            {tNav("adminPanel")}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link
                            href="/admin/produtos"
                            className="cursor-pointer flex items-center gap-2 text-purple-600"
                          >
                            <Package className="w-4 h-4" />
                            {tNav("manageProducts")}
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link
                            href="/admin/clientes"
                            className="cursor-pointer flex items-center gap-2 text-purple-600"
                          >
                            <Users className="w-4 h-4" />
                            {tNav("manageClients")}
                          </Link>
                        </DropdownMenuItem>
                      </>
                    )}

                    <DropdownMenuSeparator />

                    {/* Settings & Logout */}
                    <DropdownMenuItem asChild>
                      <Link
                        href="/conta/enderecos"
                        className="cursor-pointer flex items-center gap-2"
                      >
                        <MapPin className="w-4 h-4" />
                        {tNav("addresses")}
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link
                        href="/conta/pagamentos"
                        className="cursor-pointer flex items-center gap-2"
                      >
                        <CreditCard className="w-4 h-4" />
                        {tNav("paymentMethods")}
                      </Link>
                    </DropdownMenuItem>

                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={logout}
                      className="text-red-600 cursor-pointer flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      {t("logout")}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="flex items-center gap-2">
                  <Link href="/auth/login">
                    <Button
                      variant="ghost"
                      className="rounded-full hover:bg-red-50 hover:text-red-600"
                    >
                      {t("login")}
                    </Button>
                  </Link>
                  <Link href="/auth/register">
                    <Button className="rounded-full bg-red-600 hover:bg-red-700">
                      {t("register")}
                    </Button>
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:w-80 p-0">
                <div className="flex flex-col h-full">
                  {/* Mobile Header */}
                  <div className="flex items-center justify-between p-4 border-b">
                    <span className="font-bold text-lg">Menu</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  </div>

                  {/* Mobile Navigation */}
                  <nav className="flex-1 overflow-auto p-4">
                    <div className="space-y-1">
                      {navLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors"
                        >
                          {link.labelKey === "products"
                            ? t("products")
                            : link.labelKey === "subscriptions"
                              ? tNav("subscriptions")
                              : link.labelKey === "blog"
                                ? t("blog")
                                : link.labelKey === "about"
                                  ? t("about")
                                  : t("contact")}
                        </Link>
                      ))}

                      {/* B2B Link - visible to non-auth or B2B users */}
                      {(!isAuthenticated || userIsB2B) && (
                        <Link
                          href={userIsB2B ? "/b2b/dashboard" : "/b2b"}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-green-50 hover:text-green-600 transition-colors"
                        >
                          <Building2 className="w-5 h-5" />
                          {userIsB2B ? tNav("b2bDashboard") : tNav("b2b")}
                        </Link>
                      )}

                      {/* Admin Link - Only for authenticated admins */}
                      {userIsAdmin && (
                        <Link
                          href="/admin"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 rounded-lg text-purple-600 hover:bg-purple-50 transition-colors"
                        >
                          <LayoutDashboard className="w-5 h-5" />
                          {tNav("adminPanel")}
                        </Link>
                      )}
                    </div>

                    {/* Mobile Language Selector */}
                    <div className="mt-6 pt-6 border-t">
                      <p className="px-4 text-xs text-gray-500 uppercase tracking-wider mb-2">
                        Idioma
                      </p>
                      <div className="flex gap-2 px-4">
                        {["es", "gl", "en"].map((loc) => (
                          <Button
                            key={loc}
                            variant={locale === loc ? "default" : "outline"}
                            size="sm"
                            onClick={() => {
                              switchLocale(loc);
                              setMobileMenuOpen(false);
                            }}
                            className={cn(
                              "flex-1 uppercase",
                              locale === loc && "bg-red-600 hover:bg-red-700",
                            )}
                          >
                            {loc}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </nav>

                  {/* Mobile Footer */}
                  <div className="p-4 border-t bg-gray-50">
                    {isAuthenticated ? (
                      <div className="space-y-2">
                        {/* User Info */}
                        <div className="flex items-center gap-3 px-2 py-2 mb-2">
                          <div
                            className={cn(
                              "w-10 h-10 rounded-full flex items-center justify-center text-white font-bold",
                              userIsAdmin
                                ? "bg-purple-600"
                                : userIsB2B
                                  ? "bg-green-600"
                                  : "bg-red-600",
                            )}
                          >
                            {user?.fullName?.charAt(0) || "U"}
                          </div>
                          <div>
                            <p className="font-medium text-sm">
                              {user?.fullName}
                            </p>
                            <Badge
                              className={cn(
                                "text-xs",
                                userIsAdmin
                                  ? "bg-purple-100 text-purple-700"
                                  : userIsB2B
                                    ? "bg-green-100 text-green-700"
                                    : "bg-red-100 text-red-700",
                              )}
                            >
                              {userIsAdmin
                                ? "Admin"
                                : userIsB2B
                                  ? tNav("businessAccount")
                                  : tNav("personalAccount")}
                            </Badge>
                          </div>
                        </div>

                        <Link
                          href="/conta"
                          onClick={() => setMobileMenuOpen(false)}
                          className="block"
                        >
                          <Button
                            variant="outline"
                            className="w-full justify-start gap-2"
                          >
                            <User className="h-4 w-4" />
                            {t("account")}
                          </Button>
                        </Link>

                        {/* B2B Dashboard shortcut */}
                        {userIsB2B && (
                          <Link
                            href="/b2b/dashboard"
                            onClick={() => setMobileMenuOpen(false)}
                            className="block"
                          >
                            <Button
                              variant="outline"
                              className="w-full justify-start gap-2 text-green-600 border-green-200 hover:bg-green-50"
                            >
                              <LayoutDashboard className="h-4 w-4" />
                              {tNav("b2bDashboard")}
                            </Button>
                          </Link>
                        )}

                        {/* Admin Panel shortcut */}
                        {userIsAdmin && (
                          <Link
                            href="/admin"
                            onClick={() => setMobileMenuOpen(false)}
                            className="block"
                          >
                            <Button
                              variant="outline"
                              className="w-full justify-start gap-2 text-purple-600 border-purple-200 hover:bg-purple-50"
                            >
                              <LayoutDashboard className="h-4 w-4" />
                              {tNav("adminPanel")}
                            </Button>
                          </Link>
                        )}

                        <Button
                          variant="ghost"
                          onClick={() => {
                            logout();
                            setMobileMenuOpen(false);
                          }}
                          className="w-full justify-start gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <LogOut className="h-4 w-4" />
                          {t("logout")}
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <Link
                          href="/auth/login"
                          onClick={() => setMobileMenuOpen(false)}
                          className="block"
                        >
                          <Button variant="outline" className="w-full">
                            {t("login")}
                          </Button>
                        </Link>
                        <Link
                          href="/auth/register"
                          onClick={() => setMobileMenuOpen(false)}
                          className="block"
                        >
                          <Button className="w-full bg-red-600 hover:bg-red-700">
                            {t("register")}
                          </Button>
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Search Dialog */}
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Search className="h-5 w-5 text-red-600" />
              {t("search")}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSearch} className="mt-4">
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Procurar morangos, produtos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1"
                autoFocus
              />
              <Button type="submit" className="bg-red-600 hover:bg-red-700">
                {t("search")}
              </Button>
            </div>
          </form>
          <div className="mt-4 pt-4 border-t">
            <p className="text-sm text-gray-500 mb-2">Pesquisas populares:</p>
            <div className="flex flex-wrap gap-2">
              {[
                "Morangos frescos",
                "Pack familiar",
                "Assinatura",
                "Congelados",
              ].map((term) => (
                <Button
                  key={term}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchQuery(term);
                  }}
                  className="text-xs"
                >
                  {term}
                </Button>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </header>
  );
}
