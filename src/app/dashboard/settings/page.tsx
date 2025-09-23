
'use client';

import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { X, Home, Building, Hotel, BedDouble, Wifi, Tv, Wind, Droplets, Snowflake, CookingPot, Sparkles, Shirt, Settings as SettingsIcon, Palette, SlidersHorizontal, Cog } from 'lucide-react';
import React from 'react';

const amenities = [
  { name: 'Wifi', icon: <Wifi className="h-5 w-5" />, selected: true },
  { name: 'Washer', icon: <Droplets className="h-5 w-5" />, selected: false },
  { name: 'Air Conditioner', icon: <Wind className="h-5 w-5" />, selected: false },
  { name: 'Kitchen', icon: <CookingPot className="h-5 w-5" />, selected: false },
  { name: 'Dryer', icon: <Snowflake className="h-5 w-5" />, selected: false },
  { name: 'Heating', icon: <Sparkles className="h-5 w-5" />, selected: false },
  { name: 'Dedicated Workspace', icon: <Building className="h-5 w-5" />, selected: true },
  { name: 'TV', icon: <Tv className="h-5 w-5" />, selected: false },
  { name: 'Iron', icon: <Shirt className="h-5 w-5" />, selected: false },
];

export default function SettingsPage() {
  const [selectedAmenities, setSelectedAmenities] = React.useState<string[]>(
    amenities.filter(a => a.selected).map(a => a.name)
  );

  const toggleAmenity = (amenityName: string) => {
    setSelectedAmenities(prev =>
      prev.includes(amenityName)
        ? prev.filter(name => name !== amenityName)
        : [...prev, amenityName]
    );
  };
    
  return (
    <div className="flex flex-col h-full bg-background">
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-background px-4 sm:px-6">
            <h1 className="text-lg font-semibold">Settings</h1>
            <Button variant="ghost" size="icon" className="h-8 w-8">
                <X className="h-5 w-5" />
            </Button>
        </header>

        <main className="flex-1 overflow-y-auto">
            <Tabs defaultValue="preferences" className="h-full">
                <div className="border-b">
                    <TabsList className="h-auto p-0 bg-transparent gap-4 px-4 sm:px-6">
                        <TabsTrigger value="general" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none text-muted-foreground p-3">
                            <SettingsIcon className="h-5 w-5 mr-2" />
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
                <TabsContent value="display" className="p-6">
                    <p className="text-muted-foreground">Display settings will go here.</p>
                </TabsContent>
                <TabsContent value="preferences" className="p-6 space-y-8">
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Property Type</h3>
                        <RadioGroup defaultValue="guesthouse" className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <RadioGroupItem value="house" id="house" className="peer sr-only" />
                            <Label htmlFor="house" className="flex flex-col items-center justify-center p-4 rounded-lg border-2 border-gray-200 cursor-pointer peer-data-[state=checked]:border-foreground peer-data-[state=checked]:bg-muted/50 hover:bg-muted/50 transition-colors h-24">
                                <Home className="h-7 w-7 mb-1" />
                                <span className="text-sm font-medium">House</span>
                            </Label>
                            <RadioGroupItem value="apartment" id="apartment" className="peer sr-only" />
                            <Label htmlFor="apartment" className="flex flex-col items-center justify-center p-4 rounded-lg border-2 border-gray-200 cursor-pointer peer-data-[state=checked]:border-foreground peer-data-[state=checked]:bg-muted/50 hover:bg-muted/50 transition-colors h-24">
                                <Building className="h-7 w-7 mb-1" />
                                <span className="text-sm font-medium">Apartment</span>
                            </Label>
                            <RadioGroupItem value="guesthouse" id="guesthouse" className="peer sr-only" />
                            <Label htmlFor="guesthouse" className="flex flex-col items-center justify-center p-4 rounded-lg border-2 border-foreground bg-muted/50 cursor-pointer h-24">
                                <BedDouble className="h-7 w-7 mb-1" />
                                <span className="text-sm font-medium">Guesthouse</span>
                            </Label>
                            <RadioGroupItem value="hotel" id="hotel" className="peer sr-only" />
                            <Label htmlFor="hotel" className="flex flex-col items-center justify-center p-4 rounded-lg border-2 border-gray-200 cursor-pointer peer-data-[state=checked]:border-foreground peer-data-[state=checked]:bg-muted/50 hover:bg-muted/50 transition-colors h-24">
                                <Hotel className="h-7 w-7 mb-1" />
                                <span className="text-sm font-medium">Hotel</span>
                            </Label>
                        </RadioGroup>
                    </div>
                    <Separator />
                    <div>
                        <h3 className="text-lg font-semibold mb-1">Amenities</h3>
                        <p className="text-sm text-muted-foreground mb-4">Essentials</p>
                        <div className="flex flex-wrap gap-3">
                            {amenities.map(amenity => (
                                <Button
                                    key={amenity.name}
                                    variant={selectedAmenities.includes(amenity.name) ? 'default' : 'outline'}
                                    className={cn('rounded-full px-5 h-9', selectedAmenities.includes(amenity.name) && 'bg-foreground text-background hover:bg-foreground/90')}
                                    onClick={() => toggleAmenity(amenity.name)}
                                >
                                    {selectedAmenities.includes(amenity.name) && React.cloneElement(amenity.icon, {className: "h-4 w-4 mr-2"})}
                                    {amenity.name}
                                </Button>
                            ))}
                        </div>
                        <Button variant="link" className="p-0 mt-4 text-foreground font-semibold underline">
                            Show more...
                        </Button>
                    </div>
                    <Separator />
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Booking Options</h3>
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
