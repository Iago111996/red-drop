import { Toaster } from "@/components/ui/sonner";
import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: {
    default: "Gota Vermelha - Morangos Frescos da Galicia",
    template: "%s | Gota Vermelha",
  },
  description:
    "Morangos frescos semi-hidropônicos cultivados na Galicia. Entrega em 24h em A Coruña. Compre morangos frescos, congelados e geleias artesanais.",
  keywords: [
    "morangos frescos",
    "fresas frescas",
    "galicia",
    "a coruña",
    "semi-hidropônico",
    "orgânico",
    "entrega rápida",
    "geleia de morango",
    "amorodos",
  ],
  authors: [{ name: "Gota Vermelha" }],
  creator: "Gota Vermelha",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  ),
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Gota Vermelha",
    title: "Gota Vermelha - Morangos Frescos da Galicia",
    description: "Morangos frescos semi-hidropônicos cultivados na Galicia.",
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#dc2626",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning>
      <body
        className={`${inter.variable} ${poppins.variable} font-sans antialiased`}
      >
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
