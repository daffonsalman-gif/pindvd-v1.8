
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Bell,
  Users,
  Lock,
  Globe,
  ArrowDownUp,
  Calendar,
} from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

export default function AffiliatesPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Affiliates</h1>
        <Button variant="ghost" size="icon">
          <Bell className="h-6 w-6" />
        </Button>
      </div>

      <div className="p-4 sm:p-6 md:p-8 rounded-2xl bg-gradient-to-b from-green-50/50 via-teal-50/20 to-transparent">
        <h2 className="text-2xl font-bold mb-6">Affiliates</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="shadow-lg">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold">Private Affiliate</h3>
              <div className="flex items-start gap-4 mt-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Lock className="h-6 w-6 text-green-700" />
                </div>
                <p className="text-sm text-muted-foreground">
                  You can specify which account can be your affiliate including
                  custom commission fee. Your affiliate will receive special
                  URL link.
                </p>
              </div>
              <Button className="w-full mt-6 bg-black text-white hover:bg-gray-800">
                Set Up Private Affiliate
              </Button>
            </CardContent>
          </Card>
          <Card className="shadow-lg">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold">Public Affiliate</h3>
              <div className="flex items-start gap-4 mt-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Globe className="h-6 w-6 text-green-700" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Public Affiliate will enable all PINDVD users to become your
                  affiliate. Your product will be shown in the Affiliate Product
                  list. Subject to approval.
                </p>
              </div>
              <Button className="w-full mt-6 bg-black text-white hover:bg-gray-800">
                Set Up Public Affiliate
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-8 shadow-lg">
          <CardContent className="p-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm">
                  Private
                </Button>
                <Button variant="secondary" size="sm">
                  Public
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <ArrowDownUp className="h-4 w-4 mr-2" />
                  Sort
                </Button>
                <Button variant="outline" size="sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  Select date range
                </Button>
                <div className="flex items-center space-x-2">
                  <Switch id="all-times" defaultChecked />
                  <Label htmlFor="all-times">All times</Label>
                </div>
              </div>
            </div>

            <div className="mt-6 overflow-x-auto">
              <div className="min-w-full">
                <div className="grid grid-cols-4 gap-4 px-4 py-2 text-xs font-medium text-muted-foreground uppercase">
                  <div className="col-span-2">User ID</div>
                  <div className="text-right">Sales (RP)</div>
                  <div className="text-right">Affiliate Income (RP)</div>
                </div>
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <Users className="h-16 w-16 text-gray-300" />
                  <p className="mt-4 text-muted-foreground">
                    No affiliates sales yet
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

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
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
            </svg>
        </Button>
      </div>
    </div>
  );
}
