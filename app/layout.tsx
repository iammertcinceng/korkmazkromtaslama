import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";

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
  title: "MSA KORKMAZ | Silindirik Taşlama ve Sert Krom Kaplama",
  description: "Konya'da silindirik taşlama, sert krom kaplama, torna ve polisaj işlerinizde profesyonel çözüm ortağınız. 7/24 hizmet.",
  icons: {
    icon: '/logo.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body
        className={`${inter.variable} ${oswald.variable} antialiased font-sans bg-white text-secondary`}
      >
        {children}
      </body>
    </html>
  );
}
