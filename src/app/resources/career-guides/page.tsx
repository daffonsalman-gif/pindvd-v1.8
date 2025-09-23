
'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';

const courses = [
  {
    id: 'career-guide-price-work',
    title: 'How to Price Your Work in the ...',
  },
  {
    id: 'career-guide-sell-own',
    title: 'Make it. Sell it. Own it! with Goldie',
  },
  {
    id: 'career-guide-courage-create',
    title: 'The Courage to Create with Jeremy',
  },
  {
    id: 'career-guide-present-work',
    title: 'Presenting Your Work Like A Pro',
  },
  {
    id: 'career-guide-price-work',
    title: 'How to Price Your Work in the ...',
  },
];

export default function CareerGuidesPage() {
  const getImage = (id: string) =>
    PlaceHolderImages.find((img) => img.id === id);

  return (
    <div className="bg-white">
      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="font-semibold text-red-600">Career Guides</p>
          <h1 className="mt-2 text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
            Learn, grow, and thrive in your creative career
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Explore resources designed to help you reach new professional
            heights.
          </p>
        </div>

        <div className="mt-24">
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-4xl font-bold">Courses</h2>
              <div className="flex items-center gap-2">
                <CarouselPrevious className="static -translate-x-0 -translate-y-0" />
                <CarouselNext className="static -translate-x-0 -translate-y-0" />
              </div>
            </div>
            <CarouselContent className="mt-8 -ml-4">
              {courses.map((course, index) => {
                const image = getImage(course.id);
                return (
                  <CarouselItem
                    key={index}
                    className="basis-1/1 md:basis-1/2 lg:basis-1/4 pl-4"
                  >
                    <div className="p-1">
                      <Card>
                        <CardContent className="flex aspect-video items-center justify-center p-0">
                          {image && (
                            <Image
                              src={image.imageUrl}
                              alt={image.description}
                              width={600}
                              height={400}
                              className="w-full h-full object-cover rounded-t-lg"
                              data-ai-hint={image.imageHint}
                            />
                          )}
                        </CardContent>
                      </Card>
                      <h3 className="mt-4 font-semibold">{course.title}</h3>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </div>
  );
}
