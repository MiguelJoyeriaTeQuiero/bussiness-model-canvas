import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://bussiness-model-canvas.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Te Quiero · Modelo de Negocio 2025–2030",
  description:
    "Business Model Canvas de Te Quiero Jewels. Reivindicando el valor de lo accesible desde 1988: lujo accesible, transparente y con visión de expansión en Canarias.",
  keywords: [
    "Te Quiero Jewels",
    "Business Model Canvas",
    "joyería Canarias",
    "lujo accesible",
    "modelo de negocio",
  ],
  authors: [{ name: "Te Quiero Jewels" }],
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: SITE_URL,
    siteName: "Te Quiero Jewels",
    title: "Te Quiero · Modelo de Negocio 2025–2030",
    description:
      "Reivindicando el valor de lo accesible desde 1988. Business Model Canvas: situación actual y visión 2030.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Te Quiero · Modelo de Negocio 2025–2030",
    description:
      "Reivindicando el valor de lo accesible desde 1988. Business Model Canvas: situación actual y visión 2030.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
