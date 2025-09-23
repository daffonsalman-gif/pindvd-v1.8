
"use client";

import { usePathname } from 'next/navigation';
import { NotificationBar } from '@/components/layout/notification-bar';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { cn } from '@/lib/utils';

export function LayoutProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const showHeaderFooter = !pathname.startsWith('/authentication') && !pathname.startsWith('/dashboard');

  return (
    <div className={cn("font-body antialiased")}>
      {showHeaderFooter && (
        <>
          <NotificationBar />
          <Header />
        </>
      )}
      <main>{children}</main>
      {showHeaderFooter && <Footer />}
    </div>
  );
}
