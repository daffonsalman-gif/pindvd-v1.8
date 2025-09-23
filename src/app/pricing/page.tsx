
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Check,
  Minus,
  Dumbbell,
  Globe,
  ShoppingCart,
  Workflow,
  Sparkles,
  Shield,
  LifeBuoy,
  Settings,
  Plus,
} from 'lucide-react';

const plans = [
  {
    name: 'Personal',
    icon: <Globe className="h-6 w-6" />,
    popular: false,
    bestFor: '',
    description: 'Create your home on the web with a custom domain name.',
    price: '36,000',
    originalPrice: '44,700',
    billingDesc: 'per month, Rp 432,000 for your first year,',
    billingDesc2: 'then Rp 536,400 billed annually, excl. taxes',
    buttonText: 'Get Personal',
    storage: '6 GB',
    features: [
      'Unlimited pages, posts, users, and visitors',
      'Free domain for one year',
      'Ad-free browsing experience for your visitors',
      'Dozens of premium themes',
      'Support from our expert team',
      'Stats',
      'Install plugins',
    ],
    buttonVariant: 'default',
  },
  {
    name: 'Premium',
    icon: <Dumbbell className="h-6 w-6" />,
    popular: true,
    bestFor: '',
    description: 'Build a unique website with powerful design tools.',
    price: '72,000',
    originalPrice: '89,400',
    billingDesc: 'per month, Rp 864,000 for your first year,',
    billingDesc2: 'then Rp 1,072,800 billed annually, excl. taxes',
    buttonText: 'Get Premium',
    storage: '13 GB',
    features: [
      'Unlimited pages, posts, users, and visitors',
      'Free domain for one year',
      'Ad-free browsing experience for your visitors',
      'All premium themes',
      'Fast support from our expert team',
      'Premium stats',
      'Install plugins',
      'Customize fonts and colors sitewide',
      'Connect Google Analytics',
      'Upload videos',
    ],
    buttonVariant: 'default',
  },
  {
    name: 'Business',
    icon: <Workflow className="h-6 w-6" />,
    popular: false,
    bestFor: 'Best for devs',
    description:
      'Unlock the power of WordPress with the managed hosting platform built by WordPress experts.',
    price: '240,000',
    originalPrice: '299,000',
    billingDesc: 'per month, Rp 2,880,000 for your first year,',
    billingDesc2: 'then Rp 3,576,000 billed annually, excl. taxes',
    buttonText: 'Get Business',
    storage: '50 GB',
    features: [
      'Unlimited pages, posts, users, and visitors',
      'Free domain for one year',
      'Switch between a collection of premium design themes.',
      'All premium themes',
      'Priority 24/7 support from our expert team',
      'Premium stats',
      'Install plugins',
      'Customize fonts and colors sitewide',
      'Connect Google Analytics',
      'Upload videos',
      'SFTP/SSH, WP-CLI, Git commands, and GitHub Deployments',
    ],
    buttonVariant: 'default',
  },
  {
    name: 'Commerce',
    icon: <ShoppingCart className="h-6 w-6" />,
    popular: false,
    bestFor: 'woo',
    description:
      'Create a powerful online store with built-in premium extensions.',
    price: '425,000',
    originalPrice: '534,000',
    billingDesc: 'per month, Rp 5,100,000 for your first year,',
    billingDesc2: 'then Rp 6,408,000 billed annually, excl. taxes',
    buttonText: 'Get Commerce',
    storage: '50 GB',
    features: [
      'Unlimited pages, posts, users, and visitors',
      'Free domain for one year',
      'Ad-free browsing experience for your visitors',
      'All premium and store themes',
      'Priority 24/7 support from our expert team',
      'Premium stats',
      'Install plugins',
      'Customize fonts and colors sitewide',
      'Connect Google Analytics',
      'Upload videos',
      'SFTP/SSH, WP-CLI, Git commands, and GitHub Deployments',
      'eCommerce tools and optimized WooCommerce experience',
    ],
    buttonVariant: 'default',
  },
];

const comparisonPlans = [
  { name: 'Single', price: '$1.99/mo', popular: false },
  { name: 'Basic', price: '$2.99/mo', popular: true },
  { name: 'Business', price: '$3.99/mo', popular: false },
  { name: 'Cloud Startup', price: '$9.99/mo', popular: false },
];

const featureSections = [
  {
    title: 'Top Features',
    icon: <Sparkles className="h-5 w-5 mr-3" />,
    features: [
      {
        name: 'Managed WordPress Hosting',
        values: [true, true, true, true],
      },
      {
        name: 'Free 7-day Horizons trial',
        values: [false, true, true, true],
      },
      { name: 'Hostinger Website Builder', values: [false, true, true, true] },
      {
        name: 'Free automatic website migration',
        values: [true, true, true, true],
      },
      { name: 'Free unlimited SSL', values: [true, true, true, true] },
      { name: 'Weekly backups', values: [true, true, true, true] },
      { name: 'WooCommerce', values: [false, true, true, true] },
      { name: 'AI SEO available', values: [true, true, true, true] },
      { name: 'Free CDN', values: [false, false, true, true] },
      { name: 'Dedicated IP', values: [false, false, false, true] },
      { name: 'Priority support', values: [false, false, true, true] },
    ],
  },
  {
    title: 'Managed WordPress Hosting',
    icon: <Globe className="h-5 w-5 mr-3" />,
    features: [],
  },
  {
    title: 'Hostinger Website Builder',
    icon: <Workflow className="h-5 w-5 mr-3" />,
    features: [],
  },
  {
    title: 'Security',
    icon: <Shield className="h-5 w-5 mr-3" />,
    features: [],
  },
  {
    title: 'Help & Services',
    icon: <LifeBuoy className="h-5 w-5 mr-3" />,
    features: [],
  },
  {
    title: 'Technical Features',
    icon: <Settings className="h-5 w-5 mr-3" />,
    features: [],
  },
];

