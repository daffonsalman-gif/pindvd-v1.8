
"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { useRouter, usePathname } from 'next/navigation';
import { ChevronDown, Search, AppWindow, Puzzle, User as UserIcon, Code, LayoutTemplate, PenTool } from 'lucide-react';

const navItems = [
  // Explore is now handled separately
  { name: 'Pricing', href: '/pricing' },
  { name: 'Service', href: '/service' },
  { name: 'Resources', href: '/resources' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Contact', href: '/contact' },
];

const exploreTabs = [
    { name: 'Browse', icon: Search },
    { name: 'Link Apps', icon: AppWindow },
    { name: 'Integration', icon: Puzzle },
];

const suggestedItems = [
    { name: 'Creator Profiles', description: 'Discover top creators', icon: UserIcon, href: '/explore/creators' },
    { name: 'App Integrations', description: 'Browse apps and integrations', icon: Code, href: '/explore/apps' },
    { name: 'Page Templates', description: 'Get started with templates', icon: LayoutTemplate, href: '/explore/templates' },
    { name: 'Design Inspiration', description: 'See what others are making', icon: PenTool, href: '/explore/examples' },
]

export function Header() {
  const [isHidden, setIsHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [user, setUser] = useState<User | null>(null);
  const [username, setUsername] = useState('');
  const [mounted, setMounted] = useState(false);
  const [isExploreMenuOpen, setIsExploreMenuOpen] = useState(false);
  const [activeExploreTab, setActiveExploreTab] = useState('Browse');
  const router = useRouter();
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);


  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 50);

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Set initial state
    handleScroll();
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY, mounted]);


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
  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsExploreMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [headerRef]);
  
  useEffect(() => {
    // Close explore menu on route change
    setIsExploreMenuOpen(false);
  }, [pathname]);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      router.push('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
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
      ref={headerRef}
      className={headerClasses}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-2 sm:px-3 lg:px-4">
        <div className="flex items-center space-x-8">
          <Link href="/" className={brandClasses}>
            PINDVD
          </Link>
          <nav className="hidden md:flex">
            <ul className="flex items-center space-x-6">
               <li>
                  <button onClick={() => setIsExploreMenuOpen(!isExploreMenuOpen)} className={cn(textClasses, 'flex items-center gap-1')}>
                    <span className={navLinkInnerClasses}>Explore</span>
                    <ChevronDown className={cn('h-4 w-4 transition-transform', isExploreMenuOpen && 'rotate-180')} />
                  </button>
               </li>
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
       <div className={cn(
            'absolute top-full left-0 w-full overflow-hidden transition-all duration-300 ease-in-out',
            isScrolled ? 'bg-black' : 'bg-white',
            isExploreMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          )}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
             <div className="flex">
                <aside className="w-1/4 pr-8">
                    <nav className="flex flex-col space-y-1">
                        {exploreTabs.map((tab) => (
                            <Button
                                key={tab.name}
                                variant="ghost"
                                className={cn(
                                    "w-full justify-start items-center text-base",
                                    activeExploreTab === tab.name ? (isScrolled ? 'bg-gray-800 text-white' : 'bg-gray-100 text-black font-semibold') : (isScrolled ? 'text-gray-400 hover:bg-gray-800 hover:text-white' : 'text-gray-500 hover:bg-gray-100'),
                                    isScrolled ? '' : ''
                                )}
                                onClick={() => setActiveExploreTab(tab.name)}
                            >
                                <tab.icon className="h-5 w-5 mr-3" />
                                <span>{tab.name}</span>
                            </Button>
                        ))}
                    </nav>
                </aside>
                <main className="w-3/4 pl-8 border-l">
                     {activeExploreTab === 'Browse' && (
                        <div>
                            <h3 className={cn("text-lg font-semibold mb-4", isScrolled ? 'text-white' : 'text-black')}>Browse</h3>
                            <div className="grid grid-cols-2 gap-4">
                                {suggestedItems.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <Link href={item.href} key={item.name}>
                                            <div className={cn("flex items-center p-4 rounded-lg cursor-pointer transition-colors", isScrolled ? 'bg-gray-900/50 hover:bg-gray-800' : 'bg-gray-50 hover:bg-gray-100')}>
                                                <div className={cn("p-2 rounded-lg mr-4", isScrolled ? 'bg-green-900/50 text-green-400' : 'bg-green-100 text-green-600')}>
                                                    <Icon className="h-6 w-6" />
                                                </div>
                                                <div>
                                                    <p className={cn("font-semibold", isScrolled ? 'text-white' : 'text-black')}>{item.name}</p>
                                                    <p className={cn("text-sm", isScrolled ? 'text-gray-400' : 'text-muted-foreground')}>{item.description}</p>
                                                </div>
                                            </div>
                                        </Link>
                                    )
                                })}
                            </div>
                        </div>
                    )}
                    {activeExploreTab === 'Link Apps' && (
                        <div className={cn("flex items-center justify-center h-full", isScrolled ? 'text-gray-400' : 'text-muted-foreground')}>
                            <p>Content for {activeExploreTab}</p>
                        </div>
                    )}
                    {activeExploreTab === 'Integration' && (
                        <div className={cn("flex items-center justify-center h-full", isScrolled ? 'text-gray-400' : 'text-muted-foreground')}>
                            <p>Content for {activeExploreTab}</p>
                        </div>
                    )}
                </main>
             </div>
          </div>
        </div>
    </header>
  );
}
