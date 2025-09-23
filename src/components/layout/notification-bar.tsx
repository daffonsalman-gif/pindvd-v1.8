"use client";

import { useState } from 'react';
import { X } from 'lucide-react';
import Link from 'next/link';

export function NotificationBar() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="relative bg-black px-4 py-3 text-center text-sm font-medium text-white">
      <span>
        Time to convert clicks into customers.{' '}
        <Link href="#" className="underline">
          PINDVD's new growth tools are here!
        </Link>
      </span>
      <button
        onClick={() => setIsVisible(false)}
        className="absolute top-1/2 right-4 -translate-y-1/2"
        aria-label="Dismiss notification"
      >
        <X className="h-5 w-5" />
      </button>
    </div>
  );
}
