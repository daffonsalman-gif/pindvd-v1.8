
'use client';

import * as React from 'react';
import { useEffect, useState, useCallback } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { collection, getDocs, type DocumentData, doc, updateDoc, addDoc, query, orderBy, getDoc, deleteDoc, writeBatch } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  GripVertical,
  MoreHorizontal,
  Plus,
  Settings,
  Share2,
  Type,
  Wand2,
  Bell,
  Eye,
  EyeOff,
  Trash2,
  Link as LinkIcon,
  Heart,
  PlaySquare,
  ChevronDown,
  Image as ImageIcon,
  Smartphone,
} from 'lucide-react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { restrictToVerticalAxis, restrictToWindowEdges } from '@dnd-kit/modifiers';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { PhonePreview } from '@/components/dashboard/phone-preview';
import { Skeleton } from '@/components/ui/skeleton';
import { CreatePageDialog } from '@/components/dashboard/create-page-dialog';
import { ManagePagesDialog } from '@/components/dashboard/manage-pages-dialog';
import { AddBlockSheet } from '@/components/dashboard/add-block-sheet';
import { useToast } from '@/hooks/use-toast';
import * as Subclasses from '@/lib/models/subclass';
import { Block } from '@/lib/models/block';
import { cn } from '@/lib/utils';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { FileUploader } from '@/components/dashboard/file-uploader';

// Debounce function
const debounce = <F extends (...args: any[]) => any>(func: F, delay: number) => {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<F>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func(...args);
    }, delay);
  };
};