const FeatureRow = ({
  name,
  values,
}: {
  name: string;
  values: boolean[];
}) => (
  <div className="grid grid-cols-5 items-center border-b py-4">
    <span className="text-sm col-span-1 underline decoration-dashed underline-offset-4 cursor-pointer hover:text-primary transition-colors">{name}</span>
    {values.map((hasFeature, index) => (
      <div key={index} className="flex justify-center items-center">
        {hasFeature ? (
          <Check className="h-6 w-6 text-green-500" />
        ) : (
          <Minus className="h-6 w-6 text-muted-foreground" />
        )}
      </div>
    ))}
  </div>
);

export default function PricingPage() {
  const [showComparison, setShowComparison] = useState(false);

  return (
    <div className="bg-background text-foreground">
      <div className="container mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            There is a plan for you
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Choose a plan today and unlock a powerful bundle of features. Or
            start with our free plan.
          </p>
        </div>

        <div className="mt-16 flex items-center justify-center space-x-4">
          <Select defaultValue="yearly">
            <SelectTrigger className="w-[220px]">
              <SelectValue placeholder="Select payment frequency" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="yearly">Pay yearly up to 64% off</SelectItem>
              <SelectItem value="monthly">Pay monthly</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-xl border-2 p-6 shadow-lg ${
                plan.popular ? 'border-primary' : 'border-border'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 transform rounded-full bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground">
                  Popular
                </div>
              )}
              {plan.bestFor && !plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 transform rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground">
                  {plan.bestFor}
                </div>
              )}

              <div className="flex-grow flex flex-col">
                <div className="flex items-center space-x-2">
                  {plan.icon}
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                </div>
                <p className="mt-2 text-sm text-muted-foreground h-10">
                  {plan.description}
                </p>

                <div className="mt-6 rounded-lg bg-green-100 p-2 text-center text-sm text-green-800 font-semibold">
                  Special Offer
                </div>

                <div className="mt-4 text-center">
                  <span className="text-4xl font-bold">Rp{plan.price}</span>
                  <span className="ml-1 text-lg text-muted-foreground line-through">
                    {plan.originalPrice}
                  </span>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {plan.billingDesc}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {plan.billingDesc2}
                  </p>
                </div>
              </div>

              <div className="mt-auto flex flex-col flex-grow">
                <div className="flex-grow">
                  <Separator className="my-6" />

                  <ul className="space-y-4 text-sm">
                    <li className="font-bold">{plan.storage} storage</li>
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <Check className="mr-3 h-5 w-5 flex-shrink-0 text-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-6">
                  <Button className="w-full" size="lg">
                    {plan.buttonText}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {!showComparison ? (
          <div className="text-center">
            <Button
              size="lg"
              onClick={() => setShowComparison(true)}
            >
              Compare Plans
            </Button>
          </div>
        ) : (
          <div>
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Compare plans
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                See a comparison of features and prices for each plan.
              </p>
            </div>

            <div className="overflow-x-auto">
              <div className="min-w-[1000px]">
                <div className="sticky top-16 bg-background z-10 py-4 grid grid-cols-5 gap-4 items-end border-b-2">
                  <div className="col-span-1"></div>
                  {comparisonPlans.map((plan, index) => (
                    <div key={index} className="text-center space-y-3">
                      {plan.popular && (
                        <span className="inline-block bg-purple-200 text-purple-800 text-xs font-semibold px-2 py-1 rounded-full">
                          POPULAR
                        </span>
                      )}
                      <h3 className="text-lg font-bold">{plan.name}</h3>
                      <p className="text-sm">{plan.price}</p>
                      <Button
                        variant={plan.popular ? 'default' : 'outline'}
                        className={`w-full ${plan.popular ? 'bg-accent hover:bg-accent/90' : ''}`}
                      >
                        Select plan
                      </Button>
                    </div>
                  ))}
                </div>

                <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
                  {featureSections.map((section, sectionIndex) => (
                    <AccordionItem
                      value={`item-${sectionIndex}`}
                      key={sectionIndex}
                    >
                      <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                        <div className="grid grid-cols-5 w-full items-center">
                          <div className="col-span-1 flex items-center">
                            {section.icon}
                            <span>{section.title}</span>
                          </div>
                          <div className="col-start-5 flex justify-center">
                            <Plus className="h-5 w-5 transition-transform duration-200 group-[[data-state=open]]:rotate-45" />
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        {section.features.length > 0 ? (
                          section.features.map((feature, featureIndex) => (
                            <FeatureRow
                              key={featureIndex}
                              name={feature.name}
                              values={feature.values}
                            />
                          ))
                        ) : (
                          <div className="text-muted-foreground p-4 border-b">
                            More features coming soon.
                          </div>
                        )}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

    

    
