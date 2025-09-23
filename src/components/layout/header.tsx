
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { useRouter, usePathname } from 'next/navigation';

const navItems = [
  { name: 'Explore', href: '/explore' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Service', href: '/service' },
  { name: 'Resources', href: '/resources' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Contact', href: '/contact' },
];

export function Header() {
  const [isHidden, setIsHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [user, setUser] = useState<User | null>(null);
  const [username, setUsername] = useState('');
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  const isHomePage = pathname === '/';

  useEffect(() => {
    if (!mounted) return;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 50); // a bit of threshold
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
      setLastScrollY(currentScrollY);
    };
    
    // Only apply scroll effects on the homepage
    if (isHomePage) {
        window.addEventListener('scroll', handleScroll, { passive: true });
        // Set initial state
        handleScroll();
    } else {
        // For other pages, always use the scrolled state (black header)
        setIsScrolled(true);
        setIsHidden(false);
    }

    return () => {
      if (isHomePage) {
        window.removeEventListener('scroll', handleScroll);
      }
    };
  }, [lastScrollY, mounted, isHomePage, pathname]);


  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const userDocRef = doc(db, 'users', currentUser.uid);
          const userDoc = await getDoc(userDocRef);
          if (userDoc.exists()) {
            setUsername(userDoc.data().username);
          }
        } catch (error) {
            console.error("Error fetching user data for header: ", error);
        }
      } else {
        setUsername('');
      }
    });

    return () => unsubscribe();
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      router.push('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const getInitials = (name: string) => {
    if (!name) return '';
    return name.charAt(0).toUpperCase();
  };

  const headerClasses = cn(
    'sticky top-0 z-50 w-full border-b transition-all duration-300',
    isHidden ? '-translate-y-full' : 'translate-y-0',
    isScrolled ? 'bg-black border-gray-800' : 'bg-white border-gray-200'
  );
  
  const textClasses = cn(
    "transition-colors nav-link text-xs font-medium uppercase tracking-wider",
    isScrolled ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-black'
  );
  
  const brandClasses = cn(
      "text-2xl font-bold transition-colors",
      isScrolled ? 'text-white' : 'text-black'
  );

  const navLinkInnerClasses = cn(
    "nav-link-inner",
    isScrolled ? '[&::after]:bg-white' : '[&::after]:bg-black'
  );

  const outlineButtonClasses = cn(
    "transition-colors",
    isScrolled ? 'bg-transparent text-white border-white hover:bg-white hover:text-black' : 'bg-white text-black border-gray-300 hover:bg-gray-100'
  )
  
  const welcomeTextClasses = cn(
    "hidden sm:inline-block text-sm font-medium transition-colors",
    isScrolled ? 'text-white' : 'text-black'
  );


  if (!mounted) {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-white h-16" />
    );
  }

  return (
    <header
      className={headerClasses}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-2 sm:px-3 lg:px-4">
        <div className="flex items-center space-x-8">
          <Link href="/" className={brandClasses}>
            PINDVD
          </Link>
          <nav className="hidden md:flex">
            <ul className="flex items-center space-x-6">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={textClasses}
                  >
                    <span className={navLinkInnerClasses}>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <span className={welcomeTextClasses}>
                Welcome, {username}
              </span>
              <Link href="/dashboard">
                <Button>Go to Dashboard</Button>
              </Link>
              <Button variant="ghost" onClick={handleSignOut} className={cn('transition-colors', isScrolled ? 'text-white hover:bg-white/10' : 'text-black hover:bg-black/5')}>
                Sign Out
              </Button>
            </>
          ) : (
            <>
              <Link href="/authentication">
                <Button variant="outline" className={outlineButtonClasses}>Log In</Button>
              </Link>
              <Link href="/authentication">
                <Button className="btn-gradient">Start Free Trial</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
