
'use client';

import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { X, SlidersHorizontal, Cog, Palette, Type, LayoutGrid, Sun, Moon, FontSize } from 'lucide-react';
import React, { useState } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';

export default function SettingsPage() {
    const [activeDisplayTab, setActiveDisplayTab] = useState('theme');
    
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
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <button onClick={() => setActiveDisplayTab('theme')} className={cn("flex flex-col items-center justify-center p-4 rounded-lg border-2 cursor-pointer hover:bg-muted/50 transition-colors h-24", activeDisplayTab === 'theme' ? "border-foreground bg-muted/50" : "border-gray-200")}>
                                <Palette className="h-7 w-7 mb-1" />
                                <span className="text-sm font-medium">Theme</span>
                            </button>
                            <button onClick={() => setActiveDisplayTab('brightness')} className={cn("flex flex-col items-center justify-center p-4 rounded-lg border-2 cursor-pointer hover:bg-muted/50 transition-colors h-24", activeDisplayTab === 'brightness' ? "border-foreground bg-muted/50" : "border-gray-200")}>
                                <Sun className="h-7 w-7 mb-1" />
                                <span className="text-sm font-medium">Brightness</span>
                            </button>
                            <button onClick={() => setActiveDisplayTab('fonts')} className={cn("flex flex-col items-center justify-center p-4 rounded-lg border-2 cursor-pointer hover:bg-muted/50 transition-colors h-24", activeDisplayTab === 'fonts' ? "border-foreground bg-muted/50" : "border-gray-200")}>
                                <Type className="h-7 w-7 mb-1" />
                                <span className="text-sm font-medium">Fonts</span>
                            </button>
                            <button onClick={() => setActiveDisplayTab('layout')} className={cn("flex flex-col items-center justify-center p-4 rounded-lg border-2 cursor-pointer hover:bg-muted/50 transition-colors h-24", activeDisplayTab === 'layout' ? "border-foreground bg-muted/50" : "border-gray-200")}>
                                <LayoutGrid className="h-7 w-7 mb-1" />
                                <span className="text-sm font-medium">Layout</span>
                            </button>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {activeDisplayTab === 'theme' && (
                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <Label htmlFor="dark-mode" className="font-semibold text-base flex items-center">
                                            <Moon className="mr-2 h-4 w-4" /> Dark Mode
                                        </Label>
                                        <p className="text-sm text-muted-foreground">Toggle between light and dark themes for the dashboard.</p>
                                    </div>
                                    <Switch id="dark-mode" />
                                </div>
                            </div>
                        )}
                        {activeDisplayTab === 'brightness' && (
                             <div className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="brightness" className="font-semibold text-base">Screen Brightness</Label>
                                    <p className="text-sm text-muted-foreground">Adjust the brightness of the screen.</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <Sun className="h-5 w-5 text-muted-foreground" />
                                    <Slider defaultValue={[50]} max={100} step={1} />
                                    <Moon className="h-5 w-5 text-muted-foreground" />
                                </div>
                            </div>
                        )}
                        {activeDisplayTab === 'fonts' && (
                             <div className="space-y-6">
                                 <div className="space-y-2">
                                    <Label className="font-semibold text-base">Font Size</Label>
                                    <p className="text-sm text-muted-foreground">Choose your preferred font size for the interface.</p>
                                 </div>
                                <RadioGroup defaultValue="medium" className="grid grid-cols-3 gap-4">
                                    <div>
                                        <RadioGroupItem value="small" id="small" className="peer sr-only" />
                                        <Label htmlFor="small" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                                            <FontSize className="h-6 w-6 mb-2" />
                                            <span className="font-semibold">Small</span>
                                        </Label>
                                    </div>
                                    <div>
                                        <RadioGroupItem value="medium" id="medium" className="peer sr-only" />
                                        <Label htmlFor="medium" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                                            <FontSize className="h-8 w-8 mb-2" />
                                            <span className="font-semibold">Medium</span>
                                        </Label>
                                    </div>
                                    <div>
                                        <RadioGroupItem value="large" id="large" className="peer sr-only" />
                                        <Label htmlFor="large" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                                            <FontSize className="h-10 w-10 mb-2" />
                                            <span className="font-semibold">Large</span>
                                        </Label>
                                    </div>
                                </RadioGroup>
                            </div>
                        )}
                        {activeDisplayTab === 'layout' && (
                             <div className="space-y-6">
                                 <div className="space-y-2">
                                    <Label className="font-semibold text-base">Sidebar Style</Label>
                                     <p className="text-sm text-muted-foreground">Change the appearance of the main sidebar.</p>
                                 </div>
                                <RadioGroup defaultValue="default" className="grid grid-cols-2 gap-4">
                                    <div>
                                        <RadioGroupItem value="default" id="default-sidebar" className="peer sr-only" />
                                        <Label htmlFor="default-sidebar" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                                            Default
                                        </Label>
                                    </div>
                                    <div>
                                        <RadioGroupItem value="floating" id="floating-sidebar" className="peer sr-only" />
                                        <Label htmlFor="floating-sidebar" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                                            Floating
                                        </Label>
                                    </div>
                                </RadioGroup>
                            </div>
                        )}
                    </div>
                </TabsContent>
                <TabsContent value="preferences" className="p-6 space-y-8">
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
                     </div>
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
