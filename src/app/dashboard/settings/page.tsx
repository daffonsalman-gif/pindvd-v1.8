
'use client';

import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { X, SlidersHorizontal, Cog, Palette, Type, LayoutGrid, Sun, Moon, Weight, TextCursorInput, Columns, Eye, Monitor, Smartphone, Rows, BookUser, Timer, AlignJustify } from 'lucide-react';
import React, { useState } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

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
                            <button onClick={() => setActiveDisplayTab('theme')} className={cn("flex flex-col items-center justify-center p-4 rounded-lg border-2 cursor-pointer hover:bg-muted/50 transition-colors h-24", activeDisplayTab === 'theme' ? "border-primary bg-muted" : "border-border")}>
                                <Palette className="h-7 w-7 mb-1" />
                                <span className="text-sm font-medium">Theme</span>
                            </button>
                            <button onClick={() => setActiveDisplayTab('brightness')} className={cn("flex flex-col items-center justify-center p-4 rounded-lg border-2 cursor-pointer hover:bg-muted/50 transition-colors h-24", activeDisplayTab === 'brightness' ? "border-primary bg-muted" : "border-border")}>
                                <Sun className="h-7 w-7 mb-1" />
                                <span className="text-sm font-medium">Brightness</span>
                            </button>
                            <button onClick={() => setActiveDisplayTab('fonts')} className={cn("flex flex-col items-center justify-center p-4 rounded-lg border-2 cursor-pointer hover:bg-muted/50 transition-colors h-24", activeDisplayTab === 'fonts' ? "border-primary bg-muted" : "border-border")}>
                                <Type className="h-7 w-7 mb-1" />
                                <span className="text-sm font-medium">Fonts</span>
                            </button>
                            <button onClick={() => setActiveDisplayTab('layout')} className={cn("flex flex-col items-center justify-center p-4 rounded-lg border-2 cursor-pointer hover:bg-muted/50 transition-colors h-24", activeDisplayTab === 'layout' ? "border-primary bg-muted" : "border-border")}>
                                <LayoutGrid className="h-7 w-7 mb-1" />
                                <span className="text-sm font-medium">Layout</span>
                            </button>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {activeDisplayTab === 'theme' && (
                            <div className="space-y-8">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <Label className="font-semibold text-base flex items-center">Dark Mode</Label>
                                        <p className="text-sm text-muted-foreground">Toggle between light and dark themes for the dashboard.</p>
                                    </div>
                                    <Switch id="dark-mode" />
                                </div>
                                <div>
                                    <Label className="font-semibold text-base">Accent Color</Label>
                                    <p className="text-sm text-muted-foreground mb-3">Choose the primary accent color for UI elements.</p>
                                    <div className="flex items-center gap-2">
                                        <button className="h-8 w-8 rounded-full bg-blue-500 ring-2 ring-offset-2 ring-blue-500 ring-offset-background"></button>
                                        <button className="h-8 w-8 rounded-full bg-red-500"></button>
                                        <button className="h-8 w-8 rounded-full bg-green-500"></button>
                                        <button className="h-8 w-8 rounded-full bg-yellow-500"></button>
                                        <button className="h-8 w-8 rounded-full bg-purple-500"></button>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <Label className="font-semibold text-base flex items-center">Sync with System</Label>
                                        <p className="text-sm text-muted-foreground">Automatically switch between light/dark mode.</p>
                                    </div>
                                    <Switch id="sync-system" />
                                </div>
                                <div>
                                    <Label htmlFor="contrast" className="font-semibold text-base">Contrast</Label>
                                    <p className="text-sm text-muted-foreground mb-3">Adjust the visual contrast of UI elements.</p>
                                    <RadioGroup defaultValue="normal" id="contrast" className="grid grid-cols-3 gap-4">
                                        <Label htmlFor="contrast-normal" className="flex items-center justify-center p-3 rounded-md border-2 border-muted peer-data-[state=checked]:border-primary cursor-pointer">Normal</Label>
                                        <RadioGroupItem value="normal" id="contrast-normal" className="sr-only peer" />
                                        <Label htmlFor="contrast-medium" className="flex items-center justify-center p-3 rounded-md border-2 border-muted peer-data-[state=checked]:border-primary cursor-pointer">Medium</Label>
                                        <RadioGroupItem value="medium" id="contrast-medium" className="sr-only peer" />
                                        <Label htmlFor="contrast-high" className="flex items-center justify-center p-3 rounded-md border-2 border-muted peer-data-[state=checked]:border-primary cursor-pointer">High</Label>
                                        <RadioGroupItem value="high" id="contrast-high" className="sr-only peer" />
                                    </RadioGroup>
                                </div>
                                <div>
                                    <Label htmlFor="color-blind-mode" className="font-semibold text-base">Color Blind Mode</Label>
                                    <p className="text-sm text-muted-foreground mb-3">Adjust colors for different types of color vision deficiency.</p>
                                    <Select defaultValue="none">
                                        <SelectTrigger id="color-blind-mode"><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="none">None</SelectItem>
                                            <SelectItem value="protanopia">Protanopia</SelectItem>
                                            <SelectItem value="deuteranopia">Deuteranopia</SelectItem>
                                            <SelectItem value="tritanopia">Tritanopia</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <Label className="font-semibold text-base flex items-center">Reduce Motion</Label>
                                        <p className="text-sm text-muted-foreground">Simplify animations and transitions.</p>
                                    </div>
                                    <Switch id="reduce-motion" />
                                </div>
                            </div>
                        )}
                        {activeDisplayTab === 'brightness' && (
                             <div className="space-y-8">
                                <div>
                                    <Label className="font-semibold text-base">Screen Brightness</Label>
                                    <p className="text-sm text-muted-foreground mb-3">Adjust the brightness of the screen.</p>
                                    <div className="flex items-center gap-4">
                                        <Sun className="h-5 w-5 text-muted-foreground" />
                                        <Slider defaultValue={[50]} max={100} step={1} />
                                        <Moon className="h-5 w-5 text-muted-foreground" />
                                    </div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <Label className="font-semibold text-base">Auto-Brightness</Label>
                                        <p className="text-sm text-muted-foreground">Adjust brightness automatically based on ambient light.</p>
                                    </div>
                                    <Switch id="auto-brightness" defaultChecked />
                                </div>
                                <div>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="font-semibold text-base">Night Light</Label>
                                            <p className="text-sm text-muted-foreground">Shift colors to the warmer end of the spectrum at night.</p>
                                        </div>
                                        <Switch id="night-light" />
                                    </div>
                                    <div className="flex items-center gap-4 mt-3">
                                        <Label className="text-sm">Warmth:</Label>
                                        <Slider defaultValue={[30]} max={100} step={1} />
                                    </div>
                                </div>
                                <div>
                                    <Label className="font-semibold text-base">Blue Light Filter</Label>
                                    <p className="text-sm text-muted-foreground mb-3">Reduce eye strain by filtering out blue light.</p>
                                    <Slider defaultValue={[20]} max={100} step={1} />
                                </div>
                                <div>
                                    <Label htmlFor="auto-lock" className="font-semibold text-base">Auto-Lock Timer</Label>
                                    <p className="text-sm text-muted-foreground mb-3">Set the time before the screen automatically turns off.</p>
                                    <Select defaultValue="5">
                                        <SelectTrigger id="auto-lock"><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="1">1 Minute</SelectItem>
                                            <SelectItem value="5">5 Minutes</SelectItem>
                                            <SelectItem value="15">15 Minutes</SelectItem>
                                            <SelectItem value="never">Never</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <Label htmlFor="screensaver" className="font-semibold text-base">Screen Saver</Label>
                                    <p className="text-sm text-muted-foreground mb-3">Choose what to display when the screen is idle.</p>
                                    <Select defaultValue="clock">
                                        <SelectTrigger id="screensaver"><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="none">None</SelectItem>
                                            <SelectItem value="clock">Digital Clock</SelectItem>
                                            <SelectItem value="photos">Photo Gallery</SelectItem>
                                            <SelectItem value="blank">Blank Screen</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        )}
                        {activeDisplayTab === 'fonts' && (
                             <div className="space-y-8">
                                 <div>
                                    <Label className="font-semibold text-base">Font Size</Label>
                                    <p className="text-sm text-muted-foreground mb-3">Choose your preferred font size for the interface.</p>
                                    <RadioGroup defaultValue="medium" className="grid grid-cols-3 gap-4">
                                        <div>
                                            <RadioGroupItem value="small" id="small" className="peer sr-only" />
                                            <Label htmlFor="small" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                                                <Type className="h-6 w-6 mb-2" />
                                                <span className="font-semibold">Small</span>
                                            </Label>
                                        </div>
                                        <div>
                                            <RadioGroupItem value="medium" id="medium" className="peer sr-only" />
                                            <Label htmlFor="medium" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                                                <Type className="h-8 w-8 mb-2" />
                                                <span className="font-semibold">Medium</span>
                                            </Label>
                                        </div>
                                        <div>
                                            <RadioGroupItem value="large" id="large" className="peer sr-only" />
                                            <Label htmlFor="large" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                                                <Type className="h-10 w-10 mb-2" />
                                                <span className="font-semibold">Large</span>
                                            </Label>
                                        </div>
                                    </RadioGroup>
                                </div>
                                <div>
                                    <Label htmlFor="font-family" className="font-semibold text-base">Font Family</Label>
                                    <p className="text-sm text-muted-foreground mb-3">Select the typeface for the application.</p>
                                    <Select defaultValue="inter">
                                        <SelectTrigger id="font-family"><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="inter">Inter (Default)</SelectItem>
                                            <SelectItem value="roboto">Roboto</SelectItem>
                                            <SelectItem value="lato">Lato</SelectItem>
                                            <SelectItem value="monospace">Monospace</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <Label className="font-semibold text-base">Font Weight</Label>
                                    <p className="text-sm text-muted-foreground mb-3">Adjust the boldness of the text.</p>
                                    <RadioGroup defaultValue="normal" className="grid grid-cols-3 gap-4">
                                        <Label htmlFor="weight-light" className="flex items-center justify-center p-3 rounded-md border-2 border-muted peer-data-[state=checked]:border-primary cursor-pointer font-light">Light</Label>
                                        <RadioGroupItem value="light" id="weight-light" className="sr-only peer" />
                                        <Label htmlFor="weight-normal" className="flex items-center justify-center p-3 rounded-md border-2 border-muted peer-data-[state=checked]:border-primary cursor-pointer font-normal">Normal</Label>
                                        <RadioGroupItem value="normal" id="weight-normal" className="sr-only peer" />
                                        <Label htmlFor="weight-bold" className="flex items-center justify-center p-3 rounded-md border-2 border-muted peer-data-[state=checked]:border-primary cursor-pointer font-bold">Bold</Label>
                                        <RadioGroupItem value="bold" id="weight-bold" className="sr-only peer" />
                                    </RadioGroup>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <Label className="font-semibold text-base">Text Legibility</Label>
                                        <p className="text-sm text-muted-foreground">Increase legibility with enhanced contrast and spacing.</p>
                                    </div>
                                    <Switch id="text-legibility" />
                                </div>
                                <div>
                                    <Label className="font-semibold text-base">Line Height</Label>
                                    <p className="text-sm text-muted-foreground mb-3">Adjust the space between lines of text.</p>
                                    <Slider defaultValue={[1.5]} max={2.5} step={0.1} />
                                </div>
                                <div>
                                    <Label className="font-semibold text-base">Letter Spacing</Label>
                                    <p className="text-sm text-muted-foreground mb-3">Adjust the space between characters.</p>
                                    <Slider defaultValue={[0]} max={2} step={0.1} />
                                </div>
                            </div>
                        )}
                        {activeDisplayTab === 'layout' && (
                             <div className="space-y-8">
                                 <div>
                                    <Label className="font-semibold text-base">Sidebar Style</Label>
                                     <p className="text-sm text-muted-foreground mb-3">Change the appearance of the main sidebar.</p>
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
                                <div>
                                    <Label className="font-semibold text-base">Dashboard Density</Label>
                                    <p className="text-sm text-muted-foreground mb-3">Adjust the spacing and size of dashboard elements.</p>
                                    <RadioGroup defaultValue="comfortable" className="grid grid-cols-2 gap-4">
                                        <Label htmlFor="density-compact" className="flex items-center justify-center p-3 rounded-md border-2 border-muted peer-data-[state=checked]:border-primary cursor-pointer"><Columns className="h-5 w-5 mr-2" />Compact</Label>
                                        <RadioGroupItem value="compact" id="density-compact" className="sr-only peer" />
                                        <Label htmlFor="density-comfortable" className="flex items-center justify-center p-3 rounded-md border-2 border-muted peer-data-[state=checked]:border-primary cursor-pointer"><Rows className="h-5 w-5 mr-2" />Comfortable</Label>
                                        <RadioGroupItem value="comfortable" id="density-comfortable" className="sr-only peer" />
                                    </RadioGroup>
                                </div>
                                <div>
                                    <Label className="font-semibold text-base">Navigation Style</Label>
                                    <p className="text-sm text-muted-foreground mb-3">How navigation items in the sidebar are displayed.</p>
                                    <RadioGroup defaultValue="icon-text" className="grid grid-cols-2 gap-4">
                                        <Label htmlFor="nav-icon-text" className="flex items-center justify-center p-3 rounded-md border-2 border-muted peer-data-[state=checked]:border-primary cursor-pointer"><AlignJustify className="h-5 w-5 mr-2" />Icons & Text</Label>
                                        <RadioGroupItem value="icon-text" id="nav-icon-text" className="sr-only peer" />
                                        <Label htmlFor="nav-icon-only" className="flex items-center justify-center p-3 rounded-md border-2 border-muted peer-data-[state=checked]:border-primary cursor-pointer"><Eye className="h-5 w-5 mr-2" />Icons Only</Label>
                                        <RadioGroupItem value="icon-only" id="nav-icon-only" className="sr-only peer" />
                                    </RadioGroup>
                                </div>
                                 <div className="flex items-center justify-between">
                                    <div>
                                        <Label className="font-semibold text-base">Show Avatars</Label>
                                        <p className="text-sm text-muted-foreground">Display user avatars in lists and comments.</p>
                                    </div>
                                    <Switch id="show-avatars" defaultChecked/>
                                </div>
                                <div>
                                    <Label htmlFor="start-page" className="font-semibold text-base">Start Page</Label>
                                    <p className="text-sm text-muted-foreground mb-3">Choose the default page to show after logging in.</p>
                                    <Select defaultValue="home">
                                        <SelectTrigger id="start-page"><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="home">Home</SelectItem>
                                            <SelectItem value="my-pin">My Pin</SelectItem>
                                            <SelectItem value="statistics">Statistics</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <Label className="font-semibold text-base">Floating Header</Label>
                                        <p className="text-sm text-muted-foreground">The main header will detach and float on scroll.</p>
                                    </div>
                                    <Switch id="floating-header" />
                                </div>
                            </div>
                        )}
                        <div className="space-y-6 pt-8">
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

    