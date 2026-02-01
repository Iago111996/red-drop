"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link, useRouter } from "@/i18n/routing";
import { motion } from "framer-motion";
import { CheckCircle, Loader2, Mail, XCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

type VerificationStatus = "loading" | "success" | "error" | "no-token";

export default function VerifyEmailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const t = useTranslations("auth.verifyEmail");

  const [status, setStatus] = useState<VerificationStatus>("loading");
  const [error, setError] = useState("");
  const [isResending, setIsResending] = useState(false);
  const [resendEmail, setResendEmail] = useState("");
  const [resendSuccess, setResendSuccess] = useState(false);

  const token = searchParams.get("token");

  useEffect(() => {
    if (!token) {
      setStatus("no-token");
      return;
    }

    const verifyEmail = async () => {
      try {
        const response = await fetch("/api/auth/verify-email", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ token }),
        });

        const result = await response.json();

        if (result.success) {
          setStatus("success");
          // Redirecionar após 3 segundos
          setTimeout(() => {
            router.push("/auth/login");
          }, 3000);
        } else {
          setStatus("error");
          setError(result.error || "Erro ao verificar email");
        }
      } catch {
        setStatus("error");
        setError("Erro de conexão. Por favor, tente novamente.");
      }
    };

    verifyEmail();
  }, [token, router]);

  const handleResendVerification = async () => {
    if (!resendEmail) return;

    setIsResending(true);
    setResendSuccess(false);

    try {
      const response = await fetch("/api/auth/verify-email", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: resendEmail }),
      });

      const result = await response.json();

      if (result.success) {
        setResendSuccess(true);
      } else {
        setError(result.error || "Erro ao reenviar email");
      }
    } catch {
      setError("Erro de conexão. Por favor, tente novamente.");
    } finally {
      setIsResending(false);
    }
  };

  const renderContent = () => {
    switch (status) {
      case "loading":
        return (
          <div className="text-center py-8">
            <Loader2 className="w-16 h-16 text-red-600 animate-spin mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              A verificar o seu email...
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
              Email verificado com sucesso!
            </h2>
            <p className="text-gray-600 mb-4">
              A sua conta está agora ativa. Será redirecionado para o login em
              breve.
            </p>
            <Link href="/auth/login">
              <Button className="bg-red-600 hover:bg-red-700">
                Ir para Login
              </Button>
            </Link>
          </div>
        );

      case "error":
        return (
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <XCircle className="w-12 h-12 text-red-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Erro na verificação
            </h2>
            <p className="text-red-600 mb-6">{error}</p>

            <div className="bg-gray-50 rounded-lg p-4 text-left">
              <p className="text-sm text-gray-600 mb-3">
                O link pode ter expirado. Introduza o seu email para receber um
                novo link:
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Seu email"
                  value={resendEmail}
                  onChange={(e) => setResendEmail(e.target.value)}
                  className="flex-1 px-3 py-2 border rounded-lg text-sm"
                />
                <Button
                  onClick={handleResendVerification}
                  disabled={isResending || !resendEmail}
                  variant="outline"
                >
                  {isResending ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    "Reenviar"
                  )}
                </Button>
              </div>
              {resendSuccess && (
                <p className="text-sm text-green-600 mt-2">
                  Email de verificação enviado com sucesso!
                </p>
              )}
            </div>
          </div>
        );

      case "no-token":
        return (
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-12 h-12 text-yellow-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Token de verificação não encontrado
            </h2>
            <p className="text-gray-600 mb-6">
              Por favor, use o link enviado para o seu email ou solicite um novo
              link de verificação.
            </p>

            <div className="bg-gray-50 rounded-lg p-4 text-left">
              <p className="text-sm text-gray-600 mb-3">
                Introduza o seu email para receber um novo link de verificação:
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Seu email"
                  value={resendEmail}
                  onChange={(e) => setResendEmail(e.target.value)}
                  className="flex-1 px-3 py-2 border rounded-lg text-sm"
                />
                <Button
                  onClick={handleResendVerification}
                  disabled={isResending || !resendEmail}
                  variant="outline"
                >
                  {isResending ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    "Enviar"
                  )}
                </Button>
              </div>
              {resendSuccess && (
                <p className="text-sm text-green-600 mt-2">
                  Email de verificação enviado com sucesso!
                </p>
              )}
            </div>
          </div>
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
              {t("title") || "Verificar Email"}
            </CardTitle>
            <CardDescription>
              {t("description") || "Verifique o seu email para ativar a conta"}
            </CardDescription>
          </CardHeader>
          <CardContent>{renderContent()}</CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
