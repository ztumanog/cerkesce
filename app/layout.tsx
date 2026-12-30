/**
 * File: app/layout.tsx
 * Layer: UI
 */
import "@radix-ui/themes/styles.css";
import type { Metadata } from 'next';
import UnifiedHeader from '@/components/layout/UnifiedHeader';
import { ThemeSync } from '@/components/ThemeSync';
import { FooterWrapper } from '@/components/layout/FooterWrapper';
import { Toaster } from 'sonner';
import BildirimBaslatici from '@/components/features/BildirimBaslatici';
import SWRegister from './SWRegister';
import { TercihProvider } from '@/contexts/TercihContext';
import { TemaBaslatici } from '@/components/features/TemaBaslatici';
import './globals.css';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.NEXT_PUBLIC_APP_URL ||
  'https://cerkesce.org';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Çerkesce Sözlük',
  description: 'Çerkesce - Türkçe - İngilizce - Rusça - Arapça Sözlük Platformu',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://cerkesce.org',
    siteName: 'Çerkesçe Sözlük ve Dil Korpusu',
    title: 'Çerkesçe Sözlük ve Dil Korpusu',
    description: 'Çerkesce - Türkçe - İngilizce - Rusça - Arapça Sözlük Platformu',
  },
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Çerkesce',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icons/favicon.svg', type: 'image/svg+xml' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#DA251D" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Çerkesce" />
      </head>
      <body
        suppressHydrationWarning
        className="flex flex-col min-h-screen bg-[var(--ds-bg)] text-[var(--ds-text)] transition-colors duration-200 antialiased"
      >
        {/* RADIX THEME SARMALAYICISI BURADA BAŞLIYOR (Parti 3-B: ThemeSync, html.dark'ı izler) */}
        <ThemeSync>
          <TemaBaslatici />
          <TercihProvider>
            <SWRegister />
            <BildirimBaslatici />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-[var(--ds-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--ds-accent-fg)] focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2"
            >
              Ana içeriğe geç
            </a>
            {/* Birleşik üst çubuk (Parti 2-C): menü + erişilebilirlik tek bileşende */}
            <UnifiedHeader />
            <main id="main-content" tabIndex={-1} className="flex-1 w-full focus:outline-none">{children}</main>
            <FooterWrapper />
            <Toaster richColors position="bottom-right" />
          </TercihProvider>
        </ThemeSync>
        {/* RADIX THEME SARMALAYICISI BURADA BİTİYOR */}
      </body>
    </html>
  );
}