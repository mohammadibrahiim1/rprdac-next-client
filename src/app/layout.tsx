import type { Metadata } from 'next';
import { AppProvider } from '@/providers/app-provider';
import './globals.css';

export const metadata: Metadata = {
  title: 'RPRDAC User Portal',
  description: 'RPR DUET Admission Care User Portal',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
