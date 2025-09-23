
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Overview', href: '/resources' },
  { name: 'Career Guides', href: '/resources/career-guides' },
  { name: 'Commissioned Projects', href: '/resources/commissioned-projects' },
  { name: 'Creative Apprenticeship', href: '/resources/creative-apprenticeship' },
];

export function ResourcesHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-16 z-40 w-full border-b bg-background">
      <div className="container mx-auto flex h-14 max-w-7xl items-center justify-start px-4 sm:px-6 lg:px-8">
        <nav>
          <ul className="flex items-center space-x-2">
            {navItems.map((item) => (
              <li key={item.name}>
                <Button
                  asChild
                  variant={pathname === item.href ? 'default' : 'ghost'}
                  className={cn(
                    'text-sm font-medium',
                    pathname === item.href
                      ? 'bg-foreground text-background'
                      : 'text-muted-foreground'
                  )}
                >
                  <Link href={item.href}>{item.name}</Link>
                </Button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
