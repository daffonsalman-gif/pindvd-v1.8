
"use client";

import { usePathname } from 'next/navigation';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/toaster';
import { NotificationBar } from '@/components/layout/notification-bar';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { cn } from '@/lib/utils';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const ContactFooter = () => (
  <footer className="bg-black text-white">
    <div className="mx-auto max-w-7xl py-12 px-4 sm:px-6 lg:px-8">
      <p className="text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} RallyPoint. All rights reserved.
      </p>
    </div>
  </footer>
);

export function LayoutProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const showHeaderFooter = !pathname.startsWith('/authentication') && !pathname.startsWith('/dashboard');
  const isContactPage = pathname === '/contact';

  return (
    <div className={cn(inter.variable, "font-body antialiased")}>
      <Toaster />
      {showHeaderFooter && (
        <>
          <NotificationBar />
          <Header />
        </>
      )}
      <main>{children}</main>
      {showHeaderFooter && (isContactPage ? <ContactFooter /> : <Footer />)}
    </div>
  );
}
