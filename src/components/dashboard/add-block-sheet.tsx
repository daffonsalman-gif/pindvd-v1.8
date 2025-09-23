

'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Lightbulb,
  Store,
  Heart,
  PlaySquare,
  User,
  Calendar,
  Type,
  Ellipsis,
  Search,
  Grid3x3,
  Link as LinkIcon,
  Image as ImageIcon,
  BookOpen,
  ShoppingBag,
  GraduationCap,
  Gift,
  Contact as ContactIcon,
  Box,
  Ticket,
  Star,
  Users,
  ChevronRight,
  FileText,
  MessageSquareText,
  Mail,
  MessagesSquare,
} from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Skeleton } from '../ui/skeleton';
import * as Subclasses from '@/lib/models/subclass';
import { Badge } from '../ui/badge';

interface AddBlockSheetProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onAddBlock: (blockType: string) => void;
  mostUsedBlocks: string[];
}

interface BlockCategory {
    id: string;
    name: string;
    icon: React.ReactNode;
}

const iconMap: Record<string, React.ReactNode> = {
    Suggested: <Lightbulb className="h-5 w-5" />,
    Basic: <Grid3x3 className="h-5 w-5" />,
    Monetization: <Store className="h-5 w-5" />,
    'Social Media': <Heart className="h-5 w-5" />,
    Media: <PlaySquare className="h-5 w-5" />,
    Contact: <User className="h-5 w-5" />,
    Events: <Calendar className="h-5 w-5" />,
    Text: <Type className="h-5 w-5" />,
    'View all': <Ellipsis className="h-5 w-5" />,
};

const blockDisplayMap: Record<string, { icon: React.ReactNode, name: string, description: string }> = {
    'TextBlock': { icon: <Type className="h-6 w-6 text-foreground" />, name: 'Text', description: 'Add headlines and descriptions' },
    'LinkBlock': { icon: <LinkIcon className="h-6 w-6 text-foreground" />, name: 'Link', description: 'Add a link shortcut' },
    'ImageBlock': { icon: <ImageIcon className="h-6 w-6 text-foreground" />, name: 'Image', description: 'Add images' },
    'SocialConnectBlock': { icon: <Heart className="h-6 w-6 text-foreground" />, name: 'Social Connect', description: 'Link to your social profiles' },
    'VideoBlock': { icon: <PlaySquare className="h-6 w-6 text-foreground" />, name: 'Video', description: 'Embed a video' },
};
  
const availableBlocks = Object.keys(Subclasses)
    .filter(key => key.endsWith('Block') && blockDisplayMap[key])
    .map(key => {
        const blockInfo = blockDisplayMap[key];
        const instance = new (Subclasses as any)[key]({});
        return {
            name: blockInfo?.name || key.replace('Block', ''),
            icon: blockInfo?.icon || <Grid3x3 className="h-6 w-6" />,
            type: instance.type,
            category: instance.category,
            description: blockInfo?.description || 'A standard block',
        };
});

