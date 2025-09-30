
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { DashboardSidebar } from '@/components/layout/dashboard-sidebar';
import { cn } from '@/lib/utils';
import type { UserSettings } from '@/lib/models/user';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        try {
          const userDocRef = doc(db, 'users', currentUser.uid);
          const userDoc = await getDoc(userDocRef);
          if (userDoc.exists() && userDoc.data().settings) {
            const settings = userDoc.data().settings as UserSettings;
            setIsDarkMode(settings.display.theme.darkMode);
          }
        } catch (error) {
          console.error("Error fetching user settings for layout: ", error);
        } finally {
          setLoading(false);
        }
      } else {
        router.push('/authentication');
      }
    });

    return () => unsubscribe();
  }, [router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return null; // or a loading spinner, but router.push should handle it
  }

  return (
    <div className={cn("flex min-h-screen bg-muted/20 flex-col md:flex-row", isDarkMode && 'dark')}>
      <DashboardSidebar />
      <div className="flex-1 flex flex-col">
        <main className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col">{children}</main>
      </div>
    </div>
  );
}
