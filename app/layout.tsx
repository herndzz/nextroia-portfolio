import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500"],
  display: "swap",
  fallback: ["Segoe UI", "Helvetica", "Arial", "sans-serif"],
});
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["600", "700"],
  display: "swap",
  fallback: ["Segoe UI", "Helvetica", "Arial", "sans-serif"],
});
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NEXTROIA | Suporte, Infraestrutura, Sites e Soluções em TI",
    template: "%s | NEXTROIA",
  },
  description:
    "Nextroia: suporte técnico, redes, sites estáticos e soluções em TI para empresas e escritórios em Minas Gerais e atendimento remoto no Brasil.",
  applicationName: "NEXTROIA",
  keywords: [
    "ti para empresas",
    "soluções de ti para escritórios",
    "infraestrutura de redes",
    "suporte técnico empresarial",
    "suporte técnico",
    "sites estáticos",
    "integracao de APIs",
    "automação de processos",
    "manutenção de computadores",
    "serviços de ti minas gerais",
    "automação de processos",
    "n8n",
    "manutenção de computadores",
    "NEXTROIA",
  ],
  authors: [{ name: "NEXTROIA" }],
  creator: "NEXTROIA",
  publisher: "NEXTROIA",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "NEXTROIA",
    title: "NEXTROIA | Suporte, Infraestrutura, Sites e Soluções em TI",
    description:
      "Suporte técnico, infraestrutura, sites estáticos e automações para empresas e escritórios em Minas Gerais e no Brasil.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "NEXTROIA - Soluções Avançadas em Tecnologia e Infraestrutura",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NEXTROIA | Suporte, Infraestrutura, Sites e Soluções em TI",
    description:
      "Infraestrutura, suporte técnico, sites e automações para operações mais estáveis e eficientes.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: [
      { url: "/images/favicon_io/favicon.ico" },
      {
        url: "/images/favicon_io/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/images/favicon_io/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
    ],
    shortcut: "/images/favicon_io/favicon.ico",
    apple: "/images/favicon_io/apple-touch-icon.png",
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${montserrat.variable} antialiased`}>{children}</body>
    </html>
  );
}
