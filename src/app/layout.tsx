import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const poppins = localFont({
  src: [
    { path: "./fonts/Poppins-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Poppins-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/Poppins-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "./fonts/Poppins-Bold.ttf", weight: "700", style: "normal" },
    { path: "./fonts/Poppins-ExtraBold.ttf", weight: "800", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "FINGO — Tus finanzas, bajo control",
  description:
    "Descarga FINGO para Android: registra ingresos y gastos, controla presupuestos por categoría y entiende en qué se va tu dinero.",
  applicationName: "FINGO",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/brand/fingo-icon.png", type: "image/png", sizes: "1024x1024" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/brand/fingo-icon.png", sizes: "1024x1024", type: "image/png" },
    ],
  },
  keywords: [
    "FINGO",
    "finanzas personales",
    "app de finanzas",
    "presupuestos",
    "gastos",
    "Android",
    "Flutter",
  ],
  openGraph: {
    title: "FINGO — Tus finanzas, bajo control",
    description:
      "Registra cada movimiento, define límites por categoría y revisa tu balance desde una app simple para Android.",
    type: "website",
    locale: "es_CO",
    siteName: "FINGO",
    images: [
      {
        url: "/brand/fingo-icon.png",
        width: 1024,
        height: 1024,
        alt: "Ícono de la app FINGO",
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1614",
};

const themeScript = `(function(){try{var t=localStorage.getItem("fingo-theme");if(t!=="light"&&t!=="dark"){t="dark"}document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute("content",t==="light"?"#F7F8F5":"#0B1614")}}catch(e){document.documentElement.dataset.theme="dark"}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" data-theme="dark" className={poppins.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
