
'use client';

import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { X, SlidersHorizontal, Cog, Palette, Type, LayoutGrid, Sun } from 'lucide-react';
import React, { useState } from 'react';

export default function SettingsPage() {
    const [activeDisplayTab, setActiveDisplayTab] = useState('fonts');
    
  return (
    <div className="flex flex-col h-full bg-background">
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-background px-4 sm:px-6">
            <h1 className="text-lg font-semibold">Settings</h1>
            <Button variant="ghost" size="icon" className="h-8 w-8">
                <X className="h-5 w-5" />
            </Button>
        </header>

        <main className="flex-1 overflow-y-auto">
            <Tabs defaultValue="display" className="h-full">
                <div className="border-b">
                    <TabsList className="h-auto p-0 bg-transparent gap-4 px-4 sm:px-6">
                        <TabsTrigger value="general" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none text-muted-foreground p-3">
                            <Cog className="h-5 w-5 mr-2" />
                            General
                        </TabsTrigger>
                        <TabsTrigger value="display" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none text-muted-foreground p-3">
                            <Palette className="h-5 w-5 mr-2" />
                            Display
                        </TabsTrigger>
                        <TabsTrigger value="preferences" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none text-muted-foreground p-3">
                            <SlidersHorizontal className="h-5 w-5 mr-2" />
                            Preferences
                        </TabsTrigger>
                        <TabsTrigger value="other" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none text-muted-foreground p-3">
                            <Cog className="h-5 w-5 mr-2" />
                            Other
                        </TabsTrigger>
                    </TabsList>
                </div>

                <TabsContent value="general" className="p-6">
                    <p className="text-muted-foreground">General settings will go here.</p>
                </TabsContent>
                <TabsContent value="display" className="p-6 space-y-8">
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Display Settings</h3>
                        <RadioGroup onValueChange={setActiveDisplayTab} value={activeDisplayTab} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <RadioGroupItem value="theme" id="theme" className="peer sr-only" />
                            <Label htmlFor="theme" className={cn("flex flex-col items-center justify-center p-4 rounded-lg border-2 cursor-pointer peer-data-[state=checked]:border-foreground peer-data-[state=checked]:bg-muted/50 hover:bg-muted/50 transition-colors h-24", activeDisplayTab === 'theme' ? "border-foreground bg-muted/50" : "border-gray-200")}>
                                <Palette className="h-7 w-7 mb-1" />
                                <span className="text-sm font-medium">Theme</span>
                            </Label>
                            <RadioGroupItem value="brightness" id="brightness" className="peer sr-only" />
                            <Label htmlFor="brightness" className={cn("flex flex-col items-center justify-center p-4 rounded-lg border-2 cursor-pointer peer-data-[state=checked]:border-foreground peer-data-[state=checked]:bg-muted/50 hover:bg-muted/50 transition-colors h-24", activeDisplayTab === 'brightness' ? "border-foreground bg-muted/50" : "border-gray-200")}>
                                <Sun className="h-7 w-7 mb-1" />
                                <span className="text-sm font-medium">Brightness</span>
                            </Label>
                            <RadioGroupItem value="fonts" id="fonts" className="peer sr-only" />
                            <Label htmlFor="fonts" className={cn("flex flex-col items-center justify-center p-4 rounded-lg border-2 cursor-pointer peer-data-[state=checked]:border-foreground peer-data-[state=checked]:bg-muted/50 hover:bg-muted/50 transition-colors h-24", activeDisplayTab === 'fonts' ? "border-foreground bg-muted/50" : "border-gray-200")}>
                                <Type className="h-7 w-7 mb-1" />
                                <span className="text-sm font-medium">Fonts</span>
                            </Label>
                            <RadioGroupItem value="layout" id="layout" className="peer sr-only" />
                            <Label htmlFor="layout" className={cn("flex flex-col items-center justify-center p-4 rounded-lg border-2 cursor-pointer peer-data-[state=checked]:border-foreground peer-data-[state=checked]:bg-muted/50 hover:bg-muted/50 transition-colors h-24", activeDisplayTab === 'layout' ? "border-foreground bg-muted/50" : "border-gray-200")}>
                                <LayoutGrid className="h-7 w-7 mb-1" />
                                <span className="text-sm font-medium">Layout</span>
                            </Label>
                        </RadioGroup>
                    </div>

                    <div>
                        {activeDisplayTab === 'theme' && (
                           <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <Label htmlFor="instant-book" className="font-semibold text-base">Instant Book</Label>
                                    <p className="text-sm text-muted-foreground">Listings you can book without waiting for host approval</p>
                                </div>
                                <Switch id="instant-book" />
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <Label htmlFor="self-checkin" className="font-semibold text-base">Self Check-in</Label>
                                    <p className="text-sm text-muted-foreground">Easy access to the property when you arrive</p>
                                </div>
                                <Switch id="self-checkin" defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <Label htmlFor="superhost" className="font-semibold text-base">Superhost</Label>
                                    <p className="text-sm text-muted-foreground">Stay with top tier recognized hosts</p>
                                </div>
                                <Switch id="superhost" />
                            </div>
                        </div>
                        )}
                        {activeDisplayTab === 'brightness' && (
                             <div className="space-y-6">
                             <div className="flex items-center justify-between">
                                 <div>
                                     <Label htmlFor="instant-book-brightness" className="font-semibold text-base">Instant Book</Label>
                                     <p className="text-sm text-muted-foreground">Listings you can book without waiting for host approval</p>
                                 </div>
                                 <Switch id="instant-book-brightness" />
                             </div>
                             <div className="flex items-center justify-between">
                                 <div>
                                     <Label htmlFor="self-checkin-brightness" className="font-semibold text-base">Self Check-in</Label>
                                     <p className="text-sm text-muted-foreground">Easy access to the property when you arrive</p>
                                 </div>
                                 <Switch id="self-checkin-brightness" defaultChecked />
                             </div>
                             <div className="flex items-center justify-between">
                                 <div>
                                     <Label htmlFor="superhost-brightness" className="font-semibold text-base">Superhost</Label>
                                     <p className="text-sm text-muted-foreground">Stay with top tier recognized hosts</p>
                                 </div>
                                 <Switch id="superhost-brightness" />
                             </div>
                         </div>
                        )}
                        {activeDisplayTab === 'fonts' && (
                             <div className="space-y-6">
                             <div className="flex items-center justify-between">
                                 <div>
                                     <Label htmlFor="instant-book-fonts" className="font-semibold text-base">Instant Book</Label>
                                     <p className="text-sm text-muted-foreground">Listings you can book without waiting for host approval</p>
                                 </div>
                                 <Switch id="instant-book-fonts" />
                             </div>
                             <div className="flex items-center justify-between">
                                 <div>
                                     <Label htmlFor="self-checkin-fonts" className="font-semibold text-base">Self Check-in</Label>
                                     <p className="text-sm text-muted-foreground">Easy access to the property when you arrive</p>
                                 </div>
                                 <Switch id="self-checkin-fonts" defaultChecked />
                             </div>
                             <div className="flex items-center justify-between">
                                 <div>
                                     <Label htmlFor="superhost-fonts" className="font-semibold text-base">Superhost</Label>
                                     <p className="text-sm text-muted-foreground">Stay with top tier recognized hosts</p>
                                 </div>
                                 <Switch id="superhost-fonts" />
                             </div>
                         </div>
                        )}
                        {activeDisplayTab === 'layout' && (
                             <div className="space-y-6">
                             <div className="flex items-center justify-between">
                                 <div>
                                     <Label htmlFor="instant-book-layout" className="font-semibold text-base">Instant Book</Label>
                                     <p className="text-sm text-muted-foreground">Listings you can book without waiting for host approval</p>
                                 </div>
                                 <Switch id="instant-book-layout" />
                             </div>
                             <div className="flex items-center justify-between">
                                 <div>
                                     <Label htmlFor="self-checkin-layout" className="font-semibold text-base">Self Check-in</Label>
                                     <p className="text-sm text-muted-foreground">Easy access to the property when you arrive</p>
                                 </div>
                                 <Switch id="self-checkin-layout" defaultChecked />
                             </div>
                             <div className="flex items-center justify-between">
                                 <div>
                                     <Label htmlFor="superhost-layout" className="font-semibold text-base">Superhost</Label>
                                     <p className="text-sm text-muted-foreground">Stay with top tier recognized hosts</p>
                                 </div>
                                 <Switch id="superhost-layout" />
                             </div>
                         </div>
                        )}
                    </div>
                </TabsContent>
                <TabsContent value="preferences" className="p-6 space-y-8">
                     <p className="text-muted-foreground">Preferences settings will go here.</p>
                </TabsContent>
                <TabsContent value="other" className="p-6">
                    <p className="text-muted-foreground">Other settings will go here.</p>
                </TabsContent>
            </Tabs>
        </main>

        <footer className="sticky bottom-0 z-10 flex items-center justify-between border-t bg-background p-4 sm:p-6">
            <Button variant="link" className="p-0 text-foreground font-semibold underline">Clear all</Button>
            <Button className="bg-foreground text-background hover:bg-foreground/90">Show 165 homes</Button>
        </footer>
    </div>
  );
}
