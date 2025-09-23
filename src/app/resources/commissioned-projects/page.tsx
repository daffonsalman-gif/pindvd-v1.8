
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';

export default function CommissionedProjectsPage() {
  const heroImage = PlaceHolderImages.find(
    (img) => img.id === 'commissioned-projects-hero'
  );

  const steps = [
    { number: 1, text: 'Complete at least one course' },
    { number: 2, text: 'Get your Behance profile ready' },
    { number: 3, text: 'Apply for a commissioned project' },
    { number: 4, text: 'Work with Adobe' },
  ];

  return (
    <div className="bg-white">
      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-y-16 gap-x-8 lg:grid-cols-2">
          <div>
            <p className="font-semibold text-red-600">
              Adobe Commissioned Projects
            </p>
            <h1 className="mt-4 text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
              Kickstart your career with Adobe as your first client
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Get experience working on a real project with Adobe. Receive
              guidance and mentorship to help you succeed and take your next
              steps.
            </p>
            <div className="mt-12 space-y-6">
              {steps.map((step) => (
                <div key={step.number} className="flex items-center gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-red-600 font-bold">
                    {step.number}
                  </div>
                  <p className="text-lg font-medium text-foreground">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-full">
            {heroImage && (
              <div className="relative aspect-[4/3] w-full">
                 <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    fill
                    className="object-contain"
                    data-ai-hint={heroImage.imageHint}
                />
                <p className="absolute bottom-0 right-0 text-xs text-muted-foreground">Art by Laura Normand</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
