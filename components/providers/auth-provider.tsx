"use client";

import { useSupabaseAuth } from "@/hooks/use-supabase-auth";
import { ReactNode } from "react";

export function AuthProvider({ children }: { children: ReactNode }) {
  // Este hook sincroniza a sessão do Supabase com o store Zustand
  useSupabaseAuth();

  return <>{children}</>;
}
