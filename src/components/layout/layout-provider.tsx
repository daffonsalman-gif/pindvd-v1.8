
"use client";

import { usePathname } from 'next/navigation';
import { NotificationBar } from '@/components/layout/notification-bar';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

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
  const isResourcesPage = pathname.startsWith('/resources');


  return (
    <>
      {showHeaderFooter && (
        <>
          {!isResourcesPage && <NotificationBar />}
          <Header />
        </>
      )}
      <main>{children}</main>
      {showHeaderFooter && (isContactPage ? <ContactFooter /> : <Footer />)}
    </>
  );
}
