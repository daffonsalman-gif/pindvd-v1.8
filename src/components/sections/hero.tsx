import { ArrowDown } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative flex h-screen flex-col items-center justify-center bg-black text-center text-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-headline text-5xl font-black uppercase tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
          <span className="text-accent">*</span> Ideas worth rallying around
        </h1>
        <p className="mx-auto mt-6 max-w-2xl font-body text-lg text-gray-300 md:text-xl">
          PINDVD® is the leading global branding agency for positioning,
          scaling, and reinventing companies in the tech and innovation space.
        </p>
      </div>
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
        <ArrowDown className="h-10 w-10 animate-bounce text-gray-500" />
      </div>
    </section>
  );
}
