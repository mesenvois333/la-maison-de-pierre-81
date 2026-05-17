import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCallBar } from "@/components/MobileCallBar";
import { StructuredData } from "@/components/StructuredData";
import { SITE } from "@/lib/site";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FBF7F1",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Salle de réception ${SITE.address.region} dans le Lautrécois`,
    template: `%s · ${SITE.name}`,
  },
  description:
    `${SITE.name} : ancien corps de ferme restauré en plein cœur du Lautrécois (Tarn 81), 300 m² de salle climatisée, terrasse couverte, chapelle extérieure — jusqu'à ${SITE.capacity} personnes pour mariages, séminaires et réceptions privées.`,
  keywords: [
    "salle de réception Tarn",
    "salle mariage Tarn",
    "mariage Lautrécois",
    "salle mariage Albi",
    "salle mariage Castres",
    "salle réception Vénès",
    "corps de ferme Tarn",
    "réception champêtre Occitanie",
    "séminaire Tarn",
    "domaine mariage Tarn",
    "Vénès 81440",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "Wedding venue",
  alternates: {
    canonical: SITE.url,
    languages: { "fr-FR": SITE.url },
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.baseline}`,
    description:
      `Corps de ferme en pierres et poutres apparentes dans le Tarn — réceptions privées et professionnelles jusqu'à ${SITE.capacity} personnes.`,
    url: SITE.url,
    images: [
      {
        url: "/images/mariages/mdp-55.jpg",
        width: 2400,
        height: 1600,
        alt: `${SITE.name} — salle de réception dans le Tarn`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.baseline}`,
    description:
      `Corps de ferme restauré dans le Tarn — mariages, séminaires et réceptions jusqu'à ${SITE.capacity} personnes.`,
    images: ["/images/mariages/mdp-55.jpg"],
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
  other: {
    "geo.region": "FR-81",
    "geo.placename": `${SITE.address.city}, ${SITE.address.region}`,
    "geo.position": `${SITE.geo.latitude};${SITE.geo.longitude}`,
    ICBM: `${SITE.geo.latitude}, ${SITE.geo.longitude}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${fraunces.variable} ${manrope.variable} ${jetbrains.variable}`}
    >
      <body>
        <a
          href="#main"
          className="skip-link"
          style={{
            position: "absolute",
            width: 1,
            height: 1,
            padding: 0,
            margin: -1,
            overflow: "hidden",
            clip: "rect(0,0,0,0)",
            whiteSpace: "nowrap",
            border: 0,
          }}
        >
          Aller au contenu principal
        </a>
        <StructuredData />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}
