import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ServicePage() {
  const serviceImage = PlaceHolderImages.find(
    (img) => img.id === 'service-digital-marketing'
  );

  return (
    <div className="container mx-auto py-24 px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-5xl font-bold tracking-tight">
            Optimizing Digital Marketing
          </h1>
          <div className="relative w-24 h-1 bg-muted rounded-full"></div>
          <p className="text-muted-foreground text-lg">
            Connect your brand through billions of users in various effective
            internet marketing channels.
          </p>
          <Link
            href="https://docs.google.com/forms/d/e/1FAIpQLSfkeiPZUaFtSe3AFFK3N9vQBio1SrMsUNeHsa3sVJFzZ1s7Sw/viewform?usp=header"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button size="lg">Connect with us</Button>
          </Link>
        </div>
        <div>
          {serviceImage && (
            <Image
              src={serviceImage.imageUrl}
              alt={serviceImage.description}
              width={600}
              height={400}
              className="rounded-lg"
              data-ai-hint={serviceImage.imageHint}
            />
          )}
        </div>
      </div>
    </div>
  );
}
