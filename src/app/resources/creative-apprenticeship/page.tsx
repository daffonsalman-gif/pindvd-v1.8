
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Briefcase, CreditCard, CalendarDays, GraduationCap } from 'lucide-react';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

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

const howItWorksSteps = [
    {
        number: 1,
        title: 'Get your Behance profile ready',
        items: [
            {
                icon: <Briefcase className="h-8 w-8 text-red-500" />,
                title: 'Have 3+ projects on your profile',
                description: 'Present yourself like a pro by adding three projects into your Behance profile. Click "Share your Work" to get started.'
            },
            {
                icon: <CreditCard className="h-8 w-8 text-red-500" />,
                title: 'Connect to Paypal or Stripe',
                description: 'Connect with PayPal or Stripe to unlock the ability to send proposals to clients and accept payments on Behance.',
                link: 'Learn more'
            },
            {
                icon: <CalendarDays className="h-8 w-8 text-red-500" />,
                title: 'Complete a course',
                description: 'Explore our Career Guides section and complete at least one course in topics like portfolio basics, launching your freelance business, interviewing, and more.'
            }
        ]
    },
    {
        number: 2,
        title: 'Work with Adobe',
        items: [
            {
                icon: <Briefcase className="h-8 w-8 text-red-500" />,
                title: 'Complete an Adobe Commissioned Project',
                description: "Get experience working on a real freelance project for Adobe. You'll get mentorship and support along the way to help you succeed and grow professionally."
            }
        ]
    },
    {
        number: 3,
        title: 'Unlock the Creative Apprenticeship',
        items: [
            {
                icon: <GraduationCap className="h-8 w-8 text-red-500" />,
                title: 'Apply to open positions right here',
                description: "The Adobe Creative Apprenticeship program places aspiring designers in top creative workplaces to get real-world experience and launch their careers. Once you're eligible, you'll be able to view open positions on this page."
            }
        ]
    }
]

const mentors = [
  { id: 'mentor-magdiel', name: 'Magdiel Lopez', company: 'InHaus Design', role: 'Founder & Creative Director' },
  { id: 'mentor-tara', name: 'Tara McCormack', company: 'NBC Universal', role: 'Graphic Designer' },
  { id: 'mentor-tina', name: 'Tina Roth Eisenberg', company: 'Creative Mornings', role: 'Founder & CEO' },
  { id: 'mentor-brindha', name: 'Brindha Kumar', company: 'Freelance', role: 'Illustrator' },
  { id: 'mentor-temi', name: 'Temi Coker', company: 'Coker Studio', role: 'Multidisciplinary Artist' },
  { id: 'mentor-mat', name: 'Mat Voyce', company: 'Freelance', role: 'Type Designer & Animator' },
];

const faqs = [
    {
        question: "How are apprenticeships structured?",
        answer: "Adobe Creative Apprentices work for our industry partners including independent agencies and production studios, small businesses, nonprofits, and other top creative employers. Once a candidate meets the eligibility criteria, they will see open apprenticeship positions here on Behance and can apply directly on the job post. Employers review candidates and select their own apprentices. Each apprenticeship lasts between three and six months, with the final pay rate, working hours, and employee relationship determined by the employer."
    },
    {
        question: "What kind of work does an apprentice do?",
        answer: "Apprentices work on a variety of projects depending on the employer's needs. This can include graphic design, illustration, photography, video production, and more. The goal is to provide real-world experience and exposure to different aspects of the creative industry."
    },
    {
        question: "Are apprenticeships paid?",
        answer: "Yes, all apprenticeships are paid. The final pay rate is determined by the employer and is typically competitive for the industry and location."
    }
]

