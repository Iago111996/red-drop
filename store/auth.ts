import type { User, UserType } from "@/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  // Actions
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;

  // Computed
  getUserType: () => UserType;
  isB2B: () => boolean;
  isAdmin: () => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: true,
      isAuthenticated: false,

      setUser: (user) => {
        set({
          user,
          isAuthenticated: !!user,
          isLoading: false,
        });
      },

      setLoading: (loading) => {
        set({ isLoading: loading });
      },

      logout: async () => {
        // Limpar sessão JWT via API
        try {
          await fetch("/api/auth/logout", { method: "POST" });
        } catch (error) {
          console.error("Erro ao fazer logout:", error);
        }

        // Clear auth state
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });

        // Clear all localStorage data related to the app
        if (typeof window !== "undefined") {
          localStorage.removeItem("gota-vermelha-auth");
          localStorage.removeItem("gota-vermelha-cart");
          localStorage.removeItem("gota-vermelha-checkout");

          // Force page refresh to reset all state
          window.location.href = "/";
        }
      },

      getUserType: () => {
        return get().user?.userType || "B2C";
      },

      isB2B: () => {
        return get().user?.userType === "B2B";
      },

      isAdmin: () => {
        return get().user?.userType === "ADMIN";
      },
    }),
    {
      name: "gota-vermelha-auth",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
