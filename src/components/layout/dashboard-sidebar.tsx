
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Home,
  Link as LinkIcon,
  Palette,
  BarChart2,
  ListOrdered,
  ShoppingBag,
  BookOpen,
  Settings,
  Users,
  Mail,
  MessageSquare,
  Repeat,
  Ticket,
  LogOut,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';

const menuItems = [
  { name: 'Home', href: '/dashboard', icon: Home },
  { name: 'My Pin', href: '/dashboard/my-pin', icon: LinkIcon },
  { name: 'Appearance', href: '/dashboard/appearance', icon: Palette },
  { name: 'Statistics', href: '/dashboard/statistics', icon: BarChart2 },
  { name: 'Orders', href: '/dashboard/orders', icon: ListOrdered, badge: 0 },
  { name: 'My Purchase', href: '/dashboard/my-purchase', icon: ShoppingBag, badge: 0 },
  { name: 'Tutorials', href: '/dashboard/tutorials', icon: BookOpen },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

const marketingTools = [
  { name: 'Affiliates', href: '/dashboard/affiliates', icon: Users },
  { name: 'E-Mail Marketing', href: '/dashboard/email-marketing', icon: Mail },
  { name: 'WhatsApp Blast', href: '/dashboard/whatsapp-blast', icon: MessageSquare },
  { name: 'Vouchers', href: '/dashboard/vouchers', icon: Ticket },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      router.push('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <aside className="w-64 bg-sidebar text-sidebar-foreground p-4 flex-col border-r h-screen sticky top-0 flex">
      <Link href="/" className="text-3xl font-bold mb-8 text-primary">
        PINDVD
      </Link>
      <nav className="flex-1 space-y-2 overflow-y-auto">
        <p className="text-xs text-muted-foreground px-4 mb-2">MENU</p>
        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              'flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-transform ease-in-out duration-200',
              pathname === item.href
                ? 'bg-sidebar-active text-sidebar-active-foreground shadow-sm'
                : 'hover:bg-sidebar-hover hover:text-sidebar-hover-foreground hover:translate-x-1'
            )}
          >
            <item.icon className="h-5 w-5 mr-3" />
            <span className="flex-1">{item.name}</span>
            {item.badge !== undefined && (
              <Badge variant="destructive" className="h-5 w-5 flex items-center justify-center p-0">{item.badge}</Badge>
            )}
          </Link>
        ))}
        <p className="text-xs text-muted-foreground px-4 mt-6 mb-2">
          MARKETING TOOLS
        </p>
        {marketingTools.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              'flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-transform ease-in-out duration-200',
              pathname === item.href
                ? 'bg-sidebar-active text-sidebar-active-foreground shadow-sm'
                : 'hover:bg-sidebar-hover hover:text-sidebar-hover-foreground hover:translate-x-1'
            )}
          >
            <item.icon className="h-5 w-5 mr-3" />
            <span className='flex-1'>{item.name}</span>
            {item.beta && <Badge variant="secondary">Beta</Badge>}
          </Link>
        ))}
      </nav>
      <div className="mt-auto">
        <Button variant="ghost" className="w-full justify-start" onClick={handleSignOut}>
          <LogOut className="h-5 w-5 mr-3" />
          Logout
        </Button>
      </div>
    </aside>
  );
}
