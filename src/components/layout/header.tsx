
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
    Music,
    Book,
    Briefcase,
    Calendar,
    Users,
    MessageCircle,
    ShoppingBag,
    Link as LinkIcon,
    FileText,
    Percent,
    Contact,
    Sheet,
    Library,
    Music2,
    Newspaper,
    Map,
    GalleryHorizontal,
    Podcast,
    Star,
    Store,
    ListMusic,
    Tv,
    Video,
    Type,
    Youtube,
    Rss,
    MoreHorizontal,
    Heart,
    Ticket,
    HelpCircle,
    Pin,
    Camera,
    Mail
} from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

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
    { name: 'Amaze', description: 'Design and sell physical products', icon: ShoppingBag },
    { name: 'Apple Music', description: 'Share ad-free music with your listeners', icon: Music },
    { name: 'Audiomack', description: 'Add an Audiomack player to your Linktree', icon: Rss },
    { name: 'Bandsintown', description: 'Drive ticket sales by listing your events', icon: Ticket },
    { name: 'Bonfire', description: 'Display and sell your custom merch', icon: Briefcase },
    { name: 'Bookings', description: 'Accept paid bookings on your Linktree', icon: Calendar },
    { name: 'Books', description: 'Promote books on your Linktree', icon: Book },
    { name: 'Calendly', description: 'Schedule bookings, right on your Linktree', icon: Calendar },
    { name: 'Cameo', description: 'Make impossible fan connections possible', icon: Star },
    { name: 'Clubhouse', description: 'Let your community in on the conversation', icon: MessageCircle },
    { name: 'Community Channels', description: 'Offer access to Slack, Discord or WhatsApp', icon: Users },
    { name: 'Community SMS', description: 'Build an SMS subscriber list', icon: MessageCircle },
    { name: 'Contact Details', description: 'Easily share downloadable contact details', icon: Contact },
    { name: 'Course', description: 'Build and sell an original online course', icon: Library },
    { name: 'Digital Products', description: 'Upload files to sell on your Linktree', icon: ShoppingBag },
    { name: 'Discount Code', description: 'Display a discount code', icon: Percent },
    { name: 'Facebook', description: 'Add Facebook videos to your Linktree', icon: Video },
    { name: 'FAQs', description: 'Share your frequently asked questions', icon: HelpCircle },
    { name: 'Form', description: 'Collect visitor contact info and messages', icon: FileText },
    { name: 'Gleam', description: 'Run campaigns to grow your audience', icon: Star },
    { name: 'GoFundMe', description: 'Promote the causes you care about most', icon: Heart },
    { name: 'Google Sheets', description: 'Sync audience data to your spreadsheet', icon: Sheet },
    { name: 'Header', description: 'Organize your links and apps', icon: MoreHorizontal },
    { name: 'Instagram', description: 'Display your posts and reels', icon: Rss },
    { name: 'Kit', description: 'Sync your contact list seamlessly', icon: LinkIcon },
    { name: 'Klaviyo', description: 'Sync your contact list seamlessly', icon: LinkIcon },
    { name: 'Laylo', description: 'Drop music, merch & tickets direct-to-fan', icon: Music2 },
    { name: 'Mailchimp', description: 'Sync your contact list seamlessly', icon: Mail },
    { name: 'Maps', description: 'Display a map on your profile', icon: Map },
    { name: 'Mobile App', description: 'Promote a mobile app & get more downloads', icon: AppWindow },
    { name: 'Music', description: 'Share music and get more streams', icon: ListMusic },
    { name: 'NFT Gallery', description: 'Showcase NFTs you own on your Linktree', icon: GalleryHorizontal },
    { name: 'OpenSea', description: 'Showcase NFTs on your Linktree', icon: Store },
    { name: 'PDF display', description: 'Upload a PDF to share with your visitors', icon: FileText },
    { name: 'Pinterest', description: 'Showcase Pins, boards and more', icon: Pin },
    { name: 'Podcasts', description: 'Get more podcast listeners and subscribers', icon: Podcast },
    { name: 'Reddit', description: 'Showcase your Reddit profile', icon: Rss },
    { name: 'Reviews', description: 'Showcase your Google reviews', icon: Star },
    { name: 'Seated', description: 'Drive ticket sales by listing your events', icon: Ticket },
    { name: 'SendOwl', description: 'Sell digital products on your Linktree', icon: ShoppingBag },
    { name: 'Shopify', description: 'Display your products to boost sales', icon: Store },
    { name: 'Snapchat', description: 'Promote your Public Profile', icon: Camera },
    { name: 'SoundCloud', description: 'Get your music heard on SoundCloud', icon: Music },
    { name: 'Spotify', description: 'Share your latest or favorite music', icon: ListMusic },
    { name: 'Text', description: 'Display text and an optional button.', icon: Type },
    { name: 'Threads', description: 'Display your latest Threads posts', icon: Newspaper },
    { name: 'TikTok', description: 'Share your TikToks on your Linktree', icon: Rss },
    { name: 'TikTok Video', description: 'Share a TikTok video on your Linktree', icon: Video },
    { name: 'Tour and Events', description: 'Drive ticket sales by listing your events', icon: Ticket },
    { name: 'Twitch', description: 'Get more stream viewers and engagement', icon: Tv },
    { name: 'Typeform', description: 'Get answers with surveys, forms and more', icon: FileText },
    { name: 'UMG Signup', description: 'UMG artist signup link', icon: Music2 },
    { name: 'Video', description: 'Add videos right to your Linktree', icon: Video },
    { name: 'Vimeo', description: 'Add Vimeo videos to your Linktree', icon: Video },
    { name: 'X', description: 'Showcase your posts and X feed', icon: Rss },
    { name: 'YouTube', description: 'Share YouTube videos on your Linktree', icon: Youtube },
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
                                        const Icon = item.icon;
                                        return (
                                            <div key={item.name} className="flex items-start p-2 rounded-lg cursor-pointer">
                                                <div className={cn("p-2 rounded-lg mr-3", isScrolled ? 'bg-gray-800/50 text-gray-300' : 'bg-gray-100 text-gray-600')}>
                                                    <Icon className="h-5 w-5" />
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
