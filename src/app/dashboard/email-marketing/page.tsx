
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Bell, ChevronRight, MailOpen } from 'lucide-react';

const steps = [
    { text: 'Become PRO Account' },
    { text: 'Create custom domain' },
    { text: 'Activate this feature using your active domain' },
];

export default function EmailMarketingPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">E-Mail Marketing</h1>
        <Button variant="ghost" size="icon">
          <Bell className="h-6 w-6" />
        </Button>
      </div>

      <div className="p-4 sm:p-6 md:p-8 rounded-2xl bg-gradient-to-b from-green-50/50 via-teal-50/20 to-transparent">
        <Card className="shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="flex flex-col items-center justify-center text-center p-8 md:p-12">
                <div className="p-6 bg-green-100 rounded-full mb-6">
                    <MailOpen className="h-16 w-16 text-green-600" />
                </div>
                <h2 className="text-xl font-semibold">Promote your products and services via email broadcast!</h2>
            </div>
            <div className="bg-green-50/70 p-8 md:p-12 flex flex-col justify-center">
                <h3 className="font-semibold mb-6">Three easy step to activate this feature</h3>
                <div className="space-y-3">
                    {steps.map((step, index) => (
                         <div key={index} className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-50">
                            <div className="flex items-center">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-gray-200 text-sm font-bold text-gray-600 mr-4">{index + 1}</span>
                                <span className="font-medium">{step.text}</span>
                            </div>
                            <ChevronRight className="h-5 w-5 text-gray-400" />
                        </div>
                    ))}
                </div>
                <div className="mt-6 text-xs text-muted-foreground space-y-2">
                    <p>*There will be a charge of Rp 40 per email sent to each contact.</p>
                    <p>*Currently, we only allow contact lists obtained from customers who have successfully made a purchase and from the email subscription form.</p>
                </div>
            </div>
          </div>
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
