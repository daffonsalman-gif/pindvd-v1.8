
import { Menu } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ContactPage() {
    const contactImage = PlaceHolderImages.find((img) => img.id === 'contact-image');
  return (
    <div className="bg-muted/20 min-h-screen p-4 sm:p-8 md:p-16">
      <div className="container mx-auto">
        <div className="mb-8">
            <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground">Contact Page</span>
        </div>

        <div className="bg-background border border-foreground/10 rounded-2xl shadow-2xl overflow-hidden">
            <div className="grid md:grid-cols-2">
                <div className="p-8 md:p-16">
                    <div className="flex items-center justify-between mb-16">
                        <div className="flex items-center gap-2 text-sm font-medium">
                            <Menu className="h-5 w-5" />
                            <span>Menu</span>
                        </div>
                        <div className="text-sm font-bold tracking-wider uppercase">
                            PINDVD
                        </div>
                    </div>

                    <h1 className="text-7xl md:text-8xl font-black uppercase tracking-tighter mb-12">
                        Contact
                    </h1>

                    <p className="text-xl md:text-2xl text-muted-foreground max-w-sm">
                        For any enquiries, or just to say hello, get in touch and contact us.
                    </p>

                    <div className="mt-24 grid grid-cols-1 sm:grid-cols-2 gap-12 text-sm">
                        <div>
                            <h3 className="font-bold mb-2">New projects</h3>
                            <p>Katarine Goldstein</p>
                            <a href="mailto:kg@pindvd.com" className="hover:underline">kg@pindvd.com</a>
                        </div>
                         <div>
                            <h3 className="font-bold mb-2">General inquiries</h3>
                            <a href="mailto:info@pindvd.com" className="hover:underline">info@pindvd.com</a>
                            <p>+45 28 87 93 09</p>
                        </div>
                        <div>
                            <h3 className="font-bold mb-2">Address</h3>
                            <p>Snaregade 14,</p>
                            <p>1205 Kobenhavn,</p>
                            <p>Denmark</p>
                        </div>
                        <div>
                            <h3 className="font-bold mb-2">Careers & Internships</h3>
                             <a href="mailto:jobs@pindvd.com" className="hover:underline">jobs@pindvd.com</a>
                        </div>
                        <div className="sm:col-span-2">
                            <h3 className="font-bold mb-2">Follow us</h3>
                            <div className="flex space-x-4">
                                <a href="#" className="hover:underline">Tw</a>
                                <a href="#" className="hover:underline">Fb</a>
                                <a href="#" className="hover:underline">Ins</a>
                                <a href="#" className="hover:underline">Pin</a>
                            </div>
                        </div>
                    </div>

                </div>
                <div className="min-h-[400px] md:min-h-full relative">
                   {contactImage && (
                     <Image
                        src={contactImage.imageUrl}
                        alt={contactImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={contactImage.imageHint}
                     />
                   )}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
