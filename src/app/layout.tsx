import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Cabecera from "@/components/Cabecera";
import IntroLoader, { PREVIO_INTRO } from "@/components/IntroLoader";
import Pie from "@/components/Pie";
import Revelar from "@/components/Revelar";

/* Geist: sans contemporánea, precisa y sobria para titulares y lectura. */
const texto = Geist({
  variable: "--font-texto",
  subsets: ["latin"],
  display: "swap",
});

/* Geist Mono: rótulos, numeración y datos. */
const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const descripcion =
  "Consultora que acompaña a líderes, empresas y organizaciones a posicionarse, crecer y evolucionar en el ecosistema digital. Comunicación estratégica, marketing digital e inteligencia artificial.";

export const metadata: Metadata = {
  metadataBase: new URL("https://luciernaga.pe"),
  title: {
    default: "Luciérnaga | Consultora de Comunicación Estratégica, Marketing Digital e IA",
    template: "%s | Luciérnaga",
  },
  description: descripcion,
  keywords: [
    "consultora de comunicación",
    "comunicación estratégica",
    "marketing digital",
    "inteligencia artificial",
    "branding",
    "marca personal",
    "comunicación corporativa",
    "comunicación interna",
    "comunicación política",
    "gestión de crisis",
    "producción audiovisual",
    "posicionamiento en medios",
    "responsabilidad social",
    "desarrollo web",
    "agencia de comunicación Perú",
    "Luciérnaga Comunicaciones",
  ],
  authors: [{ name: "Luciérnaga Consultora" }],
  creator: "Luciérnaga Consultora",
  publisher: "Luciérnaga Comunicaciones",
  category: "Consultoría de Comunicación y Marketing Digital",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    title: "Luciérnaga | Iluminamos tu camino en la era digital",
    description: descripcion,
    type: "website",
    locale: "es_PE",
    url: "https://luciernaga.pe",
    siteName: "Luciérnaga",
    images: [{ url: "/icon.png", width: 212, height: 226, alt: "Luciérnaga — Consultora de Comunicación Estratégica" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Luciérnaga | Iluminamos tu camino en la era digital",
    description: descripcion,
    images: ["/icon.png"],
  },
  formatDetection: { telephone: true, email: true, address: false },
  alternates: { canonical: "https://luciernaga.pe" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f4f0e6",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" data-scroll-behavior="smooth" className={`${texto.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREVIO_INTRO }} />
      </head>
      <body>
        <IntroLoader />
        <a className="saltar" href="#contenido">Saltar al contenido</a>
        <Cabecera />
        <main id="contenido">{children}</main>
        <Pie />
        <Revelar />
      </body>
    </html>
  );
}