export default function CreativeApprenticeshipPage() {
  const heroImage = PlaceHolderImages.find(
    (img) => img.id === 'creative-apprenticeship-hero'
  );
  const getMentorImage = (id: string) => PlaceHolderImages.find((img) => img.id === id);
  const hostApprenticeImage = PlaceHolderImages.find((img) => img.id === 'host-apprentice');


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
        
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mt-24">
          <div className="space-y-24">
            {howItWorksSteps.map((step) => (
              <div key={step.number} className="flex flex-col md:flex-row items-start gap-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-red-600 font-bold text-xl">
                    {step.number}
                  </div>
                  <h3 className="text-3xl font-bold md:hidden">{step.title}</h3>
                </div>
                <div className="flex-1 md:border-l-2 border-dashed border-gray-200 md:pl-12">
                   <h3 className="text-3xl font-bold hidden md:block mb-12">{step.title}</h3>
                   <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                     {step.items.map((item, index) => (
                       <Card key={index} className="bg-muted/30 border-none shadow-none p-6">
                         <div className="mb-4">{item.icon}</div>
                         <h4 className="font-bold">{item.title}</h4>
                         <p className="text-muted-foreground mt-2 text-sm">{item.description}</p>
                         {item.link && (
                            <Link href="#" className="text-sm text-blue-600 hover:underline mt-2 inline-block">
                                {item.link}
                            </Link>
                         )}
                       </Card>
                     ))}
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
        <div className="py-24 sm:py-32">
            <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    Become a Mentor or Portfolio Reviewer
                </h2>
                <p className="mt-6 text-lg text-muted-foreground">
                    We're seeking professionals in design, illustration, photography, and videography to mentor the next generation of creatives.
                </p>
                <div className="mt-8 flex justify-center items-center gap-4">
                    <Button>Become a Mentor</Button>
                    <Button variant="link">View All</Button>
                </div>
            </div>
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                    {mentors.map((mentor) => {
                        const image = getMentorImage(mentor.id);
                        return (
                            <div key={mentor.id} className="text-center">
                                {image && (
                                    <Image
                                        src={image.imageUrl}
                                        alt={image.description}
                                        width={160}
                                        height={160}
                                        className="rounded-full mx-auto"
                                        data-ai-hint={image.imageHint}
                                    />
                                )}
                                <h3 className="mt-4 font-bold">{mentor.name}</h3>
                                <p className="text-sm text-muted-foreground">{mentor.company}</p>
                                <p className="text-sm text-muted-foreground">{mentor.role}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
        <div className="py-24 sm:py-32">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Card className="overflow-hidden rounded-2xl shadow-none border-none">
              <div className="grid grid-cols-1 md:grid-cols-2 items-center">
                <div className="relative aspect-video md:aspect-auto md:h-full">
                  {hostApprenticeImage && (
                    <Image
                      src={hostApprenticeImage.imageUrl}
                      alt={hostApprenticeImage.description}
                      fill
                      className="object-cover"
                      data-ai-hint={hostApprenticeImage.imageHint}
                    />
                  )}
                </div>
                <div className="p-12">
                  <h2 className="text-4xl font-bold tracking-tight text-foreground">
                    Host an Adobe Creative Apprentice
                  </h2>
                  <p className="mt-4 text-muted-foreground">
                    Bring fresh talent and perspectives to your team by hosting an apprentice, with financial support from Adobe.
                  </p>
                  <Button variant="outline" className="mt-6">Host an Apprentice</Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
        <div className="bg-muted/20 py-24 sm:py-32">
            <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <h2 className="text-center text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-12">
                    Frequently Asked Questions
                </h2>
                <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
                    {faqs.map((faq, index) => (
                        <AccordionItem value={`item-${index}`} key={index} className="bg-white rounded-xl shadow-sm mb-4 px-6">
                            <AccordionTrigger className="text-lg font-semibold hover:no-underline">{faq.question}</AccordionTrigger>
                            <AccordionContent className="text-muted-foreground">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </div>

        <div className="py-16 sm:py-24">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="relative py-20 px-6 lg:px-12 text-center text-white bg-gradient-to-r from-yellow-500 via-purple-500 to-pink-500 rounded-2xl">
                     <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">
                        Kickstart Your Creative Career Journey
                    </h2>
                    <p className="mt-4 text-lg max-w-2xl mx-auto">
                        Get the skills, mentorship, and real-world experience you need to succeed.
                    </p>
                    <div className="mt-8">
                        <Button variant="secondary" size="lg" className="bg-white text-black hover:bg-gray-200">
                            Browse Commissioned Projects
                        </Button>
                    </div>
                </div>
            </div>
        </div>

        <div className="border-t">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 text-center text-sm text-muted-foreground">
                Upgrade to Behance Pro today: Get advanced analytics, a custom portfolio website, and more features to grow your creative career. 
                <Link href="#" className="font-semibold text-blue-600 hover:underline ml-1">
                    Start your 7 day free trial
                </Link>
            </div>
        </div>

    </div>
  );
}
