"use client";

import { useRouter } from "@/i18n/routing";
import { createClient } from "@/lib/supabase/client";
import { useAuthStore } from "@/store";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function AuthCallbackPage() {
  const router = useRouter();
  const { setUser } = useAuthStore();
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  useEffect(() => {
    const handleCallback = async () => {
      try {
        console.log("🔐 Client Callback - Getting session...");

        // Obter a sessão atual do Supabase
        const {
          data: { session },
          error: sessionError,
        } = await supabase.auth.getSession();

        console.log(
          "🔐 Client Callback - Session:",
          session ? "found" : "not found",
        );

        if (sessionError) {
          console.error("Erro ao obter sessão:", sessionError);
          setError("Erro ao processar autenticação");
          return;
        }

        if (session?.user) {
          const user = session.user;
          const metadata = user.user_metadata;

          console.log("🔐 Client Callback - User:", user.email);

          // Determinar tipo de utilizador
          let userType: "B2C" | "B2B" | "ADMIN" = "B2C";
          if (metadata?.user_type) {
            userType = metadata.user_type;
          } else if (user.email?.toLowerCase().includes("admin")) {
            userType = "ADMIN";
          } else if (
            user.email?.toLowerCase().includes("b2b") ||
            user.email?.toLowerCase().includes("empresa")
          ) {
            userType = "B2B";
          }

          // Extrair nome
          const fullName =
            metadata?.full_name ||
            metadata?.name ||
            user.email?.split("@")[0] ||
            "Utilizador";
          const nameParts = fullName.split(" ");
          const firstName = nameParts[0] || "Utilizador";
          const lastName = nameParts.slice(1).join(" ") || "";

          // Atualizar store
          setUser({
            id: user.id,
            email: user.email || "",
            fullName,
            firstName,
            lastName,
            userType,
            type: userType,
            isActive: true,
            isVerified: !!user.email_confirmed_at,
            createdAt: new Date(user.created_at),
            updatedAt: new Date(),
          });

          console.log("🔐 Client Callback - User set, redirecting...");

          // Redirecionar baseado no tipo
          let redirectPath = "/conta";
          if (userType === "ADMIN") {
            redirectPath = "/admin";
          } else if (userType === "B2B") {
            redirectPath = "/b2b";
          }

          router.push(redirectPath);
        } else {
          console.log("🔐 Client Callback - No session, redirecting to login");
          // Sem sessão, redirecionar para login
          router.push("/auth/login");
        }
      } catch (err) {
        console.error("Erro no callback:", err);
        setError("Erro ao processar autenticação");
      }
    };

    handleCallback();
  }, [router, setUser, supabase.auth]);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={() => router.push("/auth/login")}
            className="text-red-600 hover:underline"
          >
            Voltar ao login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <Loader2 className="w-8 h-8 animate-spin text-red-600 mx-auto mb-4" />
        <p className="text-gray-600">A processar autenticação...</p>
      </div>
    </div>
  );
}
