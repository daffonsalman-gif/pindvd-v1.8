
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
import { 
    ChevronDown, 
    Search, 
    AppWindow, 
    Puzzle, 
    MessageCircle,
    HelpCircle,
    Pin,
    Camera,
    Mail
} from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import Image from 'next/image';

const navItems = [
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

const browseItems = [
    { name: 'TikTok', description: 'One of the most popular social media platforms globally, with over 1 billion users.', icon: <Image src="https://upload.wikimedia.org/wikipedia/en/a/a9/TikTok_logo.svg" alt="TikTok" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'Instagram', description: 'One of the most popular social media platforms, with over 1 billion users.', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" alt="Instagram" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'Snapchat', description: 'A visual platform that allows users to share photos and videos that disappear.', icon: <Image src="https://upload.wikimedia.org/wikipedia/en/c/c4/Snapchat_logo.svg" alt="Snapchat" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'Facebook', description: "The world's largest social media platform, with over 2.8 billion active users.", icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/c/cd/Facebook_logo_%28square%29.png" alt="Facebook" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'LinkedIn', description: 'A social media platform for professionals, designed to connect and network.', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png" alt="LinkedIn" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'YouTube', description: 'A social media platform that allows users to upload, share, and interact with videos.', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg" alt="YouTube" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'Reddit', description: 'A community-driven platform that allows users to share content and discuss topics.', icon: <Image src="https://upload.wikimedia.org/wikipedia/en/b/bd/Reddit_Logo_Icon.svg" alt="Reddit" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'Telegram', description: 'A cross-platform messaging app that combines features from WhatsApp and more.', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg" alt="Telegram" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'WeChat', description: 'A messaging app that combines social media, mobile payments, and mini-programs.', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/a/ae/WeChat_logo.svg" alt="WeChat" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'WhatsApp', description: 'A free messaging app that allows users to send text and voice messages.', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" width={24} height={24} className="w-full h-full object-contain" /> },
];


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
            isExploreMenuOpen ? 'max-h-[32rem] opacity-100' : 'max-h-0 opacity-0'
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
                            <ScrollArea className="h-96">
                                <div className="grid grid-cols-3 gap-4">
                                    {browseItems.map((item) => {
                                        return (
                                            <div key={item.name} className="flex items-start p-2 rounded-lg cursor-pointer">
                                                <div className={cn("rounded-lg mr-3 flex items-center justify-center h-10 w-10", isScrolled ? 'bg-gray-800/50 text-gray-300' : 'bg-gray-100 text-gray-600')}>
                                                    {item.icon}
                                                </div>
                                                <div>
                                                    <p className={cn("font-semibold text-sm", isScrolled ? 'text-white' : 'text-black')}>{item.name}</p>
                                                    <p className={cn("text-xs", isScrolled ? 'text-gray-400' : 'text-muted-foreground')}>{item.description}</p>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </ScrollArea>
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

    