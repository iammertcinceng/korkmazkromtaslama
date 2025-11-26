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
  title: "MSA KORKMAZ | Silindir Taşlama ve Sert Krom Kaplama",
  description: "Konya'da silindir taşlama, sert krom kaplama ve torna işleri. 24 saat açık sanayi atölyesi. Abdullah & Muammer Korkmaz.",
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
