
'use client';

import {
  Button
} from '@/components/ui/button';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Share2,
  Wand2,
  Bell,
  Filter,
  ListFilter,
  Search,
  FileX2,
} from 'lucide-react';

export default function MyPurchasePage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Purchased Contents</h1>
        <Button variant="ghost" size="icon">
          <Bell className="h-6 w-6" />
        </Button>
      </div>
      
      <Card>
        <CardContent className="p-4 flex items-center gap-2">
          <div className="flex-grow flex items-center gap-2 bg-muted/50 rounded-lg p-2">
              <p className="text-muted-foreground text-sm font-medium pl-2">My Lynkid:</p>
              <Input
              defaultValue="https://lynk.id/daffonm"
              className="bg-transparent border-none focus-visible:ring-0 text-sm"
              readOnly
              />
          </div>
          <Button variant="outline" size="sm">
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </Button>
          <Button size="sm">
            <Wand2 className="mr-2 h-4 w-4" />
            Customize URL
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Select>
                    <SelectTrigger>
                        <div className="flex items-center">
                            <Filter className="h-4 w-4 mr-2" />
                            <SelectValue placeholder="All contents" />
                        </div>
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All contents</SelectItem>
                        <SelectItem value="ebooks">E-books</SelectItem>
                        <SelectItem value="videos">Videos</SelectItem>
                        <SelectItem value="courses">Courses</SelectItem>
                    </SelectContent>
                </Select>
                <Button variant="outline" className="justify-start text-muted-foreground">
                    <ListFilter className="h-4 w-4 mr-2" />
                    Sorting
                </Button>
                 <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input placeholder="Search..." className="pl-10" />
                </div>
            </div>
            
            <p className="text-sm font-medium text-muted-foreground">Content Purchase Search Result</p>

            <div className="flex flex-col items-center justify-center text-center py-16 px-6 border-2 border-dashed rounded-lg bg-muted/20">
                <div className="p-4 bg-muted rounded-full mb-6">
                    <FileX2 className="h-10 w-10 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold">You don't have any purchased content</h3>
                <p className="text-muted-foreground mt-2 max-w-xs">
                    Content that you bought from your favourite creators will appear here
                </p>
            </div>
        </CardContent>
      </Card>
      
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

       <div className="fixed bottom-8 right-8">
        <Button size="icon" className="rounded-full w-14 h-14 bg-green-500 hover:bg-green-600 text-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3-3-3h-1a1 1 0 0 1-1-1v-2c0-1.7-1.3-3-3-3H9c-1.7 0-3 1.3-3 3v2a1 1 0 0 1-1 1H4c-2 0-3 1-3 3a7 7 0 0 0 7 7Z"/><path d="M12 2v4"/><path d="m16 4-3 3"/><path d="m8 4 3 3"/></svg>
        </Button>
      </div>

    </div>
  );
}
