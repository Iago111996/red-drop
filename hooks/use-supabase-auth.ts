"use client";

import { createClient } from "@/lib/supabase/client";
import { useAuthStore } from "@/store";
import { useEffect } from "react";

export function useSupabaseAuth() {
  const { setUser, setLoading, user, isAuthenticated } = useAuthStore();
  const supabase = createClient();

  useEffect(() => {
    // Sincronizar sessão inicial
    const syncSession = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (session?.user && !isAuthenticated) {
          const supabaseUser = session.user;
          const metadata = supabaseUser.user_metadata;

          // Determinar tipo de utilizador
          let userType: "B2C" | "B2B" | "ADMIN" = "B2C";
          if (metadata?.user_type) {
            userType = metadata.user_type;
          } else if (supabaseUser.email?.toLowerCase().includes("admin")) {
            userType = "ADMIN";
          } else if (
            supabaseUser.email?.toLowerCase().includes("b2b") ||
            supabaseUser.email?.toLowerCase().includes("empresa")
          ) {
            userType = "B2B";
          }

          // Extrair nome
          const fullName =
            metadata?.full_name ||
            metadata?.name ||
            supabaseUser.email?.split("@")[0] ||
            "Utilizador";
          const nameParts = fullName.split(" ");
          const firstName = nameParts[0] || "Utilizador";
          const lastName = nameParts.slice(1).join(" ") || "";

          setUser({
            id: supabaseUser.id,
            email: supabaseUser.email || "",
            fullName,
            firstName,
            lastName,
            userType,
            type: userType,
            isActive: true,
            isVerified: !!supabaseUser.email_confirmed_at,
            createdAt: new Date(supabaseUser.created_at),
            updatedAt: new Date(),
          });
        } else if (!session && isAuthenticated) {
          // Sessão expirou, limpar store
          setUser(null);
        }
      } catch (error) {
        console.error("Erro ao sincronizar sessão:", error);
      } finally {
        setLoading(false);
      }
    };

    syncSession();

    // Escutar mudanças de autenticação
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log("🔐 Auth state changed:", event);

      if (event === "SIGNED_IN" && session?.user) {
        const supabaseUser = session.user;
        const metadata = supabaseUser.user_metadata;

        let userType: "B2C" | "B2B" | "ADMIN" = "B2C";
        if (metadata?.user_type) {
          userType = metadata.user_type;
        } else if (supabaseUser.email?.toLowerCase().includes("admin")) {
          userType = "ADMIN";
        } else if (
          supabaseUser.email?.toLowerCase().includes("b2b") ||
          supabaseUser.email?.toLowerCase().includes("empresa")
        ) {
          userType = "B2B";
        }

        const fullName =
          metadata?.full_name ||
          metadata?.name ||
          supabaseUser.email?.split("@")[0] ||
          "Utilizador";
        const nameParts = fullName.split(" ");
        const firstName = nameParts[0] || "Utilizador";
        const lastName = nameParts.slice(1).join(" ") || "";

        setUser({
          id: supabaseUser.id,
          email: supabaseUser.email || "",
          fullName,
          firstName,
          lastName,
          userType,
          type: userType,
          isActive: true,
          isVerified: !!supabaseUser.email_confirmed_at,
          createdAt: new Date(supabaseUser.created_at),
          updatedAt: new Date(),
        });
      } else if (event === "SIGNED_OUT") {
        setUser(null);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase.auth, setUser, setLoading, isAuthenticated]);

  return { user, isAuthenticated };
}
