"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, useRouter } from "@/i18n/routing";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  XCircle,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

type PageStatus = "loading" | "valid" | "invalid" | "success" | "no-token";

const passwordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password deve ter pelo menos 8 caracteres")
      .regex(/[A-Z]/, "Password deve conter pelo menos uma letra maiúscula")
      .regex(/[a-z]/, "Password deve conter pelo menos uma letra minúscula")
      .regex(/[0-9]/, "Password deve conter pelo menos um número")
      .regex(
        /[!@#$%^&*(),.?":{}|<>]/,
        "Password deve conter pelo menos um caractere especial",
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As passwords não coincidem",
    path: ["confirmPassword"],
  });

type PasswordFormData = z.infer<typeof passwordSchema>;

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const t = useTranslations("auth.resetPassword");

  const [status, setStatus] = useState<PageStatus>("loading");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const token = searchParams.get("token");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
  });

  const password = watch("password", "");

  // Verificar força da password
  const passwordChecks = [
    { label: "8+ caracteres", valid: password.length >= 8 },
    { label: "Letra maiúscula", valid: /[A-Z]/.test(password) },
    { label: "Letra minúscula", valid: /[a-z]/.test(password) },
    { label: "Número", valid: /[0-9]/.test(password) },
    {
      label: "Caractere especial",
      valid: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    },
  ];

  useEffect(() => {
    if (!token) {
      setStatus("no-token");
      return;
    }

    const verifyToken = async () => {
      try {
        const response = await fetch(
          `/api/auth/forgot-password?token=${token}`,
        );
        const result = await response.json();

        if (result.success) {
          setStatus("valid");
        } else {
          setStatus("invalid");
          setError(result.error || "Token inválido ou expirado");
        }
      } catch {
        setStatus("invalid");
        setError("Erro de conexão. Por favor, tente novamente.");
      }
    };

    verifyToken();
  }, [token]);

  const onSubmit = async (data: PasswordFormData) => {
    if (!token) return;

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token,
          password: data.password,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        // Redirecionar após 3 segundos
        setTimeout(() => {
          router.push("/auth/login");
        }, 3000);
      } else {
        setError(result.error || "Erro ao redefinir password");
      }
    } catch {
      setError("Erro de conexão. Por favor, tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const renderContent = () => {
    switch (status) {
      case "loading":
        return (
          <div className="text-center py-8">
            <Loader2 className="w-16 h-16 text-red-600 animate-spin mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              A verificar link...
            </h2>
            <p className="text-gray-600">Por favor, aguarde um momento.</p>
          </div>
        );

      case "success":
        return (
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Password redefinida com sucesso!
            </h2>
            <p className="text-gray-600 mb-4">
              A sua password foi alterada. Será redirecionado para o login em
              breve.
            </p>
            <Link href="/auth/login">
              <Button className="bg-red-600 hover:bg-red-700">
                Ir para Login
              </Button>
            </Link>
          </div>
        );

      case "invalid":
      case "no-token":
        return (
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <XCircle className="w-12 h-12 text-red-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {status === "no-token"
                ? "Link inválido"
                : "Link expirado ou inválido"}
            </h2>
            <p className="text-gray-600 mb-6">
              {error ||
                "Este link de redefinição de password não é válido ou já expirou."}
            </p>
            <Link href="/auth/forgot-password">
              <Button variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Solicitar novo link
              </Button>
            </Link>
          </div>
        );

      case "valid":
        return (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="password">Nova Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Nova password"
                  className="pl-10 pr-10 h-12"
                  {...register("password")}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-sm text-red-500">
                  {errors.password.message}
                </p>
              )}

              {/* Password strength indicators */}
              <div className="grid grid-cols-2 gap-2 mt-2">
                {passwordChecks.map((check, index) => (
                  <div
                    key={index}
                    className={`flex items-center text-xs ${
                      check.valid ? "text-green-600" : "text-gray-400"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full mr-1 flex items-center justify-center ${
                        check.valid ? "bg-green-100" : "bg-gray-100"
                      }`}
                    >
                      {check.valid ? (
                        <CheckCircle className="w-3 h-3" />
                      ) : (
                        <XCircle className="w-3 h-3" />
                      )}
                    </div>
                    {check.label}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirmar Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirmar password"
                  className="pl-10 pr-10 h-12"
                  {...register("confirmPassword")}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-sm text-red-500">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 h-12"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />A
                  redefinir...
                </>
              ) : (
                "Redefinir Password"
              )}
            </Button>

            <p className="text-center text-sm text-gray-600">
              <Link
                href="/auth/login"
                className="text-red-600 hover:text-red-700 font-medium hover:underline"
              >
                Voltar ao Login
              </Link>
            </p>
          </form>
        );
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-red-50 via-white to-green-50 flex items-center justify-center p-4">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
      </div>

      <motion.div
        className="w-full max-w-md relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Logo */}
        <div className="text-center mb-6">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="text-5xl">🍓</span>
            <span className="text-2xl font-bold text-gray-900">
              Gota Vermelha
            </span>
          </Link>
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader className="text-center space-y-2">
            <CardTitle className="text-2xl font-bold">
              {t("title") || "Redefinir Password"}
            </CardTitle>
            <CardDescription>
              {t("description") || "Introduza a sua nova password"}
            </CardDescription>
          </CardHeader>
          <CardContent>{renderContent()}</CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
