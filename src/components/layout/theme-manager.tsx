
'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import type { UserSettings } from '@/lib/models/user';

export function ThemeManager({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith('/dashboard');

  useEffect(() => {
    if (isDashboard) {
      const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
        if (currentUser) {
          try {
            const userDocRef = doc(db, 'users', currentUser.uid);
            const userDoc = await getDoc(userDocRef);
            if (userDoc.exists() && userDoc.data().settings) {
              const settings = userDoc.data().settings as UserSettings;
              if (settings.display.theme.darkMode) {
                document.documentElement.classList.add('dark');
              } else {
                document.documentElement.classList.remove('dark');
              }
            } else {
               document.documentElement.classList.remove('dark');
            }
          } catch (error) {
            console.error("Error fetching user settings for theme: ", error);
            document.documentElement.classList.remove('dark');
          }
        } else {
            document.documentElement.classList.remove('dark');
        }
      });
      return () => unsubscribe();
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDashboard]);

  return <>{children}</>;
}
