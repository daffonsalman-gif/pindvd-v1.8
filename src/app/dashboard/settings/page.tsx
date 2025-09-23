'use client';

import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { X, SlidersHorizontal, Cog, Palette, Type, LayoutGrid, Sun, Moon, Weight, TextCursorInput, Columns, Eye, Monitor, Smartphone, Rows, BookUser, Timer, AlignJustify, User, Upload, Languages, MapPin, Bell, KeyRound, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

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
            <Tabs defaultValue="general" className="h-full">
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

                <TabsContent value="general" className="p-6 space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Account</CardTitle>
                            <CardDescription>Manage your account details.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                                    <User className="w-8 h-8 text-muted-foreground" />
                                </div>
                                <Button variant="outline"><Upload className="w-4 h-4 mr-2" /> Upload Picture</Button>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="username">Username</Label>
                                <Input id="username" defaultValue="daffonm" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" defaultValue="daffon.m@pindvd.com" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Language & Region</CardTitle>
                            <CardDescription>Set your preferred language and timezone.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="language"><Languages className="w-4 h-4 mr-2 inline-block" />Language</Label>
                                <Select defaultValue="en-us">
                                    <SelectTrigger id="language"><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="en-us">English (United States)</SelectItem>
                                        <SelectItem value="es-es">Español (España)</SelectItem>
                                        <SelectItem value="fr-fr">Français (France)</SelectItem>
                                        <SelectItem value="id-id">Bahasa Indonesia</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="timezone"><MapPin className="w-4 h-4 mr-2 inline-block" />Timezone</Label>
                                <Select defaultValue="gmt-7">
                                    <SelectTrigger id="timezone"><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="gmt-8">(GMT-08:00) Pacific Time</SelectItem>
                                        <SelectItem value="gmt-7">(GMT-07:00) Mountain Time</SelectItem>
                                        <SelectItem value="gmt-5">(GMT-05:00) Eastern Time</SelectItem>
                                        <SelectItem value="gmt+1">(GMT+01:00) Central European Time</SelectItem>
                                        <SelectItem value="gmt+7">(GMT+07:00) Jakarta, Vietnam</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </CardContent>
                    </Card>

                     <Card>
                        <CardHeader>
                            <CardTitle>Notifications</CardTitle>
                            <CardDescription>Manage how you receive notifications.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                           <div className="flex items-center justify-between">
                                <div>
                                    <Label className="font-semibold flex items-center"><Bell className="w-4 h-4 mr-2" />Push Notifications</Label>
                                    <p className="text-sm text-muted-foreground">Receive push notifications on this device.</p>
                                </div>
                                <Switch id="push-notifications" />
                            </div>
                            <Separator />
                             <div className="space-y-1">
                                <Label className="font-semibold">Email Notifications</Label>
                                <div className="flex items-center justify-between">
                                    <p className="text-sm text-muted-foreground">Product updates and news</p>
                                    <Switch id="email-news" defaultChecked/>
                                </div>
                                <div className="flex items-center justify-between">
                                    <p className="text-sm text-muted-foreground">Comments and replies</p>
                                    <Switch id="email-comments" defaultChecked/>
                                </div>
                                 <div className="flex items-center justify-between">
                                    <p className="text-sm text-muted-foreground">Security alerts</p>
                                    <Switch id="email-security" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Security</CardTitle>
                            <CardDescription>Keep your account secure.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div className="flex items-center justify-between">
                                <div>
                                    <Label className="font-semibold flex items-center"><KeyRound className="w-4 h-4 mr-2" />Password</Label>
                                    <p className="text-sm text-muted-foreground">Last changed on March 2, 2024</p>
                                </div>
                                <Button variant="outline">Change Password</Button>
                            </div>
                            <Separator/>
                            <div className="flex items-center justify-between">
                                <div>
                                    <Label className="font-semibold">Two-Factor Authentication</Label>
                                    <p className="text-sm text-muted-foreground">Protect your account with an extra layer of security.</p>
                                </div>
                                <Button variant="outline">Enable 2FA</Button>
                            </div>
                        </CardContent>
                    </Card>

                     <Card className="border-destructive">
                        <CardHeader>
                            <CardTitle className="text-destructive">Danger Zone</CardTitle>
                        </CardHeader>
                        <CardContent>
                           <div className="flex items-center justify-between">
                                <div>
                                    <Label className="font-semibold">Delete Account</Label>
                                    <p className="text-sm text-muted-foreground">Permanently delete your account and all of your content.</p>
                                </div>
                                <Button variant="destructive"><Trash2 className="w-4 h-4 mr-2" />Delete Account</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="display" className="p-6 space-y-8">
                    <button onClick={() => setActiveDisplayTab('theme')} className={cn("flex flex-col items-center justify-center p-4 rounded-lg border-2 cursor-pointer hover:bg-muted/50 transition-colors h-24 w-full text-left", activeDisplayTab === 'theme' ? "border-primary bg-muted" : "border-border")}>
                        <h3 className="text-lg font-semibold mb-4">Display Settings</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
                                <button onClick={(e) => { e.stopPropagation(); setActiveDisplayTab('theme')}} className={cn("flex flex-col items-center justify-center p-4 rounded-lg border-2 cursor-pointer hover:bg-muted/50 transition-colors h-24", activeDisplayTab === 'theme' ? "border-primary bg-muted" : "border-border")}>
                                    <Palette className="h-7 w-7 mb-1" />
                                    <span className="text-sm font-medium">Theme</span>
                                </button>
                                <button onClick={(e) => { e.stopPropagation(); setActiveDisplayTab('brightness')}} className={cn("flex flex-col items-center justify-center p-4 rounded-lg border-2 cursor-pointer hover:bg-muted/50 transition-colors h-24", activeDisplayTab === 'brightness' ? "border-primary bg-muted" : "border-border")}>
                                    <Sun className="h-7 w-7 mb-1" />
                                    <span className="text-sm font-medium">Brightness</span>
                                </button>
                                <button onClick={(e) => { e.stopPropagation(); setActiveDisplayTab('fonts')}} className={cn("flex flex-col items-center justify-center p-4 rounded-lg border-2 cursor-pointer hover:bg-muted/50 transition-colors h-24", activeDisplayTab === 'fonts' ? "border-primary bg-muted" : "border-border")}>
                                    <Type className="h-7 w-7 mb-1" />
                                    <span className="text-sm font-medium">Fonts</span>
                                </button>
                                <button onClick={(e) => { e.stopPropagation(); setActiveDisplayTab('layout')}} className={cn("flex flex-col items-center justify-center p-4 rounded-lg border-2 cursor-pointer hover:bg-muted/50 transition-colors h-24", activeDisplayTab === 'layout' ? "border-primary bg-muted" : "border-border")}>
                                    <LayoutGrid className="h-7 w-7 mb-1" />
                                    <span className="text-sm font-medium">Layout</span>
                                </button>
                        </div>
                    </button>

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
                                     <div className="grid grid-cols-3 gap-4">
                                        <button className={cn("flex items-center justify-center p-3 rounded-md border-2", "border-primary")}>Normal</button>
                                        <button className={cn("flex items-center justify-center p-3 rounded-md border-2", "border-muted")}>Medium</button>
                                        <button className={cn("flex items-center justify-center p-3 rounded-md border-2", "border-muted")}>High</button>
                                    </div>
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
                                    <div className="grid grid-cols-3 gap-4">
                                        <button className={cn("flex flex-col items-center justify-center rounded-md border-2 p-4", "border-muted")}>
                                            <Type className="h-6 w-6 mb-2" />
                                            <span className="font-semibold">Small</span>
                                        </button>
                                        <button className={cn("flex flex-col items-center justify-center rounded-md border-2 p-4", "border-primary")}>
                                            <Type className="h-8 w-8 mb-2" />
                                            <span className="font-semibold">Medium</span>
                                        </button>
                                        <button className={cn("flex flex-col items-center justify-center rounded-md border-2 p-4", "border-muted")}>
                                            <Type className="h-10 w-10 mb-2" />
                                            <span className="font-semibold">Large</span>
                                        </button>
                                    </div>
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
                                     <div className="grid grid-cols-3 gap-4">
                                        <button className={cn("flex items-center justify-center p-3 rounded-md border-2 font-light", "border-muted")}>Light</button>
                                        <button className={cn("flex items-center justify-center p-3 rounded-md border-2 font-normal", "border-primary")}>Normal</button>
                                        <button className={cn("flex items-center justify-center p-3 rounded-md border-2 font-bold", "border-muted")}>Bold</button>
                                    </div>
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
                                    <div className="grid grid-cols-2 gap-4">
                                        <button className={cn("flex flex-col items-center justify-center rounded-md border-2 p-4", "border-primary")}>
                                            Default
                                        </button>
                                        <button className={cn("flex flex-col items-center justify-center rounded-md border-2 p-4", "border-muted")}>
                                            Floating
                                        </button>
                                    </div>
                                </div>
                                <div>
                                    <Label className="font-semibold text-base">Dashboard Density</Label>
                                    <p className="text-sm text-muted-foreground mb-3">Adjust the spacing and size of dashboard elements.</p>
                                    <div className="grid grid-cols-2 gap-4">
                                        <button className={cn("flex items-center justify-center p-3 rounded-md border-2", "border-muted")}><Columns className="h-5 w-5 mr-2" />Compact</button>
                                        <button className={cn("flex items-center justify-center p-3 rounded-md border-2", "border-primary")}><Rows className="h-5 w-5 mr-2" />Comfortable</button>
                                    </div>
                                </div>
                                <div>
                                    <Label className="font-semibold text-base">Navigation Style</Label>
                                    <p className="text-sm text-muted-foreground mb-3">How navigation items in the sidebar are displayed.</p>
                                    <div className="grid grid-cols-2 gap-4">
                                        <button className={cn("flex items-center justify-center p-3 rounded-md border-2", "border-primary")}><AlignJustify className="h-5 w-5 mr-2" />Icons & Text</button>
                                        <button className={cn("flex items-center justify-center p-3 rounded-md border-2", "border-muted")}><Eye className="h-5 w-5 mr-2" />Icons Only</button>
                                    </div>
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
