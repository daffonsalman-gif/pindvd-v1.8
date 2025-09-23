
'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Bell, ChevronRight, MessageSquare } from 'lucide-react';

const steps = [
    { text: 'Become PRO Account' },
    { text: 'Add Device' },
    { text: 'Scan Device' },
];

export default function WhatsAppBlastPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">WhatsApp Blast</h1>
        <Button variant="ghost" size="icon">
          <Bell className="h-6 w-6" />
        </Button>
      </div>

      <div className="p-4 sm:p-6 md:p-8 rounded-2xl bg-gradient-to-b from-green-50/50 via-teal-50/20 to-transparent">
        <Card className="shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="flex flex-col items-center justify-center text-center p-8 md:p-12">
                <div className="p-6 bg-green-100 rounded-full mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-green-600" viewBox="0 0 256 258" fill="none">
                        <path fill="#25D366" d="M128.512 257.411c70.689 0 128.001-57.311 128.001-128.001C256.513 58.721 199.201.41 128.512.41 57.823.41.512 57.722.512 128.41c0 22.284 5.674 43.513 16.51 62.036L.608 257.32l69.102-16.143a127.318 127.318 0 0058.802 16.234h.001z"/>
                        <path fill="#fff" d="M192.102 166.452c-2.457-1.229-14.558-7.175-16.822-7.986-2.264-.811-3.913-.811-5.562 1.229-1.649 2.039-6.357 7.986-7.801 9.635-1.444 1.649-2.888 1.842-5.345.614-2.457-1.229-10.38-3.82-19.771-12.201-7.299-6.521-12.22-14.591-13.664-17.048-.811-2.457-.614 2.264 0-3.719C118.235 125.16 118.43 123.717 117.11 121.26c-1.229-2.457-1.229-1.229-2.457-2.457-1.229-1.229-2.673-1.444-4.02-1.444-1.444-.214-4.96.023-6.19 0-1.229 0-3.303.472-5.148 2.457-1.844 1.844-7.175 7.022-7.175 17.048s7.37 19.78 8.4 21.224c1.029 1.444 14.558 22.293 35.395 31.258 4.738 2.039 8.594 3.303 11.53 4.234 4.524 1.444 8.594 1.229 11.724.756 3.518-.472 11.109-4.524 12.678-8.811 1.649-4.287 1.649-7.986 1.146-8.811-.472-.811-1.649-1.229-4.106-2.457z"/>
                    </svg>
                </div>
                <h2 className="text-xl font-semibold">Send bulk WhatsApp message to your customers.</h2>
                <p className="text-muted-foreground text-sm mt-2 max-w-xs">
                  You can send promotional messages with a voucher code to your existing customers or subscribers, or simply a thank-you message with no additional charge.
                </p>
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
