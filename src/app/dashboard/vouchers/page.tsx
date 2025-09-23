
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Bell, Share2, Wand2 } from 'lucide-react';

export default function VouchersPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Vouchers</h1>
        <Button variant="ghost" size="icon">
          <Bell className="h-6 w-6" />
        </Button>
      </div>

      <div className="p-4 sm:p-6 md:p-8 rounded-2xl bg-gradient-to-b from-green-50/50 via-teal-50/20 to-transparent">
        <Card>
          <CardContent className="p-4 flex items-center gap-2">
            <div className="flex-grow flex items-center gap-2 bg-muted/50 rounded-lg p-2">
              <p className="text-muted-foreground text-sm font-medium pl-2">
                My Lynkid:
              </p>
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

        <Card className="mt-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-2">Voucher List</h2>
            <p className="text-muted-foreground text-sm max-w-xl">
              Now, discount vouchers can be applied to all products in the cart at checkout. Lynk.id only allows the use of one voucher code per checkout. You can set the voucher to be valid only for certain products
            </p>
            <Button variant="outline" className="w-full mt-6 text-green-600 border-green-600 hover:bg-green-50 hover:text-green-700">
                Create New Voucher
            </Button>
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
      </div>


      <div className="fixed bottom-8 right-8">
        <Button size="icon" className="rounded-full w-14 h-14 bg-green-500 hover:bg-green-600 text-white">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
            </svg>
        </Button>
      </div>
    </div>
  );
}
