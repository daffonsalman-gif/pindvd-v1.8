
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { UserCheck, Clock, AlertTriangle, CheckCircle } from 'lucide-react';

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

  const pastProjects = [
    {
      title: 'Design Custom Set of Emojis for Discord | Posting #4',
      price: 'US$1,500',
      overview: "Overview: We're looking for a freelance graphic designer or illustrator to create a set of custom emojis for our 'Adobe Creative Career' server, a vibrant online community powered by Adobe with over 37,00 members. The goal is ...",
      sponsor: 'Creative Apprentice',
    },
    {
      title: 'Branding & Social Assets for Spotlight Sessions!',
      price: 'US$2,000',
      overview: "Overview: We're looking for a freelance graphic designer or illustrator to create a brand identity and social assets for Spotlight Sessions! Recorded live 2x per month, these are exclusive conversations with top professionals,...",
      sponsor: 'Creative Apprentice',
    },
    {
      title: 'Branding & Social Assets for GenAl Jam Sessions!',
      price: 'US$1,750',
      overview: "Overview: We're looking for a freelance graphic designer or illustrator to create a brand identity and social assets for JenAl Jams! This is a brand new monthly segment we're launching that will inspire creatives of all ages and...",
      sponsor: 'Creative Apprentice',
    }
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

      <div className="bg-muted/20 py-16 sm:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold tracking-tight text-foreground mb-8">New Commissioned Projects</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-1 bg-muted/40 p-8 flex flex-col items-center justify-center text-center rounded-2xl">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 mb-4">
                <UserCheck className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold">Check Your Eligibility</h3>
              <p className="text-muted-foreground text-sm mt-2 max-w-xs">
                Please log in to check your eligibility. Currently, commissions are only available in the United States, Canada and United Kingdom for now.
              </p>
              <Button className="mt-6" variant="secondary">Sign In</Button>
            </Card>

            <Card className="lg:col-span-2 bg-white p-6 rounded-2xl flex flex-col">
              <div className="flex justify-between items-start">
                <Badge variant="outline">Drawing & Illustration</Badge>
                <p className="text-sm text-muted-foreground">Ends tomorrow</p>
              </div>
              <h3 className="text-lg font-bold mt-4">Swag Design for Shipping Box</h3>
              <p className="text-blue-500 font-semibold mt-1">US$1,000</p>
              <div className="flex items-center text-sm text-muted-foreground mt-2">
                <Clock className="h-4 w-4 mr-1.5" />
                In a month
              </div>
              <p className="text-sm text-muted-foreground mt-4 flex-grow">
                Project Overview We are looking to commission a new design for shipping cartons used to deliver Adobe merchandise. The design should reflect Adobe's creative spirit and be visually engaging while remaining functional....
              </p>
              <div className="flex items-center text-sm mt-4">
                <AlertTriangle className="h-4 w-4 mr-1.5 text-red-500" />
                <span className="font-semibold">Adobe Community Marketing EMEA</span>
                <CheckCircle className="h-4 w-4 ml-1.5 text-green-500" />
              </div>
              <div className="mt-6 text-right">
                <Button variant="outline">View Project</Button>
              </div>
            </Card>
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-foreground mt-24 mb-8">Past Commissioned Projects</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {pastProjects.map((project, index) => (
              <Card key={index} className="bg-white p-6 rounded-2xl flex flex-col">
                <div className="flex justify-between items-start">
                  <Badge variant="outline">Drawing & Illustration</Badge>
                  <p className="text-sm text-green-600 font-semibold">Filled</p>
                </div>
                <h3 className="text-lg font-bold mt-4">{project.title}</h3>
                <p className="text-blue-500 font-semibold mt-1">{project.price}</p>
                <div className="flex items-center text-sm text-muted-foreground mt-2">
                  <Clock className="h-4 w-4 mr-1.5" />
                  In a month
                </div>
                <p className="text-sm text-muted-foreground mt-4 flex-grow">
                  {project.overview}
                </p>
                <div className="flex items-center text-sm mt-4">
                   <AlertTriangle className="h-4 w-4 mr-1.5 text-red-500" />
                   <span className="font-semibold">{project.sponsor}</span>
                   <CheckCircle className="h-4 w-4 ml-1.5 text-green-500" />
                </div>
                <div className="mt-6 text-right">
                  <Button variant="outline">View Project</Button>
                </div>
              </Card>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
