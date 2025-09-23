
"use client";

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { NotificationBar } from '@/components/layout/notification-bar';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

export function LayoutProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const showHeaderFooter = !pathname.startsWith('/authentication') && !pathname.startsWith('/dashboard');

  useEffect(() => {
    // This is to initialize the firebase app
  }, []);

  return (
    <>
      {showHeaderFooter && (
        <>
          <NotificationBar />
          <Header />
        </>
      )}
      <main>{children}</main>
      {showHeaderFooter && <Footer />}
    </>
  );
}
