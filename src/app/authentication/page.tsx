
"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createUserWithEmailAndPassword, onAuthStateChanged, getRedirectResult, type User } from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp, updateDoc } from 'firebase/firestore';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import { SignInForm } from '@/components/auth/sign-in-form';
import { SignUpStep1 } from '@/components/auth/sign-up-step-1';
import { SignUpStep2 } from '@/components/auth/sign-up-step-2';
import { SignUpStep3 } from '@/components/auth/sign-up-step-3';
import { SignUpStep4 } from '@/components/auth/sign-up-step-4';
import { SignUpStep5 } from '@/components/auth/sign-up-step-5';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { type SignUpSchema, signUpSchema } from '@/lib/validation/auth';
import { auth, db } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';

export default function AuthenticationPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [signUpStep, setSignUpStep] = useState(1);
  const [animationClass, setAnimationClass] = useState('animate-in fade-in');
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);

  const methods = useForm<SignUpSchema>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
      username: '',
      name: '',
      phone: '',
      interests: [],
    },
    mode: 'onChange',
  });
  
  // Handles user session management and redirects if user is already logged in
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // User is signed in, redirect to dashboard.
        // The data handling part is now primarily with getRedirectResult
        router.push('/dashboard');
      } else {
        // User is signed out.
        setLoading(false);
      }
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, [router]);

  // Handles the result from Google Sign-In redirect
  useEffect(() => {
    const handleRedirect = async () => {
      try {
        setLoading(true);
        const result = await getRedirectResult(auth);
        
        if (result && result.user) {
          const user = result.user;
          toast({
              title: "Sign-in successful!",
              description: "Processing your account details.",
          });
          const userDocRef = doc(db, 'users', user.uid);
          const userDoc = await getDoc(userDocRef);

          if (!userDoc.exists()) {
            // New user, create Firestore document
            const username = user.email?.split('@')[0] || `user${Date.now()}`;
            await setDoc(userDocRef, {
              email: user.email,
              username: username,
              name: user.displayName || 'New User',
              photoURL: user.photoURL,
              createdAt: serverTimestamp(),
              lastLogin: serverTimestamp(),
              darkMode: false,
            });
            toast({
              title: "Welcome!",
              description: "Your profile has been created.",
            });
          } else {
            // Existing user, update last login
            await updateDoc(userDocRef, {
              lastLogin: serverTimestamp(),
              photoURL: user.photoURL, // Also update photo URL in case it changed
            });
             toast({
              title: "Welcome Back!",
              description: "You have been signed in.",
            });
          }
          // onAuthStateChanged will handle the final redirect to dashboard
          // but we can push it here as well to be sure.
          router.push('/dashboard');
        } else {
          // No redirect result, probably a normal page load
          setLoading(false);
        }
      } catch (error: any) {
        console.error("Error during redirect result handling:", error);
        toast({
          title: 'Sign-in failed',
          description: error.message,
          variant: 'destructive',
        });
        setLoading(false);
      }
    };
    handleRedirect();
  }, [router, toast]);


  const { trigger } = methods;

  const getImage = (id: string) => PlaceHolderImages.find((img) => img.id === id);
  const authImage = getImage('auth-image');
  const authUiImage = getImage('auth-ui-screenshot');

  const handleNextStep = async () => {
    let fieldsToValidate: (keyof SignUpSchema)[] | undefined = undefined;
    switch (signUpStep) {
      case 1:
        fieldsToValidate = ['email'];
        break;
      case 2:
        fieldsToValidate = ['password', 'confirmPassword'];
        break;
      case 3:
        fieldsToValidate = ['username', 'name', 'phone'];
        break;
      case 4:
        fieldsToValidate = ['interests'];
        break;
      default:
        break;
    }

    const isValid = await trigger(fieldsToValidate);

    if (isValid) {
      handleAnimation(signUpStep + 1);
    }
  };

  const handleAnimation = (newStep: number) => {
    const currentDirection = newStep > signUpStep ? 'next' : 'prev';
    const slideOutClass = currentDirection === 'next' ? 'animate-out fade-out-to-left' : 'animate-out fade-out-to-right';
    const slideInClass = currentDirection === 'next' ? 'animate-in fade-in-from-right' : 'animate-in fade-in-from-left';
    
    setAnimationClass(slideOutClass);

    setTimeout(() => {
      setSignUpStep(newStep);
      setAnimationClass(slideInClass);
    }, 300);
  };

  const handleBackClick = () => {
    if (isSignUp) {
      if (signUpStep > 1) {
        handleAnimation(signUpStep - 1);
      } else {
        setIsSignUp(false);
        setAnimationClass('animate-in fade-in');
      }
    } else {
      router.push('/');
    }
  };

  const handleSignUpClick = () => {
    setIsSignUp(true);
    setSignUpStep(1);
    setAnimationClass('animate-in fade-in');
  };

  const handleSignInClick = () => {
    setIsSignUp(false);
    setAnimationClass('animate-in fade-in');
  };

  const handleFinishSignUp = async (data: SignUpSchema) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
      // After successful creation, onAuthStateChanged will redirect.
      // Now we need to also store the additional user data in Firestore
      const user = userCredential.user;
      const userDocRef = doc(db, 'users', user.uid);
      await setDoc(userDocRef, {
        email: user.email,
        username: data.username,
        name: data.name,
        phone: data.phone,
        interests: data.interests,
        photoURL: user.photoURL,
        createdAt: serverTimestamp(),
        lastLogin: serverTimestamp(),
        darkMode: false,
      });
      toast({
        title: "Welcome!",
        description: "Your account has been successfully created.",
      });

    } catch (error: any) {
      console.error("Error signing up: ", error);
      toast({
        title: "Sign-up failed",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const renderSignUpStep = () => {
    switch (signUpStep) {
      case 1:
        return <SignUpStep1 />;
      case 2:
        return <SignUpStep2 />;
      case 3:
        return <SignUpStep3 />;
      case 4:
        return <SignUpStep4 />;
      case 5:
        return <SignUpStep5 />;
      default:
        return null;
    }
  }

  const renderActionButton = () => {
    if (signUpStep < 5) {
      return (
        <Button type="button" className="w-full" onClick={handleNextStep}>
          Continue
        </Button>
      );
    }
    if (signUpStep === 5) {
      return (
        <Button type="submit" className="w-full">
          Finish
        </Button>
      );
    }
    return null;
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading authentication...</p>
      </div>
    );
  }


  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2 xl:min-h-screen">
      <div className="relative flex items-center justify-center py-12">
        <button
          onClick={handleBackClick}
          className="absolute top-8 left-8 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-6 w-6" />
        </button>
        <div className="mx-auto grid w-[350px] gap-6">
          {!isSignUp ? (
            <div className={cn("transition-all duration-300", animationClass)}>
              <SignInForm onSignUpClick={handleSignUpClick} />
            </div>
          ) : (
            <FormProvider {...methods}>
              <form onSubmit={methods.handleSubmit(handleFinishSignUp)} className="flex flex-col justify-center h-[550px]">
                <div className="flex justify-center items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${signUpStep === 1 ? 'bg-foreground' : 'bg-muted'}`}></div>
                    <div className={`w-2 h-2 rounded-full ${signUpStep === 2 ? 'bg-foreground' : 'bg-muted'}`}></div>
                    <div className={`w-2 h-2 rounded-full ${signUpStep === 3 ? 'bg-foreground' : 'bg-muted'}`}></div>
                    <div className={`w-2 h-2 rounded-full ${signUpStep === 4 ? 'bg-foreground' : 'bg-muted'}`}></div>
                    <div className={`w-2 h-2 rounded-full ${signUpStep === 5 ? 'bg-foreground' : 'bg-muted'}`}></div>
                </div>
                
                <div className="flex-grow flex flex-col justify-center">
                  <div className={cn("transition-all duration-300", animationClass)}>
                    {renderSignUpStep()}
                  </div>
                </div>

                <div className="mt-auto">
                  {renderActionButton()}
                  <div className="mt-4 text-center text-sm">
                    Already have an account?{' '}
                    <button onClick={handleSignInClick} className="underline" type="button">
                      Sign In
                    </button>
                  </div>
                </div>
              </form>
            </FormProvider>
          )}
        </div>
      </div>
      <div className="hidden bg-muted lg:block relative">
        <div className="absolute inset-0 bg-blue-100/50 flex flex-col items-center justify-center p-10 text-center">
          <div className="space-y-4">
             <h2 className="text-4xl font-bold text-gray-800">Quickly launch high-converting landing pages</h2>
          </div>
           {authImage && (
             <div className="relative mt-8 w-64 h-64">
                <Image
                    src={authImage.imageUrl}
                    alt={authImage.description}
                    width={256}
                    height={256}
                    className="rounded-full object-cover border-4 border-white shadow-lg"
                    data-ai-hint={authImage.imageHint}
                />
             </div>
           )}
           {authUiImage && (
            <div className="relative mt-8">
               <Image
                    src={authUiImage.imageUrl}
                    alt={authUiImage.description}
                    width={500}
                    height={300}
                    className="rounded-lg shadow-2xl border-4 border-gray-200"
                    data-ai-hint={authUiImage.imageHint}
                />
            </div>
           )}
        </div>
      </div>
    </div>
  );
}

    