const suggestedSocialBlocks = [
    { type: 'instagram', name: 'Instagram', description: 'Display your posts and reels', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" alt="Instagram" width={24} height={24} /> },
    { type: 'tiktok', name: 'TikTok', description: 'Share your TikToks on your Linktree', icon: <Image src="https://upload.wikimedia.org/wikipedia/en/a/a9/TikTok_logo.svg" alt="TikTok" width={24} height={24} /> },
    { type: 'youtube', name: 'YouTube', description: 'Share YouTube videos on your Linktree', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg" alt="YouTube" width={24} height={24} /> },
    { type: 'spotify', name: 'Spotify', description: 'Share your latest or favorite music', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg" alt="Spotify" width={24} height={24} /> },
];

const socialBlocks = [
    { type: 'instagram', name: 'Instagram', description: 'Display up to six of your Instagram posts and reels, right on your L...', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" alt="Instagram" width={24} height={24} /> },
    { type: 'tiktok', name: 'TikTok', description: 'Share your TikToks directly on your Linktree to gain exposure and ...', icon: <Image src="https://upload.wikimedia.org/wikipedia/en/a/a9/TikTok_logo.svg" alt="TikTok" width={24} height={24} /> },
    { type: 'tiktokProfile', name: 'TikTok Profile', description: 'Share TikTok profiles with your audience. Perfect for content creat...', icon: <Image src="https://upload.wikimedia.org/wikipedia/en/a/a9/TikTok_logo.svg" alt="TikTok" width={24} height={24} /> },
    { type: 'x', name: 'X', description: 'Use X app to select your own (or your favorite) posts to display on...', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="black" className="rounded-full"><path d="M9.237 6.522L14.733 0h-1.32L8.69 5.566L4.312 0H0l5.822 8.422L0 14.975h1.32l4.828-5.96L10.742 15h4.312L9.237 6.522zM7.435 8.16l-0.55-0.785L2.09 1.05h2.03l3.78 4.675l0.55 0.785l4.99 7.03h-2.03L7.435 8.16z"></path></svg> },
    { type: 'threads', name: 'Threads', description: 'Driving your audience to follow you on Threads just got easier, Sel...', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="black" viewBox="0 0 16 16"><path d="M5.56.096c.21.002.34.02.45.047.11.026.21.063.3.11.09.048.17.107.24.18.06.06.11.13.15.2.04.07.07.15.09.24.02.09.04.2.04.34 0 .14-.02.25-.04.34-.02.09-.05.17-.09.24-.04.07-.09.14-.15.2-.07.07-.15.13-.24.18-.09.05-.19.08-.3.11-.11.03-.24.05-.45.05-.21 0-.34-.02-.45-.05-.11-.02-.21-.06-.3-.11-.09-.04-.17-.1-.24-.18-.06-.06-.11-.13-.15-.2-.04-.07-.07-.15-.09-.24-.02-.09-.04-.2-.04-.34s.02-.25.04-.34c.02-.09.05-.17.09-.24.04-.07.09-.14.15-.2.07-.07.15-.13.24-.18.09-.05.19-.08.3-.11.11-.02.24-.04.45-.04zM8.704 6.22c.21 0 .34.02.45.05.11.02.21.06.3.1.09.05.17.11.24.18.06.07.11.14.15.21.04.07.07.16.09.25.02.09.04.21.04.35 0 .14-.02.26-.04.35-.02.09-.05.18-.09.25-.04.07-.09.14-.15.21-.07.07-.15.13-.24.18-.09.05-.19.08-.3.11-.11.02-.24.04-.45.04-.21 0-.34-.02-.45-.04-.11-.03-.21-.06-.3-.11-.09-.05-.17-.1-.24-.18-.06-.07-.11-.14-.15-.21-.04-.07-.07-.16-.09-.25-.02-.09-.04-.21-.04-.35s.02-.26.04-.35c.02-.09.05-.18.09-.25.04-.07.09-.14.15-.21.07-.07.15-.13.24-.18.09-.04.19-.08.3-.1.11-.03.24-.05.45-.05zm-3.21 4.79c.2 0 .33.02.43.05.1.02.19.06.27.1.08.05.15.1.21.17s.11.14.14.21c.03.07.06.14.07.23.02.09.03.19.03.31 0 .12-.01.22-.03.31-.02.09-.04.16-.07.23-.03.07-.07.13-.14.21-.07.07-.13.12-.21.17-.08.04-.17.08-.27.1-.1.03-.22.05-.43.05-.2 0-.33-.02-.43-.05-.1-.02-.19-.06-.27-.1-.08-.05-.15-.1-.21-.17-.06-.07-.11-.14-.14-.21-.03-.07-.06-.14-.07-.23-.02-.09-.03-.19-.03-.31 0-.12.01-.22.03.31.02-.09.04-.16.07-.23.03.07.07-.13.14-.21.06-.07.13-.12.21-.17.08-.04.17-.08.27-.1.11-.03.23-.05.43-.05z"></path><path fillRule="evenodd" d="M8 15.75c-1.53 0-2.9-.3-4.08-.88-.54-.26-.81-.84-.55-1.38.25-.54.83-.81 1.38-.55 1.05.5 2.26.76 3.51.76 1.15 0 2.22-.2 3.16-.6.4-.17.85.04 1.02.44.17.4-.04.85-.44 1.02A6.5 6.5 0 018 15.75zM2.14 3.86a.75.75 0 00-1.02.44c-.17.4-.05.85.44 1.02.73.32 1.54.52 2.41.6.4-.17.85.04 1.02.44.17.4-.04.85-.44 1.02a4.4 4.4 0 01-2.58-.65A2.25 2.25 0 00.95 8c0 .9.6 1.68 1.44 2.06.47.22.65.79.43 1.25a.75.75 0 00-1.25.43c-1.25-.6-2.07-1.84-2.07-3.24 0-1.3.69-2.47 1.74-3.15.52-.33 1.13-.53 1.8-.6.55-.05 1.12-.04 1.7.04.4.05.7.4.65.8a.75.75 0 01-.8.66c-.48-.07-1.04-.1-1.56-.05zM13.86 3.86c-.55.06-1.1.1-1.56.05a.75.75 0 01-.8-.66c-.05-.4.25-.75.65-.8 1.05-.13 2.15-.05 3.18.23.52-.33 1.13-.53 1.8-.6.55-.05 1.12-.04 1.7.04.4.05.7.4.65.8a.75.75 0 01-.8.66c-.48-.07-1.04-.1-1.56-.05a5.53 5.53 0 01-1.55.23c.87.5 1.43 1.34 1.43 2.31 0 1.4-1.12 2.54-2.5 2.54a.75.75 0 010-1.5c.69 0 1.25-.56 1.25-1.25S13.44 8 12.75 8a2.25 2.25 0 00-2.25 2.25.75.75 0 01-1.5 0C9 8.56 10.57 7 12.5 7c.87 0 1.66.31 2.27.84.4-.17.85.04 1.02.44.17.4-.04.85-.44 1.02a4.5 4.5 0 01-1.45.2z"></path></svg> },
    { type: 'reviews', name: 'Reviews', description: 'This link type allows you to showcase your Google reviews on you...', icon: <Star className="h-6 w-6 text-gray-500" /> },
    { type: 'facebook', name: 'Facebook', description: 'Show your visitors any Facebook video, right on your Linktree. Wit...', icon: <Image src="https://upload.wikimedia.org/wikipedia/commons/c/cd/Facebook_logo_%28square%29.png" alt="Facebook" width={24} height={24} /> },
];

const monetizationBlocks = [
    { type: 'digitalProduct', name: 'Digital Product', description: 'Sell digital products', icon: <ShoppingBag className="h-6 w-6 text-foreground" /> },
    { type: 'blog', name: 'Blog', description: 'Create paywall or free story contents', icon: <BookOpen className="h-6 w-6 text-foreground" />, new: true },
    { type: 'appointment', name: 'Appointment', description: 'Create paid calendar booking', icon: <Calendar className="h-6 w-6 text-foreground" /> },
    { type: 'courseVideo', name: 'Course Video', description: 'Share your skills and knowledge', icon: <GraduationCap className="h-6 w-6 text-foreground" /> },
    { type: 'event', name: 'Event', description: 'Create events for your fans', icon: <Ticket className="h-6 w-6 text-foreground" /> },
    { type: 'supports', name: 'Supports', description: 'Accept gift from your followers', icon: <Gift className="h-6 w-6 text-foreground" /> },
    { type: 'affiliateProducts', name: 'Affiliate Products', description: 'Get commission from selling products', icon: <Store className="h-6 w-6 text-foreground" /> },
    { type: 'emailAndPhone', name: 'Email & Phone Number', description: 'Collect followers contact', icon: <ContactIcon className="h-6 w-6 text-foreground" /> },
    { type: 'physicalProduct', name: 'Physical Product', description: 'Sell physical products', icon: <Box className="h-6 w-6 text-foreground" /> },
];

const contactBlocks = [
    { type: 'form', name: 'Form', description: 'Add a Contact Form so visitors can send you their contact details ...', icon: <FileText className="h-6 w-6 text-foreground" /> },
    { type: 'contactForm', name: 'Contact form', description: 'Collect info with a form customized to your needs Add your own f...', icon: <MessageSquareText className="h-6 w-6 text-foreground" /> },
    { type: 'emailSignUp', name: 'Email sign up', description: 'Collect emails for a direct line to your audience Add your own for...', icon: <Mail className="h-6 w-6 text-foreground" /> },
    { type: 'smsSignUp', name: 'SMS sign up', description: 'Collect phone numbers to connect with followers Add your own f...', icon: <MessagesSquare className="h-6 w-6 text-foreground" /> },
];

export function AddBlockSheet({ isOpen, setIsOpen, onAddBlock, mostUsedBlocks = [] }: AddBlockSheetProps) {
  const [activeTab, setActiveTab] = useState('Suggested');
  const [categories, setCategories] = useState<BlockCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
        setLoading(true);
        try {
            const categoriesCollection = collection(db, 'classes', 'BC001', 'categories');
            const q = query(categoriesCollection, orderBy('__name__'));
            const categoriesSnapshot = await getDocs(q);
            const categoriesList = categoriesSnapshot.docs.map(doc => ({
                id: doc.id,
                name: doc.data().name as string,
                icon: iconMap[doc.data().name as string] || <Grid3x3 className="h-5 w-5" />,
            }));

            categoriesList.sort((a, b) => {
                if (a.name === 'Suggested') return -1;
                if (b.name === 'Suggested') return 1;
                return a.id.localeCompare(b.id);
            });
            
            setCategories(categoriesList);
            setActiveTab('Suggested');

        } catch (error) {
            console.error("Error fetching block categories: ", error);
        } finally {
            setLoading(false);
        }
    };

    if (isOpen) {
        fetchCategories();
    }
  }, [isOpen]);
  
  const blocksForTab = (activeTab === 'Suggested' || activeTab === 'View all'
    ? availableBlocks
    : availableBlocks
        .filter(block => block.category.toLowerCase() === activeTab.toLowerCase())
    ).sort((a, b) => a.name.localeCompare(b.name));


  const mostUsedBlockDetails = mostUsedBlocks.map(type => 
    availableBlocks.find(b => b.type === type)
  ).filter(Boolean) as (typeof availableBlocks[0])[];

  const showMostUsed = activeTab === 'Suggested' && mostUsedBlockDetails.length > 0;

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="w-full sm:max-w-2xl md:max-w-3xl lg:max-w-4xl p-0">
        <SheetHeader className="p-6 border-b">
          <SheetTitle>Add</SheetTitle>
        </SheetHeader>
        <div className="relative p-6">
          <Search className="absolute left-10 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Paste or search a link"
            className="pl-10 h-12 text-base"
          />
        </div>

        <div className="flex h-[calc(100%-150px)]">
          <aside className="w-1/3 border-r pr-2">
            <ScrollArea className="h-full">
              <nav className="p-4 space-y-1">
                {loading ? (
                    <div className="space-y-2">
                        {[...Array(8)].map((_, i) => (
                           <div key={i} className="flex items-center space-x-3 p-2">
                                <Skeleton className="h-5 w-5 rounded" />
                                <Skeleton className="h-4 w-24" />
                           </div>
                        ))}
                    </div>
                ) : (
                    categories.map((item) => (
                    <Button
                        key={item.id}
                        variant="ghost"
                        className={cn(
                        "w-full justify-start text-base",
                        activeTab === item.name && "bg-muted font-semibold"
                        )}
                        onClick={() => setActiveTab(item.name)}
                    >
                        {item.icon}
                        <span className="ml-3">{item.name}</span>
                    </Button>
                    ))
                )}
              </nav>
            </ScrollArea>
          </aside>

          <main className="w-2/3">
            <ScrollArea className="h-full">
              <div className="p-6 space-y-8">
                 {activeTab === 'Suggested' ? (
                    <>
                        {showMostUsed && (
                             <div>
                                <h3 className="text-lg font-semibold mb-4">Most Used</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {mostUsedBlockDetails.map((block) => (
                                        <div
                                            key={`most-used-${block.type}`}
                                            className="flex items-center p-4 bg-muted/50 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                                            onClick={() => onAddBlock(block.type)}
                                        >
                                            <div className="p-2 bg-muted rounded-lg mr-4">
                                                {block.icon}
                                            </div>
                                            <div>
                                                <p className="font-semibold">{block.name}</p>
                                                <p className="text-sm text-muted-foreground">{block.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        <div>
                            <h3 className="text-lg font-semibold my-4">Suggested</h3>
                            <div className="space-y-2">
                                {suggestedSocialBlocks.map((block) => (
                                    <div
                                        key={`suggested-${block.type}`}
                                        className="flex items-center p-3 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                                        onClick={() => onAddBlock(block.type)}
                                    >
                                        <div className="p-2 rounded-lg mr-4 flex items-center justify-center h-10 w-10">
                                            {block.icon}
                                        </div>
                                        <div className="flex-grow">
                                            <p className="font-semibold">{block.name}</p>
                                            <p className="text-sm text-muted-foreground">{block.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                 ) : activeTab === 'Social Media' ? (
                    <div>
                        <div className="space-y-2">
                        {socialBlocks.map((block) => (
                            <div
                                key={block.type}
                                className="flex items-center p-3 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                                onClick={() => onAddBlock(block.type)}
                            >
                                <div className="p-2 rounded-lg mr-4 flex items-center justify-center h-10 w-10">
                                    {block.icon}
                                </div>
                                <div className="flex-grow">
                                    <p className="font-semibold">{block.name}</p>
                                    <p className="text-sm text-muted-foreground">{block.description}</p>
                                </div>
                                <ChevronRight className="h-5 w-5 text-muted-foreground" />
                            </div>
                        ))}
                        </div>
                    </div>
                 ) : activeTab === 'Monetization' ? (
                    <div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {monetizationBlocks.map((block) => (
                            <div
                                key={block.type}
                                className="flex items-center p-4 bg-muted/50 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                                onClick={() => onAddBlock(block.type)}
                            >
                                <div className="p-2 bg-muted rounded-lg mr-4">
                                    {block.icon}
                                </div>
                                <div>
                                    <div className="flex items-center">
                                      <p className="font-semibold">{block.name}</p>
                                      {block.new && <Badge variant="secondary" className="ml-2 bg-green-200 text-green-800">NEW</Badge>}
                                    </div>
                                    <p className="text-sm text-muted-foreground">{block.description}</p>
                                </div>
                            </div>
                        ))}
                        </div>
                    </div>
                 ) : activeTab === 'Contact' ? (
                    <div>
                        <div className="space-y-2">
                        {contactBlocks.map((block) => (
                            <div
                                key={block.type}
                                className="flex items-center p-3 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                                onClick={() => onAddBlock(block.type)}
                            >
                                <div className="p-2 rounded-lg mr-4 flex items-center justify-center h-10 w-10 bg-muted text-foreground">
                                    {block.icon}
                                </div>
                                <div className="flex-grow">
                                    <p className="font-semibold">{block.name}</p>
                                    <p className="text-sm text-muted-foreground">{block.description}</p>
                                </div>
                                <ChevronRight className="h-5 w-5 text-muted-foreground" />
                            </div>
                        ))}
                        </div>
                    </div>
                 ) : (
                    <div>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {blocksForTab.map((block) => (
                                <div
                                    key={block.type}
                                    className="flex items-center p-4 bg-muted/50 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                                    onClick={() => onAddBlock(block.type)}
                                >
                                    <div className="p-2 bg-muted rounded-lg mr-4">
                                        {block.icon}
                                    </div>
                                    <div>
                                        <p className="font-semibold">{block.name}</p>
                                        <p className="text-sm text-muted-foreground">{block.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                 )}
              </div>
            </ScrollArea>
          </main>
        </div>
      </SheetContent>
    </Sheet>
  );
}
