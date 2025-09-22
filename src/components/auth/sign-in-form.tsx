"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signInWithEmailAndPassword, signInWithRedirect, GoogleAuthProvider, getRedirectResult, User } from 'firebase/auth';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { auth, db } from '@/lib/firebase';  // Ensure you import Firebase and Firestore
import { signInSchema } from '@/lib/validation/auth';
import { doc, setDoc, serverTimestamp } from "firebase/firestore";  // Firestore functions
import React from 'react';

interface SignInFormProps {
  onSignUpClick: () => void;
}

type SignInFormValues = z.infer<typeof signInSchema>;

export function SignInForm({ onSignUpClick }: SignInFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const form = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: SignInFormValues) => {
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      router.push('/dashboard');  // Navigate to dashboard after successful sign-in
    } catch (error: any) {
      console.error('Error signing in:', error);
      toast({
        title: 'Sign-in failed',
        description: error.message || 'An unexpected error occurred.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      provider.addScope('profile');
      provider.addScope('email');
      await signInWithRedirect(auth, provider);  // Redirecting for Google sign-in
    } catch (error: any) {
      console.error('Error with Google sign-in:', error);
      toast({
        title: 'Google Sign-in failed',
        description: error.message || 'An unexpected error occurred.',
        variant: 'destructive',
      });
      setIsGoogleLoading(false);
    }
  };

  // Handling Google Redirect Result
  const handleGoogleRedirectResult = async () => {
    try {
      const result = await getRedirectResult(auth);
      if (result && result.user) {
        const user = result.user;
        // Optionally, store user data in Firestore
        await storeUserData(user);
        router.push('/dashboard');  // Navigate to dashboard after Google Sign-in success
      }
    } catch (error: any) {
      console.error('Error processing Google Sign-in redirect result:', error);
      toast({
        title: 'Error',
        description: 'An error occurred while processing your Google sign-in.',
        variant: 'destructive',
      });
    }
  };

  const storeUserData = async (user: User) => {
    try {
      const userDocRef = doc(db, 'users', user.uid);
      await setDoc(userDocRef, {
        email: user.email,
        username: user.displayName || user.email.split('@')[0],
        photoURL: user.photoURL,
        createdAt: serverTimestamp(),
        lastLogin: serverTimestamp(),
      });
      console.log("User data stored in Firestore");
    } catch (error) {
      console.error("Error storing user data in Firestore:", error);
    }
  };

  // Run Google Redirect Result when component mounts
  React.useEffect(() => {
    handleGoogleRedirectResult();
  }, []);

  return (
    <>
      <div className="grid gap-2 text-center">
        <h1 className="text-3xl font-bold">Sign into your account</h1>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 mt-8">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    placeholder="m@example.com"
                    {...field}
                    disabled={isLoading || isGoogleLoading}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-center">
                  <FormLabel>Password</FormLabel>
                  <Link
                    href="/forgot-password"
                    className="ml-auto inline-block text-sm underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <FormControl>
                  <Input type="password" {...field} disabled={isLoading || isGoogleLoading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full" disabled={isLoading || isGoogleLoading}>
            {isLoading ? 'Signing In...' : 'Sign In'}
          </Button>
          <Button variant="outline" className="w-full" onClick={handleGoogleSignIn} disabled={isLoading || isGoogleLoading} type="button">
            {isGoogleLoading ? 'Redirecting...' : (
                <>
                <svg
                    className="mr-2 h-4 w-4"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fab"
                    data-icon="google"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 488 512"
                    >
                    <path
                        fill="currentColor"
                        d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 23.4 172.9 61.9l-72.2 68.7C321.7 99.6 288.7 84 248 84c-84.3 0-152.3 68.1-152.3 152S163.7 388 248 388c97.2 0 130.3-72.9 134.5-109.3H248v-85.3h236.1c2.3 12.7 3.9 26.9 3.9 41.4z"
                    ></path>
                    </svg>
                    Sign in with Google
                </>
            )}
          </Button>
          <div className="flex items-center space-x-2">
            <Checkbox id="remember" disabled={isLoading || isGoogleLoading}/>
            <Label htmlFor="remember">Remember this browser for 2 weeks</Label>
          </div>
        </form>
      </Form>
      <div className="mt-4 text-center text-sm">
        Need an PINDVD Account?{' '}
        <button onClick={onSignUpClick} className="underline" type="button">
          Create an account
        </button>
      </div>
    </>
  );
};