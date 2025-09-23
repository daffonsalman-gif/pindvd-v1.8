
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';

export default function CreativeApprenticeshipPage() {
  const heroImage = PlaceHolderImages.find(
    (img) => img.id === 'creative-apprenticeship-hero'
  );

  return (
    <div className="bg-white">
      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-y-16 gap-x-8 lg:grid-cols-2">
          <div>
            <p className="font-semibold text-red-600">
              Adobe Creative Apprenticeship
            </p>
            <h1 className="mt-4 text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
              Get Ready to Launch Your Creative Career
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              The Adobe Creative Apprenticeship places aspiring designers,
              photographers, and video professionals in top creative workplaces
              so they can get the real-world training and on-the-job experience
              they need to succeed.
            </p>
            <div className="mt-8">
              <Button variant="outline">Get Started</Button>
            </div>
          </div>
          <div className="relative h-full">
            {heroImage && (
              <div className="relative aspect-square w-full">
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  className="object-contain"
                  data-ai-hint={heroImage.imageHint}
                />
                <p className="absolute bottom-0 right-0 text-xs text-muted-foreground">
                  Art by Pheeb Robinson
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
