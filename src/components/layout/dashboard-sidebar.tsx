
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
  Settings,
  Users,
  Mail,
  MessageSquare,
  Ticket,
  LogOut,
  Menu,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useState, useEffect } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"


const menuItems = [
  { name: 'Home', href: '/dashboard', icon: Home },
  { name: 'My Pin', href: '/dashboard/my-pin', icon: LinkIcon },
  { name: 'Appearance', href: '/dashboard/appearance', icon: Palette },
  { name: 'Statistics', href: '/dashboard/statistics', icon: BarChart2 },
  { name: 'Orders', href: '/dashboard/orders', icon: ListOrdered, badge: 0 },
  { name: 'My Purchase', href: '/dashboard/my-purchase', icon: ShoppingBag, badge: 0 },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

const marketingTools = [
  { name: 'Affiliates', href: '/dashboard/affiliates', icon: Users },
  { name: 'E-Mail Marketing', href: '/dashboard/email-marketing', icon: Mail },
  { name: 'WhatsApp Blast', href: '/dashboard/whatsapp-blast', icon: MessageSquare },
  { name: 'Vouchers', href: '/dashboard/vouchers', icon: Ticket },
];

const SidebarContent = ({ onLinkClick }: { onLinkClick?: () => void }) => {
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
  
  const handleLinkClick = (href: string) => {
    router.push(href);
    if (onLinkClick) {
      onLinkClick();
    }
  }

  return (
     <div className="flex-1 space-y-2 overflow-y-auto">
        <p className="text-xs text-muted-foreground px-4 mb-2">MENU</p>
        <nav className="flex-1 space-y-2 px-2">
            {menuItems.map((item) => (
            <Button
                key={item.name}
                variant={pathname === item.href ? 'secondary' : 'ghost'}
                className="w-full justify-start text-sm font-medium"
                onClick={() => handleLinkClick(item.href)}
            >
                <item.icon className="h-5 w-5 mr-3" />
                <span className="flex-1">{item.name}</span>
                {item.badge !== undefined && (
                <Badge variant="destructive" className="h-5 w-5 flex items-center justify-center p-0">{item.badge}</Badge>
                )}
            </Button>
            ))}
        </nav>
        <p className="text-xs text-muted-foreground px-4 pt-4 mb-2">
          MARKETING TOOLS
        </p>
        <nav className="flex-1 space-y-2 px-2">
            {marketingTools.map((item) => (
            <Button
                key={item.name}
                variant={pathname === item.href ? 'secondary' : 'ghost'}
                className="w-full justify-start text-sm font-medium"
                onClick={() => handleLinkClick(item.href)}
            >
                <item.icon className="h-5 w-5 mr-3" />
                <span className='flex-1'>{item.name}</span>
            </Button>
            ))}
        </nav>
        <div className="pt-4 px-2">
            <Button variant="ghost" className="w-full justify-start" onClick={handleSignOut}>
            <LogOut className="h-5 w-5 mr-3" />
            Logout
            </Button>
        </div>
      </div>
  )
}

export function DashboardSidebar() {
  const [isMobile, setIsMobile] = useState(false);
  const [isSheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  if (isMobile) {
    return (
        <header className="sticky top-0 z-40 flex h-14 items-center gap-4 border-b bg-background px-4 sm:px-6">
            <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
                <SheetTrigger asChild>
                    <Button variant="outline" size="icon" className="shrink-0">
                        <Menu className="h-5 w-5" />
                        <span className="sr-only">Toggle navigation menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="flex flex-col p-0">
                    <SheetHeader className="p-4 border-b">
                        <SheetTitle className="sr-only">Dashboard Menu</SheetTitle>
                         <Link href="/" className="text-2xl font-bold text-foreground">
                            PINDVD
                          </Link>
                    </SheetHeader>
                    <SidebarContent onLinkClick={() => setSheetOpen(false)} />
                </SheetContent>
            </Sheet>
            <div className="flex-1">
                 <Link href="/" className="text-2xl font-bold text-foreground">
                    PINDVD
                </Link>
            </div>
        </header>
    )
  }


  return (
    <aside className="hidden md:flex w-64 bg-sidebar text-sidebar-foreground p-4 flex-col border-r h-screen sticky top-0">
      <div className="p-2">
        <Link href="/" className="text-3xl font-bold text-foreground">
          PINDVD
        </Link>
      </div>
      <SidebarContent />
    </aside>
  );
}
