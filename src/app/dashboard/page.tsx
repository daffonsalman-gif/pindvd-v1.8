
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  ChevronRight,
  Share,
  Plus,
  Book,
  Film,
  Globe,
  Bell,
  Eye,
  Send,
  Calendar as CalendarIcon,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Skeleton } from '@/components/ui/skeleton';

const chartData = [
  { date: '31 Aug', views: 0, clicks: 0 },
  { date: '1 Sep', views: 0, clicks: 0 },
  { date: '2 Sep', views: 0, clicks: 0 },
  { date: '3 Sep', views: 0, clicks: 0 },
  { date: '4 Sep', views: 0, clicks: 0 },
  { date: '5 Sep', views: 0, clicks: 0 },
  { date: '6 Sep', views: 0, clicks: 0 },
  { date: '7 Sep', views: 0, clicks: 0 },
  { date: '8 Sep', views: 0, clicks: 0 },
  { date: '9 Sep', views: 0, clicks: 0 },
  { date: '10 Sep', views: 0, clicks: 0 },
  { date: '11 Sep', views: 0, clicks: 0 },
  { date: '12 Sep', views: 0, clicks: 0 },
  { date: '13 Sep', views: 0, clicks: 0 },
  { date: '14 Sep', views: 0, clicks: 0 },
  { date: '15 Sep', views: 0, clicks: 0 },
  { date: '16 Sep', views: 0, clicks: 0 },
];

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [userData, setUserData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const userDocRef = doc(db, 'users', currentUser.uid);
          const userDoc = await getDoc(userDocRef);
          if (userDoc.exists()) {
            setUserData(userDoc.data());
          }
        } catch (error) {
          console.error("Error fetching user data for dashboard: ", error);
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const getImage = (id: string) => PlaceHolderImages.find((img) => img.id === id);
  const creatorImage = getImage(userData?.photoId || 'creator-daffon');

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <Button variant="ghost" size="icon">
                <Bell className="h-6 w-6" />
            </Button>
        </div>
        <div className="space-y-6 rounded-xl border p-6">
            <div className="flex items-center space-x-4">
                <Skeleton className="h-16 w-16 rounded-full" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-[250px]" />
                    <Skeleton className="h-4 w-[200px]" />
                </div>
            </div>
            <div className="flex flex-wrap gap-2">
                <Skeleton className="h-9 w-24" />
                <Skeleton className="h-9 w-32" />
                <Skeleton className="h-9 w-28" />
            </div>
        </div>
        <div className="space-y-6 rounded-xl border p-6">
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-[300px] w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <Button variant="ghost" size="icon">
                <Bell className="h-6 w-6" />
            </Button>
        </div>

      <div className="space-y-6 rounded-xl border p-6">
        <div className="flex items-center space-x-4">
          {creatorImage && (
            <div className="relative h-16 w-16">
              <Image
                src={creatorImage.imageUrl}
                alt={creatorImage.description}
                layout="fill"
                className="rounded-full object-cover"
                data-ai-hint={creatorImage.imageHint}
              />
            </div>
          )}
          <div>
            <h2 className="text-xl font-bold">
              Welcome back, {userData?.name || 'Creator'}!
            </h2>
            <p className="text-sm text-muted-foreground">
              You have 0 new notifications
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline">
            <Share className="mr-2 h-4 w-4" />
            Share Your Page
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add New Content
          </Button>
          <Button variant="secondary">Check New Features</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>What will you create today?</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          <Button variant="outline" className="h-auto justify-start p-4">
            <Book className="mr-4 h-6 w-6 text-orange-500" />
            <span className="font-semibold">Digital Product</span>
          </Button>
          <Button variant="outline" className="h-auto justify-start p-4">
            <Film className="mr-4 h-6 w-6 text-blue-500" />
            <span className="font-semibold">Course/Video</span>
          </Button>
          <Button variant="outline" className="h-auto justify-start p-4">
            <Globe className="mr-4 h-6 w-6 text-green-500" />
            <span className="font-semibold">Website</span>
          </Button>
          <Button variant="outline" className="h-auto justify-start p-4">
            <ChevronRight className="mr-4 h-6 w-6 text-muted-foreground" />
            <span className="font-semibold">See all</span>
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Page Views & Clicks</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <Button variant="outline">
              <CalendarIcon className="mr-2 h-4 w-4" />
              This month
            </Button>
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                <span className="mr-2 h-2 w-2 rounded-full bg-blue-500"></span>
                <span className="text-sm text-muted-foreground">Views</span>
              </div>
              <div className="flex items-center">
                <span className="mr-2 h-2 w-2 rounded-full bg-green-500"></span>
                <span className="text-sm text-muted-foreground">Clicks</span>
              </div>
            </div>
          </div>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{fontSize: 12}} />
                <YAxis tickLine={false} axisLine={false} tick={{fontSize: 12}} />
                <Tooltip
                    contentStyle={{
                        background: 'hsl(var(--background))',
                        borderColor: 'hsl(var(--border))',
                        borderRadius: 'var(--radius)',
                    }}
                />
                <Bar dataKey="views" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="clicks" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>What's New</CardTitle>
            <Button variant="ghost" size="icon">
              <Eye className="h-5 w-5" />
            </Button>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Check out the latest features and updates from PINDVD.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Get in Touch</CardTitle>
             <Button variant="ghost" size="icon">
              <Send className="h-5 w-5" />
            </Button>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Have questions? Our support team is here to help.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
