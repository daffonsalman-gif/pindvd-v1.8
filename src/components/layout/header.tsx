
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
    Menu,
    ChevronLeft
} from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import Image from 'next/image';
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const navItems = [
  { name: 'Pricing', href: '/pricing' },
  { name: 'Service', href: '/service' },
  { name: 'Resources', href: '/resources' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Contact', href: '/contact' },
];

const exploreTabs = [
    { name: 'Browse', icon: Search, href: '/explore' },
    { name: 'Link Apps', icon: AppWindow, href: '#' },
    { name: 'Integration', icon: Puzzle, href: '#' },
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
    { name: 'X (formerly Twitter)', description: 'A microblogging and social networking service that allows users to post and...', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="currentColor" className="w-full h-full object-contain p-1"><path d="M9.237 6.522L14.733 0h-1.32L8.69 5.566L4.312 0H0l5.822 8.422L0 14.975h1.32l4.828-5.96L10.742 15h4.312L9.237 6.522zM7.435 8.16l-0.55-0.785L2.09 1.05h2.03l3.78 4.675l0.55 0.785l4.99 7.03h-2.03L7.435 8.16z"></path></svg> },
    { name: 'QQ', description: 'A Chinese social media platform that offers instant messaging, video calls,...', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/e/e3/Tencent_QQ.svg" alt="QQ" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'Weibo', description: 'One of the most popular social media platforms in China. It is a microbloggin...', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/e/e5/Sina_Weibo_logo.svg" alt="Weibo" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'Kuaishou', description: 'A leading social media platform that combines short videos, live streaming,...', icon: <Image src="https://upload.wikimedia.org/wikipedia/en/1/13/Kuaishou-logo.svg" alt="Kuaishou" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'Twitch', description: 'A live-streaming platform that allows users to watch live gameplay, interact...', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/d/d3/Twitch_Glitch_Logo_Purple.svg" alt="Twitch" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'Discord', description: 'A messaging and social networking app that allows users to communicate with...', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/b/b7/Discord_logo_wordmark.svg" alt="Discord" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'Mastodon', description: 'A decentralized, open-source platform with a focus on user privacy and control.', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/6/6a/Mastodon_logo.svg" alt="Mastodon" width={24} height={24} className="w-full h-full object-contain p-1" /> },
    { name: 'Tumblr', description: 'A microblogging and social networking platform that allows users to share...', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/4/43/Tumblr.svg" alt="Tumblr" width={24} height={24} className="w-full h-full object-contain p-1" /> },
    { name: 'Flickr', description: 'A popular platform for sharing photos and videos. It is popular among...', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/e/e3/Flickr_logo.svg" alt="Flickr" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'LINE', description: 'A Japanese messaging app that combines messaging with e-commerc...', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/4/41/LINE_logo.svg" alt="LINE" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'Douyin', description: 'One of the most popular short-form video content-sharing platforms in...', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/e/e3/Tencent_QQ.svg" alt="Douyin" width={24} height={24} className="w-full h-full object-contain" /> },
    { name: 'Messenger', description: 'A messaging app integrated with Facebook that allows users to send...', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/b/be/Facebook_Messenger_logo_2020.svg" alt="Messenger" width={24} height={24} className="w-full h-full object-contain" /> },
];

type MobileSubView = 'browse' | 'apps' | 'integrations' | null;

export function Header() {
  const [isHidden, setIsHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [user, setUser] = useState<User | null>(null);
  const [username, setUsername] = useState('');
  const [mounted, setMounted] = useState(false);
  const [isExploreMenuOpen, setIsExploreMenuOpen] = useState(false);
  const [activeExploreTab, setActiveExploreTab] = useState('Browse');
  const [mobileSubView, setMobileSubView] = useState<MobileSubView>(null);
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
    setMobileSubView(null);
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
    isScrolled ? 'bg-transparent text-white border-white hover:bg-white hover:text-black' : 'bg-white text-black border-gray-300 hover:bg-black hover:text-white'
  )
  
  const welcomeTextClasses = cn(
    "hidden sm:inline-block text-sm font-medium transition-colors",
    isScrolled ? 'text-white' : 'text-black'
  );

  const mobileNavClasses = cn(
    "flex flex-col p-0 w-full",
    isScrolled ? "bg-black border-gray-800 text-white" : "bg-white border-gray-200 text-black"
  );
  
  const mobileHeaderClasses = cn("p-4 border-b", isScrolled ? "border-gray-800" : "border-gray-200");

  if (!mounted) {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-white h-16" />
    );
  }

  const renderMobileSubView = () => {
    let title = '';
    let content;

    switch (mobileSubView) {
        case 'browse':
            title = 'Browse';
            content = (
                <ScrollArea className="h-full">
                    <div className="grid grid-cols-1 gap-4">
                        {browseItems.map((item) => (
                            <div key={item.name} className="flex items-start p-2 rounded-lg cursor-pointer">
                                <div className={cn("rounded-lg mr-3 flex items-center justify-center h-10 w-10", isScrolled ? 'bg-gray-800/50 text-gray-300' : 'bg-gray-100 text-gray-600')}>
                                    {item.icon}
                                </div>
                                <div>
                                    <p className={cn("font-semibold text-sm", isScrolled ? 'text-white' : 'text-black')}>{item.name}</p>
                                    <p className={cn("text-xs", isScrolled ? 'text-gray-400' : 'text-muted-foreground')}>{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            );
            break;
        case 'apps':
            title = 'Link Apps';
            content = <p className={isScrolled ? 'text-gray-400' : 'text-muted-foreground'}>Content for Link Apps...</p>;
            break;
        case 'integrations':
            title = 'Integrations';
            content = <p className={isScrolled ? 'text-gray-400' : 'text-muted-foreground'}>Content for Integrations...</p>;
            break;
        default:
            return null;
    }

    return (
        <div className={cn(
            "absolute inset-0 z-10 flex flex-col transition-transform duration-300",
            mobileNavClasses,
            mobileSubView ? 'translate-x-0' : 'translate-x-full'
        )}>
             <SheetHeader className={cn(mobileHeaderClasses, "flex flex-row items-center")}>
                <Button variant="ghost" size="icon" onClick={() => setMobileSubView(null)} className={cn(isScrolled ? "text-white hover:bg-white/10" : "text-black hover:bg-black/5")}>
                    <ChevronLeft className="h-6 w-6" />
                </Button>
                <SheetTitle className="text-lg">{title}</SheetTitle>
            </SheetHeader>
            <div className="p-4 flex-1 overflow-y-auto">{content}</div>
        </div>
    );
  }

  return (
    <header
      ref={headerRef}
      className={headerClasses}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
            <Sheet onOpenChange={(open) => !open && setMobileSubView(null)}>
                <SheetTrigger asChild>
                    <Button variant="outline" size="icon" className={cn(
                        "shrink-0 md:hidden bg-transparent",
                        isScrolled 
                            ? "border-gray-700 text-white hover:bg-white hover:text-black" 
                            : "border-gray-300 text-black hover:bg-black hover:text-white"
                    )}>
                        <Menu className="h-5 w-5" />
                        <span className="sr-only">Toggle navigation menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className={mobileNavClasses}>
                    <SheetHeader className={mobileHeaderClasses}>
                         <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                         <Link href="/" className={brandClasses}>
                              PINDVD
                          </Link>
                    </SheetHeader>
                    <div className="relative flex-1 overflow-hidden">
                        <div className={cn("absolute inset-0 transition-transform duration-500 ease-in-out", mobileSubView ? '-translate-x-full' : 'translate-x-0')}>
                            <ScrollArea className="h-full">
                               <nav className="flex flex-col gap-y-4 p-4">
                                    <Accordion type="single" collapsible className="w-full">
                                        <AccordionItem value="explore" className="border-b-0">
                                            <AccordionTrigger className="text-lg font-medium hover:no-underline py-2">Explore</AccordionTrigger>
                                            <AccordionContent className="pl-4">
                                                <ul className="flex flex-col gap-y-2 pt-2">
                                                    <li>
                                                        <button onClick={() => setMobileSubView('browse')} className="flex items-center gap-3 text-base font-normal text-muted-foreground w-full">
                                                            <Search className="h-5 w-5" />
                                                            Browse
                                                        </button>
                                                    </li>
                                                    <li>
                                                        <button onClick={() => setMobileSubView('apps')} className="flex items-center gap-3 text-base font-normal text-muted-foreground w-full">
                                                            <AppWindow className="h-5 w-5" />
                                                            Link Apps
                                                        </button>
                                                    </li>
                                                    <li>
                                                         <button onClick={() => setMobileSubView('integrations')} className="flex items-center gap-3 text-base font-normal text-muted-foreground w-full">
                                                            <Puzzle className="h-5 w-5" />
                                                            Integration
                                                        </button>
                                                    </li>
                                                </ul>
                                            </AccordionContent>
                                        </AccordionItem>
                                    </Accordion>
                                    <ul className="flex flex-col gap-y-4">
                                        {navItems.map((item) => (
                                            <li key={`mobile-${item.name}`}>
                                            <SheetClose asChild>
                                                <Link
                                                    href={item.href}
                                                    className="text-lg font-medium"
                                                >
                                                    {item.name}
                                                </Link>
                                            </SheetClose>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="flex flex-col gap-y-4 pt-4 border-t">
                                        {user ? (
                                            <>
                                            <SheetClose asChild>
                                                <Link href="/dashboard">
                                                    <Button className="w-full">Go to Dashboard</Button>
                                                </Link>
                                            </SheetClose>
                                            <Button variant="ghost" onClick={handleSignOut} className="w-full">
                                                Sign Out
                                            </Button>
                                            </>
                                        ) : (
                                            <>
                                            <SheetClose asChild>
                                                <Link href="/authentication">
                                                    <Button variant="outline" className={cn("w-full", outlineButtonClasses)}>Log In</Button>
                                                </Link>
                                            </SheetClose>
                                            <SheetClose asChild>
                                                <Link href="/authentication">
                                                    <Button className="w-full btn-gradient">Start Free Trial</Button>
                                                </Link>
                                            </SheetClose>
                                            </>
                                        )}
                                    </div>
                                </nav>
                            </ScrollArea>
                        </div>
                        {renderMobileSubView()}
                    </div>
                </SheetContent>
            </Sheet>
          <Link href="/" className={cn(brandClasses, "md:mr-4")}>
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
        <div className="hidden md:flex items-center space-x-4">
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

    