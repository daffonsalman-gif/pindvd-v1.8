'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Share2,
  Wand2,
  Image as ImageIcon,
  User,
  Lock,
  Upload,
  Smile,
  Info,
  Bell
} from 'lucide-react';
import { PhonePreview } from '@/components/dashboard/phone-preview';

const templates = [
  { name: "I'm Feeling Lucky", id: 'lucky', pro: true, style: 'dashed' },
  { name: 'Classic', id: 'classic', pro: false },
  { name: 'City Vibes', id: 'city', pro: false },
  { name: 'Splash Wave', id: 'splash', pro: false },
  { name: 'Purple Doodle', id: 'purple', pro: true },
  { name: 'Orange Doodle', id: 'orange', pro: true },
  { name: 'Sunset Mountain', id: 'sunset', pro: true },
  { name: 'Pink Sea', id: 'pinksea', pro: true },
  { name: 'Grinch', id: 'grinch', pro: true },
  { name: 'Funky', id: 'funky', pro: true },
  { name: 'Tropics', id: 'tropics', pro: true },
];

export default function AppearancePage() {
  const socialLinks = [
    'Telegram',
    'Website',
    'Email',
    'Discord',
    'Tiktok',
    'Instagram',
    'Youtube',
    'Twitch',
    'Linkedin',
    'Twitter',
    'Facebook',
    'Behance',
    'Dribbble',
    'Whatsapp',
    'Spotify',
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-2 space-y-8">
        <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold">Appearance</h1>
            <Button variant="ghost" size="icon">
                <Bell className="h-6 w-6" />
            </Button>
        </div>

        <Card>
          <CardContent className="p-4 flex flex-col sm:flex-row items-center gap-2">
            <div className="flex-grow flex items-center gap-2 bg-muted/50 rounded-lg p-2 w-full">
              <p className="text-muted-foreground text-sm font-medium pl-2">
                My Pin:
              </p>
              <Input
                defaultValue="https://pindvd.com/daffonm"
                className="bg-transparent border-none focus-visible:ring-0 text-sm"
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
          <div className="flex items-center gap-2">
            <h3 className="font-medium text-lg">Layout</h3>
            <Badge variant="secondary">PRO</Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            This change will affect your product detail page as well
          </p>

          <RadioGroup defaultValue="classic" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <RadioGroupItem
                value="classic"
                id="classic-layout"
                className="peer sr-only"
              />
              <Label
                htmlFor="classic-layout"
                className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
              >
                <div className="w-24 h-32 rounded-lg bg-muted flex flex-col items-center justify-between p-2">
                  <div className="w-full h-10 bg-muted-foreground/20 rounded-sm flex items-center justify-center">
                    <ImageIcon className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-8 h-8 rounded-full bg-muted-foreground/20 flex items-center justify-center">
                      <User className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <p className="text-xs text-muted-foreground">@username</p>
                  </div>
                </div>
                <span className="mt-2 font-semibold">Classic</span>
              </Label>
            </div>
            <div>
              <RadioGroupItem
                value="modern"
                id="modern-layout"
                className="peer sr-only"
              />
              <Label
                htmlFor="modern-layout"
                className="relative flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 cursor-not-allowed opacity-50"
              >
                <Lock className="absolute top-2 right-2 h-4 w-4 text-muted-foreground" />
                <div className="w-24 h-32 rounded-lg bg-muted flex flex-col items-center justify-center p-2 text-center">
                  <div className="text-xs text-primary font-semibold p-2 bg-primary/10 rounded-md">
                    Upgrade to PRO
                  </div>
                </div>
                <span className="mt-2 font-semibold">Modern (without bar)</span>
              </Label>
            </div>
            <div>
              <RadioGroupItem
                value="clean"
                id="clean-layout"
                className="peer sr-only"
              />
              <Label
                htmlFor="clean-layout"
                className="relative flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 cursor-not-allowed opacity-50"
              >
                <Lock className="absolute top-2 right-2 h-4 w-4 text-muted-foreground" />
                <div className="w-24 h-32 rounded-lg bg-muted flex flex-col items-center justify-center p-2 text-center">
                  <div className="text-xs text-primary font-semibold p-2 bg-primary/10 rounded-md">
                    Upgrade to PRO
                  </div>
                </div>
                <span className="mt-2 font-semibold">
                  Clean (no profile picture)
                </span>
              </Label>
            </div>
          </RadioGroup>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="space-y-2">
            <h3 className="font-medium">Banner</h3>
            <Card className="aspect-[1200/628] w-full flex flex-col items-center justify-center bg-muted/50 border-dashed relative">
              <ImageIcon className="h-10 w-10 text-muted-foreground" />
              <p className="text-sm text-muted-foreground mt-2">
                Optimize banner size 1200 x 628 px
              </p>
              <Button
                size="icon"
                className="absolute bottom-4 right-4 rounded-full"
              >
                <Upload className="h-4 w-4" />
              </Button>
            </Card>
          </div>
          <div className="space-y-2">
            <h3 className="font-medium">Profile Image</h3>
            <div className="flex justify-center items-center">
              <div className="relative">
                <div className="w-32 h-32 rounded-full bg-muted/50 flex items-center justify-center border-dashed border-2">
                  <User className="h-16 w-16 text-muted-foreground" />
                </div>
                <Button
                  size="icon"
                  className="absolute bottom-1 right-1 rounded-full"
                >
                  <Upload className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-medium">About</h3>
          <div className="relative">
            <Textarea
              placeholder="I'm a Content Creator"
              className="pr-10"
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute bottom-2 right-2 h-8 w-8"
            >
              <Smile className="h-5 w-5 text-muted-foreground" />
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-medium">Color</h3>
          <div className="flex items-center gap-2">
            <div
              className="w-10 h-10 rounded-md border flex items-center justify-center"
              style={{ backgroundColor: 'hsl(var(--primary))' }}
            ></div>
            <Input value="#0a0a0a" className="w-40" readOnly />
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-medium">Social Links</h3>
          <div className="flex flex-wrap gap-2">
            {socialLinks.map((link) => (
              <Button key={link} variant="outline" className="rounded-full">
                {link}
              </Button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <h3 className="font-medium text-lg">Template</h3>
          </div>
          <RadioGroup defaultValue="classic" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {templates.map((template) => (
              <div key={template.id}>
                <RadioGroupItem
                  value={template.id}
                  id={template.id}
                  className="peer sr-only"
                  disabled={template.pro}
                />
                <Label
                  htmlFor={template.id}
                  className={`relative flex flex-col items-center justify-center rounded-md border-2 bg-popover p-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary ${
                    template.pro
                      ? 'cursor-not-allowed opacity-50'
                      : 'cursor-pointer'
                  }`}
                >
                  {template.pro && (
                    <Lock className="absolute top-1 right-1 h-3 w-3 text-muted-foreground" />
                  )}
                  <Card
                    className={`w-full h-36 flex items-center justify-center ${
                      template.style === 'dashed' ? 'border-dashed' : ''
                    }`}
                  >
                    <span className="text-sm font-semibold">
                      {template.name === "I'm Feeling Lucky" &&
                        "I'm Feeling Lucky"}
                    </span>
                  </Card>
                  <span className="mt-2 text-sm font-semibold">
                    {template.name}
                  </span>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <h3 className="font-medium text-lg">Custom appearance</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            Completely customize your Lynk profile. Change your background with
            colours, gradients and images. Choose a button style, change the
            typeface and more.
          </p>
        </div>

        <Card className="p-6">
          <h3 className="font-medium text-lg mb-4">Background</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <div className="flex flex-col items-center">
              <div className="w-full h-24 rounded-lg bg-teal-500 mb-2"></div>
              <p className="text-sm font-semibold">Flat Color</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-full h-24 rounded-lg bg-gradient-to-b from-teal-400 to-teal-600 mb-2"></div>
              <p className="text-sm font-semibold">Gradient Up</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-full h-24 rounded-lg bg-gradient-to-t from-teal-400 to-teal-600 mb-2"></div>
              <p className="text-sm font-semibold">Gradient Down</p>
            </div>
          </div>
          <Card className="border-dashed flex flex-col items-center justify-center p-6 text-center bg-muted/50 mb-4">
            <ImageIcon className="h-8 w-8 text-muted-foreground mb-2" />
            <p className="text-sm font-semibold">Upload Image</p>
          </Card>
          <div className="flex items-center gap-2">
            <Info className="h-4 w-4 text-muted-foreground" />
            <p className="text-xs text-muted-foreground">Upload image</p>
          </div>
          <div className="mt-4">
            <Label htmlFor="bgColor" className="text-sm font-medium">
              Background Color
            </Label>
            <div className="flex items-center gap-2 mt-1">
              <div
                className="w-10 h-10 rounded-md border"
                style={{ backgroundColor: '#459a86' }}
              ></div>
              <Input id="bgColor" value="#459a86" readOnly />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
                <h3 className="font-medium text-lg">CTA &amp; Purchase Button Style</h3>
                <Info className="h-4 w-4 text-muted-foreground" />
            </div>
            <Badge variant="secondary">PRO</Badge>
          </div>
           <p className="text-sm text-muted-foreground mb-6">
            This will apply to the "Compact Block Layout" and "Product Detail" buttons, allowing changes to all of your previous button styles. Product details with Flexible Input will not be affected.
          </p>
          
          <div className="space-y-6">
            <div>
              <Label className="text-sm font-medium">Button Style</Label>
              <RadioGroup defaultValue="fill" className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                <div>
                  <RadioGroupItem value="fill" id="fill" className="peer sr-only" />
                  <Label htmlFor="fill" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                    <Button>Call to Action</Button>
                    <span className="mt-2 text-sm font-semibold">Fill Color</span>
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="outline" id="outline" className="peer sr-only" />
                  <Label htmlFor="outline" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                    <Button variant="outline">Call to Action</Button>
                    <span className="mt-2 text-sm font-semibold">Outline Color</span>
                  </Label>
                </div>
              </RadioGroup>
            </div>
            
            <div>
              <Label className="text-sm font-medium">Button Shape</Label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
                 <Button variant="outline" className="h-12 rounded-md">Call to Action</Button>
                 <Button variant="outline" className="h-12 rounded-lg">Call to Action</Button>
                 <Button variant="outline" className="h-12 rounded-full">Call to Action</Button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="blockColor" className="text-sm font-medium">Block Color</Label>
                    <div className="flex items-center gap-2 mt-1">
                        <div className="w-10 h-10 rounded-md border" style={{backgroundColor: '#228695'}}></div>
                        <Input id="blockColor" value="#228695" readOnly/>
                    </div>
                </div>
                <div>
                    <Label htmlFor="textColor" className="text-sm font-medium">Text Color</Label>
                    <div className="flex items-center gap-2 mt-1">
                        <div className="w-10 h-10 rounded-md border" style={{backgroundColor: '#000000'}}></div>
                        <Input id="textColor" value="#000000" readOnly/>
                    </div>
                </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox id="soft-shadow" />
              <Label htmlFor="soft-shadow" className="text-sm font-medium">Apply soft shadow</Label>
            </div>

          </div>
        </Card>

      </div>
      <div className="hidden lg:block">
        <PhonePreview />
      </div>
    </div>
  );
}