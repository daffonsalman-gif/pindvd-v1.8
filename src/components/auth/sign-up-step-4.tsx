
"use client";

import { useEffect, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import type { SignUpSchema } from '@/lib/validation/auth';
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { ScrollArea } from '../ui/scroll-area';

interface Interest {
  id: string;
  name: string;
}

export function SignUpStep4() {
  const { control, setValue, watch } = useFormContext<SignUpSchema>();
  const [interests, setInterests] = useState<Interest[]>([]);
  const selectedInterests = watch('interests') || [];

  useEffect(() => {
    const fetchInterests = async () => {
      try {
        const interestsCollection = collection(db, 'interests');
        const interestsSnapshot = await getDocs(interestsCollection);
        const interestsList = interestsSnapshot.docs.map(doc => ({ id: doc.id, name: doc.data().name as string }));
        setInterests(interestsList);
      } catch (error) {
        console.error("Error fetching interests: ", error);
      }
    };

    fetchInterests();
  }, []);

  const toggleInterest = (interestName: string) => {
    const newInterests = selectedInterests.includes(interestName)
      ? selectedInterests.filter((i) => i !== interestName)
      : [...selectedInterests, interestName];
    setValue('interests', newInterests, { shouldValidate: true });
  };

  return (
    <>
      <div className="grid gap-2 text-center">
        <h1 className="text-3xl font-bold">What are your interests?</h1>
        <p className="text-balance text-muted-foreground">
          Select your interests to personalize your experience.
        </p>
      </div>
      <FormField
        control={control}
        name="interests"
        render={() => (
          <FormItem>
            <FormControl>
                <ScrollArea className="h-72 mt-8">
                    <div className="flex flex-wrap justify-start gap-2">
                    {interests.map((interest) => (
                        <Button
                        key={interest.id}
                        type="button"
                        variant={selectedInterests.includes(interest.name) ? 'default' : 'outline'}
                        onClick={() => toggleInterest(interest.name)}
                        >
                        {interest.name}
                        </Button>
                    ))}
                    </div>
                </ScrollArea>
            </FormControl>
            <FormMessage className="text-center pt-2" />
          </FormItem>
        )}
      />
    </>
  );
}
