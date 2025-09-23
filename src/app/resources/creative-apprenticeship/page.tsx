
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';

const employers = [
  { name: 'JOURNEY', style: 'text-2xl font-bold tracking-widest' },
  { name: 'INSTRUMENT', style: 'text-2xl font-bold tracking-tighter' },
  { name: 'CREATIVEMORNINGS', style: 'text-sm font-bold bg-black text-white p-2' },
  { name: 'not another company', style: 'text-xl font-bold text-blue-400' },
  { name: 'Dionisi', style: 'text-xs font-bold bg-black text-white p-2 px-4' },
  { name: '72andSunny', style: 'text-xl font-bold text-orange-500' },
  { name: 'BUCK', style: 'text-3xl font-bold tracking-widest' },
  { name: 'Monotype.', style: 'text-2xl font-semibold' },
  { name: 'It\'s Nice That', style: 'text-2xl font-bold' },
  { name: 'de Young\nLegion of Honor', style: 'text-xs whitespace-pre-line leading-tight' },
]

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
      
      <div className="bg-muted/20 py-24 sm:py-32">
        <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
            <p className="font-semibold text-red-600">Participating Employers</p>
            <h2 className="mt-2 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                Real-World Experience With The Best
            </h2>
            <div className="mt-16 grid grid-cols-2 md:grid-cols-5 gap-y-12 gap-x-8 items-center">
                {employers.map((employer, index) => (
                    <div key={index} className="flex justify-center items-center h-16">
                        <span className={employer.style}>{employer.name}</span>
                    </div>
                ))}
            </div>
            <div className="mt-12">
                <Button variant="link" className="text-muted-foreground">View All</Button>
            </div>
        </div>
      </div>

      <div className="py-24 sm:py-32">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                How It Works
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
                There are a few steps you need to take before becoming eligible for the Adobe Creative Apprenticeship. Adobe Commissioned Projects and Creative Apprenticeships are currently only available in the United States, Canada and United Kingdom.
            </p>
        </div>
      </div>
    </div>
  );
}
