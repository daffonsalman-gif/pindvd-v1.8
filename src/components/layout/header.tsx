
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
    Mail,
    Ticket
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
    { name: 'WhatsApp', description: "A messaging app that's one of the most popular social networking apps.", icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'Pinterest', description: 'A visual search engine that allows users to discover ideas and share them with...', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/0/08/Pinterest-logo.png" alt="Pinterest" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'X (formerly Twitter)', description: 'A microblogging and social networking service that allows users to post and...', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="currentColor" className="w-full h-full object-contain"><path d="M9.237 6.522L14.733 0h-1.32L8.69 5.566L4.312 0H0l5.822 8.422L0 14.975h1.32l4.828-5.96L10.742 15h4.312L9.237 6.522zM7.435 8.16l-0.55-0.785L2.09 1.05h2.03l3.78 4.675l0.55 0.785l4.99 7.03h-2.03L7.435 8.16z"></path></svg> },
    { name: 'QQ', description: 'A Chinese social media platform that offers instant messaging, video calls,...', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/e/e3/Tencent_QQ.svg" alt="QQ" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'Threads', description: 'A platform that combines messaging with project management features. It...', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16" className="w-full h-full object-contain"><path d="M5.56.096c.21.002.34.02.45.047.11.026.21.063.3.11.09.048.17.107.24.18.06.06.11.13.15.2.04.07.07.15.09.24.02.09.04.2.04.34 0 .14-.02.25-.04.34-.02.09-.05.17-.09.24-.04.07-.09.14-.15.2-.07.07-.15.13-.24.18-.09.05-.19.08-.3.11-.11.03-.24.05-.45.05-.21 0-.34-.02-.45-.05-.11-.02-.21-.06-.3-.11-.09-.04-.17-.1-.24-.18-.06-.07-.11-.14-.15-.2-.04-.07-.07-.15-.09-.24-.02-.09-.04-.2-.04-.34s.02-.25.04-.34c.02-.09.05-.17.09-.24.04-.07.09-.14.15-.2.07-.07.15-.13.24-.18.09.05-.19.08-.3.11-.11-.02.24-.04.45-.04zM8.704 6.22c.21 0 .34.02.45.05.11.02.21.06.3.1.09.05.17.11.24.18.06.07.11.14.15.21.04.07.07.16.09.25.02.09.04.21.04.35 0 .14-.02.26-.04.35-.02.09-.05.18-.09.25-.04.07-.09.14-.15.21-.07.07-.15.13-.24.18-.09.05-.19.08-.3.11-.11.02-.24.04-.45.04-.21 0-.34-.02-.45-.04-.11-.03-.21-.06-.3-.11-.09-.05-.17-.1-.24-.18-.06-.07-.11-.14-.15-.21-.04-.07-.07-.16-.09-.25-.02-.09-.04-.21-.04-.35s.02-.26.04-.35c.02-.09.05-.18.09-.25.04-.07.09-.14.15-.21.07-.07-.15-.13.24-.18.09-.04.19-.08.3-.1.11-.03.24-.05.45-.05zm-3.21 4.79c.2 0 .33.02.43.05.1.02.19.06.27.1.08.05.15.1.21.17s.11.14.14.21c.03.07.06.14.07.23.02.09.03.19.03.31 0 .12-.01.22-.03.31-.02.09-.04.16-.07.23-.03.07-.07.13-.14.21-.07.07-.13.12-.21.17-.08.04-.17.08-.27.1-.1.03-.22.05-.43.05-.2 0-.33-.02-.43-.05-.1-.02-.19-.06-.27-.1-.08-.05-.15-.1-.21-.17-.06-.07-.11-.14-.14-.21-.03-.07-.06-.14-.07-.23-.02-.09-.03-.19-.03-.31 0-.12.01-.22.03.31.02-.09.04-.16.07-.23.03.07.07-.13.14-.21.06-.07.13-.12.21-.17.08-.04.17-.08.27-.1.11-.03.23-.05.43-.05z"></path><path fillRule="evenodd" d="M8 15.75c-1.53 0-2.9-.3-4.08-.88-.54-.26-.81-.84-.55-1.38.25-.54.83-.81 1.38-.55 1.05.5 2.26.76 3.51.76 1.15 0 2.22-.2 3.16-.6.4-.17.85.04 1.02.44.17.4-.04.85-.44 1.02A6.5 6.5 0 018 15.75zM2.14 3.86a.75.75 0 00-1.02.44c-.17.4-.05.85.44 1.02.73.32 1.54.52 2.41.6.4-.17.85.04 1.02.44.17.4-.04.85-.44 1.02a4.4 4.4 0 01-2.58-.65A2.25 2.25 0 00.95 8c0 .9.6 1.68 1.44 2.06.47.22.65.79.43 1.25a.75.75 0 00-1.25.43c-1.25-.6-2.07-1.84-2.07-3.24 0-1.3.69-2.47 1.74-3.15.52-.33 1.13-.53 1.8-.6.55-.05 1.12-.04 1.7.04.4.05.7.4.65.8a.75.75 0 01-.8.66c-.48-.07-1.04-.1-1.56-.05zM13.86 3.86c-.55.06-1.1.1-1.56.05a.75.75 0 01-.8-.66c-.05-.4.25-.75.65-.8 1.05-.13 2.15-.05 3.18.23.52-.33 1.13-.53 1.8-.6.55-.05 1.12-.04 1.7.04.4.05.7.4.65.8a.75.75 0 01-.8.2-5.53 0 01-1.55.23c.87.5 1.43 1.34 1.43 2.31 0 1.4-1.12 2.54-2.5 2.54a.75.75 0 010-1.5c.69 0 1.25-.56 1.25-1.25S13.44 8 12.75 8a2.25 2.25 0 00-2.25 2.25.75.75 0 01-1.5 0C9 8.56 10.57 7 12.5 7c.87 0 1.66.31 2.27.84.4-.17.85.04 1.02.44.17.4-.04.85-.44 1.02a4.5 4.5 0 01-1.45.2z"></path></svg> },
    { name: 'Weibo', description: 'One of the most popular social media platforms in China. It is a microbloggin...', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/e/e5/Sina_Weibo_logo.svg" alt="Weibo" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'Kuaishou', description: 'A leading social media platform that combines short videos, live streaming,...', icon: <Image src="https://upload.wikimedia.org/wikipedia/en/1/13/Kuaishou-logo.svg" alt="Kuaishou" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'Twitch', description: 'A live-streaming platform that allows users to watch live gameplay, interact...', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/d/d3/Twitch_Glitch_Logo_Purple.svg" alt="Twitch" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'Discord', description: 'A messaging and social networking app that allows users to communicate with...', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/b/b7/Discord_logo_wordmark.svg" alt="Discord" width={24} height={24} className="w-full h-full object-contain" /> },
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

    