function SortableItem({ id, children }: { id: string, children: (handleProps: any) => React.ReactNode }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({ id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };
    
    const handleProps = {
        ...attributes,
        ...listeners,
    };

    return (
        <div ref={setNodeRef} style={style}>
            {children(handleProps)}
        </div>
    );
}


export default function MyPinPage() {
  const [user, setUser] = useState<User | null>(null);
  const [userData, setUserData] = useState<{ username: string } | null>(null);
  const [pages, setPages] = useState<DocumentData[]>([]);
  const [blocks, setBlocks] = useState<DocumentData[]>([]);
  const [selectedPage, setSelectedPage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingBlocks, setLoadingBlocks] = useState(false);
  const [isCreatePageOpen, setCreatePageOpen] = useState(false);
  const [isAddBlockSheetOpen, setAddBlockSheetOpen] = useState(false);
  const [isManagePagesOpen, setManagePagesOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const { toast } = useToast();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const fetchPages = async (currentUser: User) => {
    setLoading(true);
    try {
      const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
      if (userDoc.exists()) {
        setUserData(userDoc.data() as { username: string });
      }

      const pagesCollection = collection(db, `users/${currentUser.uid}/createdPages`);
      const pagesSnapshot = await getDocs(pagesCollection);
      const pagesList = pagesSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPages(pagesList);
      if (pagesList.length > 0 && !selectedPage) {
        setSelectedPage(pagesList[0].id);
      }
    } catch (error) {
      console.error('Error fetching pages: ', error);
      toast({ title: "Error", description: "Could not fetch your pages.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };
  
  const fetchBlocks = async (pageId: string) => {
    if (!user) return;
    setLoadingBlocks(true);
    try {
        const blocksCollection = collection(db, `users/${user.uid}/createdPages/${pageId}/createdBlocks`);
        const q = query(blocksCollection, orderBy('order'));
        const blocksSnapshot = await getDocs(q);
        const blocksList = blocksSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setBlocks(blocksList);
    } catch (error) {
        console.error('Error fetching blocks: ', error);
        toast({ title: "Error", description: "Could not fetch blocks for this page.", variant: "destructive" });
        setBlocks([]);
    } finally {
        setLoadingBlocks(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        fetchPages(currentUser);
      } else {
        setLoading(false);
        setPages([]);
        setBlocks([]);
        setSelectedPage(null);
        setUserData(null);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (selectedPage && user) {
      fetchBlocks(selectedPage);
    } else {
        setBlocks([]);
    }
  }, [selectedPage, user]);

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event;

        if (over && active.id !== over.id) {
            const oldIndex = blocks.findIndex((b) => b.id === active.id);
            const newIndex = blocks.findIndex((b) => b.id === over.id);
            const newOrder = arrayMove(blocks, oldIndex, newIndex);
            
            setBlocks(newOrder);

            if (user && selectedPage) {
                const batch = writeBatch(db);
                newOrder.forEach((block, index) => {
                    const blockRef = doc(db, `users/${user.uid}/createdPages/${selectedPage}/createdBlocks`, block.id);
                    batch.update(blockRef, { order: index });
                });

                try {
                    await batch.commit();
                    toast({ title: "Success", description: "Block order updated." });
                } catch (error) {
                    console.error("Error updating block order: ", error);
                    toast({ title: "Error", description: "Failed to save the new order.", variant: "destructive" });
                    // Revert to original order on failure
                    fetchBlocks(selectedPage);
                }
            }
        }
    };
  
  const handleAddBlock = async (blockType: string) => {
    if (!user || !selectedPage) return;
    setAddBlockSheetOpen(false);

    const blockClasses: { [key: string]: new (data: any) => Block } = {
        'text': Subclasses.TextBlock,
        'link': Subclasses.LinkBlock,
        'image': Subclasses.ImageBlock,
        'socialConnect': Subclasses.SocialConnectBlock,
        'video': Subclasses.VideoBlock,
    };

    const BlockClass = blockClasses[blockType];
    if (!BlockClass) {
        toast({ title: "Error", description: `Unknown block type: ${blockType}`, variant: "destructive" });
        return;
    }

    const newBlockInstance = new BlockClass({
        order: blocks.length,
        userID: user.uid,
    });
    
    const newBlockData = (newBlockInstance as any).toObject();
    delete newBlockData.blockID;

    try {
      const pageRef = doc(db, `users/${user.uid}/createdPages`, selectedPage);
      const blocksCollectionRef = collection(pageRef, 'createdBlocks');
      const docRef = await addDoc(blocksCollectionRef, newBlockData);
      
      setBlocks(prevBlocks => [...prevBlocks, { id: docRef.id, ...newBlockData }]);
      toast({ title: "Success", description: `${blockType.charAt(0).toUpperCase() + blockType.slice(1)} block added.` });

    } catch (error) {
        console.error("Error adding block: ", error);
        toast({ title: "Error", description: `Failed to add ${blockType} block.`, variant: "destructive" });
    }
  };

  const debouncedUpdateBlock = useCallback(
    debounce(async (blockId: string, dataToUpdate: DocumentData) => {
        if (!user || !selectedPage) return;
        const blockRef = doc(db, `users/${user.uid}/createdPages/${selectedPage}/createdBlocks`, blockId);
        try {
            await updateDoc(blockRef, dataToUpdate);
            toast({ title: "Saved!", description: "Your changes have been saved." });
        } catch (error) {
            console.error("Error updating block:", error);
            toast({ title: "Error", description: "Failed to save changes.", variant: "destructive" });
        }
    }, 1000), 
    [user, selectedPage]
  );

  const handleBlockContentChange = (blockId: string, newContent: string) => {
      setBlocks(prevBlocks => 
        prevBlocks.map(b => b.id === blockId ? { ...b, content: newContent } : b)
      );
      debouncedUpdateBlock(blockId, { content: newContent });
  };
  
  const handleBlockExtraDataChange = (blockId: string, field: string, value: string) => {
      setBlocks(prevBlocks => 
        prevBlocks.map(b => b.id === blockId ? { ...b, extraData: { ...b.extraData, [field]: value } } : b)
      );
      debouncedUpdateBlock(blockId, { [`extraData.${field}`]: value });
  };

  const handleToggleBlockVisibility = async (blockId: string, currentStatus: boolean) => {
    if (!user || !selectedPage) return;
    const blockRef = doc(db, `users/${user.uid}/createdPages/${selectedPage}/createdBlocks`, blockId);
    try {
        await updateDoc(blockRef, { isActive: !currentStatus });
        setBlocks(prevBlocks => 
            prevBlocks.map(b => b.id === blockId ? { ...b, isActive: !currentStatus } : b)
        );
        toast({ title: "Success", description: `Block visibility updated.` });
    } catch (error) {
        console.error("Error updating block visibility:", error);
        toast({ title: "Error", description: "Failed to update visibility.", variant: "destructive" });
    }
  };

  const handleDeleteBlock = async (blockId: string) => {
    if (!user || !selectedPage) return;
    const blockRef = doc(db, `users/${user.uid}/createdPages/${selectedPage}/createdBlocks`, blockId);
    try {
        await deleteDoc(blockRef);
        setBlocks(prevBlocks => prevBlocks.filter(b => b.id !== blockId));
        toast({ title: "Success", description: `Block deleted.` });
    } catch (error) {
        console.error("Error deleting block:", error);
        toast({ title: "Error", description: "Failed to delete block.", variant: "destructive" });
    }
  }

  const handlePageCreated = () => {
    if (user) {
        fetchPages(user);
    }
  };

  const handlePageUpdated = () => {
    if (user) {
        fetchPages(user);
    }
  };

  const handlePageDeleted = (deletedPageId: string) => {
    if (user) {
        fetchPages(user);
        if (selectedPage === deletedPageId) {
            setSelectedPage(null);
        }
    }
  };
  
  const getBlockStyling = (blockType: string) => {
    switch (blockType) {
        case 'text': return { icon: <Type className="h-5 w-5 text-blue-500" />, iconBg: 'bg-blue-100', glow: 'shadow-[0_0_8px_rgba(59,130,246,0.2)]' };
        case 'link': return { icon: <LinkIcon className="h-5 w-5 text-green-500" />, iconBg: 'bg-green-100', glow: 'shadow-[0_0_8px_rgba(34,197,94,0.2)]' };
        case 'socialConnect': return { icon: <Heart className="h-5 w-5 text-pink-500" />, iconBg: 'bg-pink-100', glow: 'shadow-[0_0_8px_rgba(236,72,153,0.2)]' };
        case 'video': return { icon: <PlaySquare className="h-5 w-5 text-red-500" />, iconBg: 'bg-red-100', glow: 'shadow-[0_0_8px_rgba(239,68,68,0.2)]' };
        case 'image': return { icon: <ImageIcon className="h-5 w-5 text-yellow-500" />, iconBg: 'bg-yellow-100', glow: 'shadow-[0_0_8px_rgba(234,179,8,0.2)]' };
        default: return { icon: <Type className="h-5 w-5 text-gray-500" />, iconBg: 'bg-gray-100', glow: 'shadow-sm' };
    }
  }
  
  const getMostUsedBlocks = () => {
    if (blocks.length === 0) return [];
    
    const blockCounts = blocks.reduce((acc, block) => {
      acc[block.type] = (acc[block.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(blockCounts)
      .sort(([, countA], [, countB]) => countB - countA)
      .slice(0, 4)
      .map(([type]) => type);
  };

  const hasBlocks = blocks.length > 0;
  const mostUsedBlocks = getMostUsedBlocks();

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold">My Pin</h1>
            <div className="flex items-center gap-2">
              <Sheet open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="lg:hidden">
                    <Smartphone className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent className="w-full max-w-sm p-0">
                  <PhonePreview username={userData?.username} blocks={blocks} loading={loading || loadingBlocks} />
                </SheetContent>
              </Sheet>
              <Button variant="ghost" size="icon">
                <Bell className="h-6 w-6" />
              </Button>
            </div>
          </div>

          <Card>
            <CardContent className="p-4 flex flex-col sm:flex-row items-center gap-2">
              <div className="flex-grow flex items-center gap-2 bg-muted/50 rounded-lg p-2 w-full">
                <p className="text-muted-foreground text-sm font-medium pl-2">
                  My Pin:
                </p>
                <Input
                  defaultValue={`https://pindvd.com/${userData?.username || ''}`}
                  className="bg-transparent border-none focus-visible:ring-0 text-sm"
                  readOnly
                />
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <Button variant="outline" size="sm" className="flex-1 sm:flex-none">
                  <Share2 className="mr-2 h-4 w-4" />
                  Share
                </Button>
                <Button size="sm" className="flex-1 sm:flex-none">
                  <Wand2 className="mr-2 h-4 w-4" />
                  Customize URL
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="font-semibold text-lg">Your Pages</h2>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => setCreatePageOpen(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Page
                </Button>
                <Button variant="ghost" size="icon" onClick={() => setManagePagesOpen(true)}>
                  <Settings className="h-5 w-5" />
                </Button>
              </div>
            </div>
            <div>
              {loading ? (
                <div className="flex space-x-2">
                  <Skeleton className="h-9 w-24" />
                  <Skeleton className="h-9 w-24" />
                </div>
              ) : pages.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                {pages.map((page) => (
                  <Button
                    key={page.id}
                    variant={selectedPage === page.id ? 'secondary' : 'ghost'}
                    className="font-semibold"
                    onClick={() => setSelectedPage(page.id)}
                  >
                    {page.name}
                  </Button>
                ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No pages created yet.</p>
              )}
            </div>
          </div>
          
          {loadingBlocks && (
            <div className="space-y-4">
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
            </div>
          )}
          
          {!loadingBlocks && hasBlocks && (
             <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
                modifiers={[restrictToVerticalAxis, restrictToWindowEdges]}
            >
                <SortableContext items={blocks.map(b => b.id)} strategy={verticalListSortingStrategy}>
                    <div className="space-y-4">
                        <h2 className="font-semibold text-lg">Block List</h2>
                        {blocks.map((block: any) => {
                            const { icon, iconBg, glow } = getBlockStyling(block.type);
                            const blockIcon = block.type === 'image' ? <ImageIcon className="h-5 w-5 text-yellow-500" /> : icon;
                            return (
                                <SortableItem key={block.id} id={block.id}>
                                    {(handleProps) => (
                                    <Collapsible asChild>
                                        <Card className={cn("border rounded-xl transition-shadow", glow)}>
                                        
                                            <div className="flex items-center p-3 gap-3">
                                                <GripVertical className="h-5 w-5 text-muted-foreground cursor-move" {...handleProps} />
                                                <div className={cn("p-2 rounded-lg", iconBg)}>
                                                    {blockIcon}
                                                </div>
                                                <p className="flex-grow font-semibold capitalize">{block.type === 'socialConnect' ? 'Social Connect' : block.type}</p>
                                                <Button variant="ghost" size="icon" onClick={() => handleToggleBlockVisibility(block.id, block.isActive)}>
                                                    {block.isActive ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5 text-muted-foreground" />}
                                                </Button>

                                                <CollapsibleTrigger asChild>
                                                <Button variant="ghost" size="icon">
                                                    <ChevronDown className="h-5 w-5 transition-transform duration-200 [&[data-state=open]]:rotate-180" />
                                                    <span className="sr-only">Expand</span>
                                                </Button>
                                                </CollapsibleTrigger>

                                                <Popover>
                                                <PopoverTrigger asChild>
                                                    <Button variant="ghost" size="icon">
                                                    <MoreHorizontal className="h-5 w-5" />
                                                    </Button>
                                                </PopoverTrigger>
                                                <PopoverContent className="w-40">
                                                    <Button
                                                    variant="ghost"
                                                    className="w-full justify-start text-red-500 hover:text-red-500 hover:bg-red-50"
                                                    onClick={() => handleDeleteBlock(block.id)}
                                                    >
                                                    <Trash2 className="mr-2 h-4 w-4" />
                                                    Delete
                                                    </Button>
                                                </PopoverContent>
                                                </Popover>
                                            </div>
                                            <CollapsibleContent className="overflow-hidden transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                                            <div className="border-t p-2">
                                            <div className="p-2">
                                                {block.type === 'link' ? (
                                                    <Tabs defaultValue="text" className="w-full">
                                                        <TabsList className="grid w-full grid-cols-3">
                                                            <TabsTrigger value="text">Text</TabsTrigger>
                                                            <TabsTrigger value="url">Url</TabsTrigger>
                                                            <TabsTrigger value="design">Design</TabsTrigger>
                                                        </TabsList>
                                                        <TabsContent value="text">
                                                            <div className="p-4">
                                                                <Input
                                                                    placeholder="Enter link text..."
                                                                    className="bg-muted/50"
                                                                    value={block.content || ''}
                                                                    onChange={(e) => handleBlockContentChange(block.id, e.target.value)}
                                                                />
                                                            </div>
                                                        </TabsContent>
                                                        <TabsContent value="url">
                                                            <div className="p-4">
                                                                <Input
                                                                    placeholder="Enter URL (e.g. https://example.com)"
                                                                    className="bg-muted/50"
                                                                    value={block.extraData?.url || ''}
                                                                    onChange={(e) => handleBlockExtraDataChange(block.id, 'url', e.target.value)}
                                                                />
                                                            </div>
                                                        </TabsContent>
                                                        <TabsContent value="design">
                                                            <div className="p-4">
                                                                <p className="text-sm text-muted-foreground">Design options will be available here.</p>
                                                            </div>
                                                        </TabsContent>
                                                    </Tabs>
                                                ) : (
                                                    <Tabs defaultValue="content" className="w-full">
                                                    <TabsList className="grid w-full grid-cols-2">
                                                        <TabsTrigger value="content">Content</TabsTrigger>
                                                        <TabsTrigger value="design">Design</TabsTrigger>
                                                    </TabsList>
                                                    <TabsContent value="content">
                                                        <div className="p-4">
                                                            {block.type === 'text' && (
                                                                <Textarea
                                                                    placeholder={`Enter your ${block.type} here...`}
                                                                    className="bg-muted/50"
                                                                    value={block.content}
                                                                    onChange={(e) => handleBlockContentChange(block.id, e.target.value)}
                                                                />
                                                            )}
                                                            {block.type === 'socialConnect' && (
                                                                <div className="space-y-2">
                                                                <Input
                                                                    placeholder="Enter platform name (e.g. Instagram)"
                                                                    className="bg-muted/50"
                                                                    value={block.extraData?.platform || ''}
                                                                    onChange={(e) => handleBlockExtraDataChange(block.id, 'platform', e.target.value)}
                                                                />
                                                                <Input
                                                                    placeholder="Enter profile URL"
                                                                    className="bg-muted/50"
                                                                    value={block.extraData?.url || ''}
                                                                    onChange={(e) => handleBlockExtraDataChange(block.id, 'url', e.target.value)}
                                                                />
                                                                </div>
                                                            )}
                                                            {block.type === 'video' && user && (
                                                              <div className="space-y-4">
                                                                  <FileUploader
                                                                      userId={user.uid}
                                                                      initialUrl={block.extraData?.videoUrl}
                                                                      onUpload={(url) => {
                                                                          handleBlockExtraDataChange(block.id, 'videoUrl', url);
                                                                      }}
                                                                      fileType="video"
                                                                  />
                                                                  <Input
                                                                      placeholder="Enter Video Title"
                                                                      className="bg-muted/50"
                                                                      value={block.content || ''}
                                                                      onChange={(e) => handleBlockContentChange(block.id, e.target.value)}
                                                                  />
                                                              </div>
                                                            )}
                                                            {block.type === 'image' && user && (
                                                              <div className="space-y-4">
                                                                  <FileUploader
                                                                      userId={user.uid}
                                                                      initialUrl={block.extraData?.imageUrl}
                                                                      onUpload={(url) => {
                                                                          handleBlockExtraDataChange(block.id, 'imageUrl', url);
                                                                      }}
                                                                  />
                                                                  <Input
                                                                      placeholder="Enter Alt Text"
                                                                      className="bg-muted/50"
                                                                      value={block.extraData?.altText || ''}
                                                                      onChange={(e) => handleBlockExtraDataChange(block.id, 'altText', e.target.value)}
                                                                  />
                                                              </div>
                                                            )}
                                                        </div>
                                                    </TabsContent>
                                                    <TabsContent value="design">
                                                        <div className="p-4">
                                                            <p className="text-sm text-muted-foreground">Design options will be available here.</p>
                                                        </div>
                                                    </TabsContent>
                                                    </Tabs>
                                                )}
                                                </div>
                                            </div>
                                            </CollapsibleContent>
                                        
                                        </Card>
                                    </Collapsible>
                                    )}
                                </SortableItem>
                            )
                        })}
                    </div>
                </SortableContext>
            </DndContext>
          )}

          {pages.length > 0 && (
            <Button className="w-full" variant="outline" onClick={() => setAddBlockSheetOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add new block
            </Button>
          )}

        </div>

        <div className="hidden lg:block">
          <PhonePreview username={userData?.username} blocks={blocks} loading={loading || loadingBlocks} />
          <div className="mt-8 flex justify-center items-center gap-4 text-sm text-muted-foreground">
            <a href="#" className="hover:underline">
              Terms & Conditions
            </a>
            <span>•</span>
            <a href="#" className="hover:underline">
              Privacy
            </a>
            <span>•</span>
            <a href="#" className="hover:underline">
              Contact Us
            </a>
          </div>
        </div>
        <div className="fixed bottom-8 right-8">
          <Button size="icon" className="rounded-full w-14 h-14">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-message-circle"
            >
              <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
            </svg>
          </Button>
        </div>
      </div>
      {user && (
        <CreatePageDialog
          isOpen={isCreatePageOpen}
          setIsOpen={setCreatePageOpen}
          userId={user.uid}
          onPageCreated={handlePageCreated}
        />
      )}
      {user && (
        <ManagePagesDialog
            isOpen={isManagePagesOpen}
            setIsOpen={setManagePagesOpen}
            userId={user.uid}
            pages={pages}
            onPageUpdated={handlePageUpdated}
            onPageDeleted={handlePageDeleted}
        />
      )}
      <AddBlockSheet 
        isOpen={isAddBlockSheetOpen} 
        setIsOpen={setAddBlockSheetOpen} 
        onAddBlock={handleAddBlock}
        mostUsedBlocks={mostUsedBlocks}
      />
    </>
  );
}
