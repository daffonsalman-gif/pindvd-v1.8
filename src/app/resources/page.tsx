
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { BookOpen, Briefcase, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function ResourcesPage() {
  const resourcesImage = PlaceHolderImages.find(
    (img) => img.id === 'resources-hero'
  );

  return (
    <div className="bg-white">
      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div className="lg:order-2">
            <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
              Resources to grow your creative career
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Find everything you need to get started, stand out, level up, and
              land your dream job — all in one place.
            </p>
            <div className="mt-12 space-y-8">
              <Link
                href="#"
                className="group flex items-start gap-6 rounded-lg p-4 transition-colors hover:bg-muted/50"
              >
                <div className="flex-shrink-0 rounded-lg bg-red-100 p-3 shadow-custom">
                  <BookOpen className="h-6 w-6 text-red-600" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-lg font-semibold">Free Career Guides</h3>
                  <p className="mt-1 text-muted-foreground">
                    Take courses, discover local or virtual events, and read
                    tips to get started on your career journey and advance to
                    the next level.
                  </p>
                </div>
                <ChevronRight className="h-6 w-6 flex-shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#"
                className="group flex items-start gap-6 rounded-lg p-4 transition-colors hover:bg-muted/50"
              >
                <div className="flex-shrink-0 rounded-lg bg-red-100 p-3 shadow-custom">
                  <Briefcase className="h-6 w-6 text-red-600" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-lg font-semibold">Work with Adobe</h3>
                  <p className="mt-1 text-muted-foreground">
                    Apply for a commissioned project and get real freelance
                    experience working with Adobe.
                  </p>
                </div>
                <ChevronRight className="h-6 w-6 flex-shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
          <div className="lg:order-1">
            {resourcesImage && (
              <Image
                src={resourcesImage.imageUrl}
                alt={resourcesImage.description}
                width={600}
                height={600}
                className="h-full w-full object-contain"
                data-ai-hint={resourcesImage.imageHint}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
