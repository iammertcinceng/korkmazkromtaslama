import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "../globals.css";
import StructuredData from "@/components/StructuredData";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MSA KORKMAZ | Silindirik Taşlama ve Sert Krom Kaplama Konya",
  description: "Konya'da silindirik taşlama, sert krom kaplama, torna ve polisaj işlerinizde profesyonel çözüm ortağınız. 7/24 hizmet, endüstriyel standartlarda kalite.",
  keywords: [
    "silindirik taşlama konya",
    "sert krom kaplama",
    "krom kaplama konya",
    "turna hizmetleri konya",
    "polisaj honlama",
    "endüstriyel taşlama",
    "makine parça imalatı",
    "konya atölye",
    "24 saat teknik hizmet",
    "hassas ölçü taşlama",
    "acil teknik hizmet",
    "abdullah korkmaz",
    "muammer korkmaz",
    "ibrahim korkmaz",
    "korkmaz",
    "kaplamacılar sanayi",
    "cnc torna",
    "cnc milling",
    "cnc tezgahları",
    "mazak cnc",
    "dmg mori",
    "haas cnc",
    "ikinci el cnc",
    "cnc alım satım",
    "cnc torna fiyatları",
    "hard krom kaplama",
    "piston krom kaplama",
    "hidrolik mil kromlama",
    "kalıp krom kaplama",
    "krom kaplama atölyesi",
    "krom kaplama firmaları konya",
    "endüstriyel kromlama",
    "cnc torna programlama",
    "cnc torna operatörü",
    "takım tezgahı imalatı",
    "makine mühendislik",
    "cnc bakım onarım",
    "cnc teknik servis",
    "cad cam destek",
    "solidworks hizmetleri",
    "honlama makinesi",
    "silindir honlama",
    "superfinishing",
    "ayna parlatma",
    "metal parlatma",
    "paslanmaz polisaj",
    "alüminyum polisaj",
    "selçuklu konya",
    "karatay konya",
    "meram konya",
    "beyşehir konya",
    "ereğli konya",
    "akşehir konya",
    "seydişehir konya",
    "çumra konya",
    "karapınar konya",
    "fabrika bakım onarım",
    "endüstriyel teknik servis",
    "acil makine arızaları",
    "gece vardiyası",
    "otomotiv sanayi",
    "tarım makinaları",
    "motor blokları",
    "pistonlar",
    "krank milleri",
    "subaplar",
    "yakıt pompaları",
    "traktör parçaları",
    "biçerdöver parçaları",
    "pompa milleri",
    "valf gövdeleri",
    "rulman yuvaları",
    "gıda sanayi makinaları",
    "medikal cihaz parçaları",
    "savunma sanayi",
    "enerji sektörü",
    "prototip üretim",
    "seri üretim",
    "makine modernizasyonu",
    "teknoloji yükseltme",
    "koordinat ölçüm",
    "profil projektör",
    "hidrolik basınç testi"
  ],
  authors: [{ name: "MSA KORKMAZ" }],
  creator: "MSA KORKMAZ",
  publisher: "MSA KORKMAZ",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://korkmazkromtaslama.com.tr'),
  alternates: {
    canonical: 'https://korkmazkromtaslama.com.tr',
  },
  openGraph: {
    title: "MSA KORKMAZ | Silindirik Taşlama ve Sert Krom Kaplama",
    description: "Konya'da silindirik taşlama, sert krom kaplama, torna ve polisaj işlerinizde profesyonel çözüm ortağınız. 7/24 hizmet.",
    url: 'https://korkmazkromtaslama.com.tr',
    siteName: 'MSA KORKMAZ',
    locale: 'tr_TR',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/logo.svg',
    shortcut: '/logo.svg',
    apple: '/pwa-icon.png',
  },
  manifest: '/manifest.json',
  other: {
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-title": "MSA Muhasebe",
    "mobile-web-app-capable": "yes",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <StructuredData />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="MSA Muhasebe" />
        <link rel="apple-touch-icon" href="/pwa-icon.png" />
      </head>
      <body
        className={`${inter.variable} ${oswald.variable} antialiased font-sans bg-white text-secondary`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
