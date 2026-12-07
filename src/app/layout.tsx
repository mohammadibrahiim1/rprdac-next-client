import type { Metadata, Viewport } from 'next';
import { Inter, Hind_Siliguri, Noto_Serif_Bengali } from 'next/font/google';
import type React from 'react';
import { AppProvider } from '@/providers/app-provider';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const hindSiliguri = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-hind-siliguri',
  display: 'swap',
});

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ['bengali'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-serif-bengali',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'RPR DUET Admission Care',
  description: 'RPR DUET Admission Care',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FFFFFF',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.JSX.Element {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${inter.variable} ${hindSiliguri.variable} ${notoSerifBengali.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-background text-foreground font-sans antialiased selection:bg-emerald-100 selection:text-emerald-900">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
