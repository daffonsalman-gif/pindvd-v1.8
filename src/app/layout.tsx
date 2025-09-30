
import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import { LayoutProvider } from '@/components/layout/layout-provider';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeManager } from '@/components/layout/theme-manager';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'PINDVD | Global Branding Agency',
  description:
    'PINDVD is the leading global branding agency for positioning, scaling, and reinventing companies in the tech and innovation space.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-body antialiased">
        <ThemeManager>
          <LayoutProvider>{children}</LayoutProvider>
        </ThemeManager>
        <Toaster />
      </body>
    </html>
  );
}
