import { Metadata } from 'next';
import SidebarCollapse from '@/components/panel/SidebarCollapse';
import { Inter, Oswald } from 'next/font/google';
import '../globals.css';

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
  title: 'Ön Muhasebe Paneli',
  description: 'Korkmaz Krom Ön Muhasebe Sistemi',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'MSA Muhasebe',
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: '/logo.svg',
    shortcut: '/logo.svg',
    apple: '/pwa-icon.png',
  },
  other: {
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-title": "MSA Muhasebe",
    "mobile-web-app-capable": "yes",
  }
};

export const viewport = {
  themeColor: '#2563eb',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function PanelLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="MSA Muhasebe" />
        <link rel="apple-touch-icon" href="/pwa-icon.png" />
      </head>
      <body className={`${inter.variable} ${oswald.variable} bg-slate-50 font-sans antialiased text-slate-900`} suppressHydrationWarning>
        <div className="flex h-screen w-full relative overflow-hidden">
          <SidebarCollapse />
          
          {/* Main Content Area */}
          <main className="flex-1 overflow-y-auto flex flex-col h-full w-full">
            <div className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 lg:p-8 pt-16 md:pt-6">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
