import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");

  console.log("🔐 OAuth Callback - Code:", code ? "received" : "missing");
  console.log("🔐 OAuth Callback - Origin:", origin);

  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    console.log(
      "🔐 OAuth Callback - Exchange result:",
      error ? `Error: ${error.message}` : "Success",
    );

    if (data?.user) {
      console.log("🔐 OAuth Callback - User:", data.user.email);
    }

    if (!error && data?.user) {
      // Determinar redirecionamento baseado no tipo de utilizador
      const email = data.user.email?.toLowerCase() || "";
      let redirectPath = "/es/conta";

      if (email.includes("admin")) {
        redirectPath = "/es/admin";
      } else if (email.includes("b2b") || email.includes("empresa")) {
        redirectPath = "/es/b2b";
      }

      console.log("🔐 OAuth Callback - Redirecting to:", redirectPath);
      return NextResponse.redirect(`${origin}${redirectPath}`);
    } else {
      console.error("🔐 OAuth Callback - Error details:", error);
    }
  }

  // Redirect to error page if something went wrong
  return NextResponse.redirect(`${origin}/es/auth/login?error=auth_error`);
}
