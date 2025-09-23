
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';

export default function ContactPage() {
    const contactImage = PlaceHolderImages.find((img) => img.id === 'contact-image');
  return (
    <div className="bg-muted/20 min-h-screen">
      <div className="grid md:grid-cols-2">
          <div className="p-4 sm:p-8 md:p-16">
              <h1 className="font-headline text-7xl md:text-8xl font-black uppercase tracking-tighter mb-12">
                  Contact
              </h1>

              <p className="font-body text-xl md:text-2xl text-muted-foreground max-w-sm">
                  For any enquiries, or just to say hello, get in touch and contact us.
              </p>

              <div className="mt-24 grid grid-cols-1 sm:grid-cols-2 gap-12 text-sm font-body">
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
      <div className="relative py-16 px-4 sm:px-6 lg:px-8 font-body">
        <Image 
            src="https://images.unsplash.com/photo-1582463140830-76986427351d?w=800&q=80" 
            alt="Modern office building" 
            fill
            className="object-cover -z-10"
            data-ai-hint="modern architecture"
        />
        <div className="absolute inset-0 bg-black/50 -z-10"></div>
        
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">
            <div className="relative bg-black/30 backdrop-blur-sm text-white p-8 rounded-lg">
                <div className="absolute top-4 right-4">
                    <Button variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-black">look at google maps →</Button>
                </div>
                
                <h2 className="text-5xl font-bold mb-8">Contact us</h2>
                <div className="grid grid-cols-2 gap-8">
                    <div>
                        <h3 className="font-bold uppercase text-xs tracking-wider mb-2">Our Adres</h3>
                        <p>123456 Moscow</p>
                        <p>Lane Dyuzheva</p>
                        <p>building 47 office 202</p>
                    </div>
                    <div>
                        <h3 className="font-bold uppercase text-xs tracking-wider mb-2">Our Contacts</h3>
                        <a href="mailto:hello@name.com" className="block hover:underline">hello@name.com</a>
                        <a href="tel:+79008007060" className="block hover:underline">+7 900 800 70 60</a>
                    </div>
                </div>
                
                 <div className="absolute bottom-8 left-8 flex items-center space-x-4">
                    <span className="text-sm">- follow us</span>
                    <div className="flex space-x-2">
                        <Button variant="ghost" size="icon" className="text-white hover:bg-white/20 hover:text-white"><svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="h-5 w-5"><title>Facebook</title><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></Button>
                        <Button variant="ghost" size="icon" className="text-white hover:bg-white/20 hover:text-white"><svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="h-5 w-5"><title>Instagram</title><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.488.96-.908 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.488-1.379-.908-.42-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.859 0-3.211.016-3.586.061-4.859.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.38.419-.419.81-.689 1.379-.9.42-.165 1.065-.36 2.235-.413 1.274-.057 1.649-.06 4.859-.06l.045.03zm0 3.885c-3.345 0-6.052 2.707-6.052 6.052s2.707 6.052 6.052 6.052 6.052-2.707 6.052-6.052-2.707-6.052-6.052-6.052zm0 9.942c-2.148 0-3.885-1.737-3.885-3.885s1.737-3.885 3.885-3.885 3.885 1.737 3.885 3.885-1.737 3.885-3.885 3.885zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.441 1.441 1.441 1.441-.645 1.441-1.441-.645-1.44-1.441-1.44z"/></svg></Button>
                        <Button variant="ghost" size="icon" className="text-white hover:bg-white/20 hover:text-white"><svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="h-5 w-5"><title>X</title><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg></Button>
                        <Button variant="ghost" size="icon" className="text-white hover:bg-white/20 hover:text-white"><svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="h-5 w-5"><title>YouTube</title><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg></Button>
                    </div>
                </div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-2xl p-8 text-black">
                <h3 className="text-sm font-bold tracking-widest uppercase text-muted-foreground mb-8">Feedback Form</h3>
                <form className="space-y-6">
                    <div>
                        <label htmlFor="name" className="sr-only">Name</label>
                        <Input type="text" id="name" placeholder="Name" className="bg-transparent border-0 border-b rounded-none px-0 text-black placeholder:text-gray-500" />
                    </div>
                    <div>
                        <label htmlFor="email" className="sr-only">E-mail</label>
                        <Input type="email" id="email" placeholder="E-mail" className="bg-transparent border-0 border-b rounded-none px-0 text-black placeholder:text-gray-500" />
                    </div>
                    <div>
                        <label htmlFor="phone" className="sr-only">Phone</label>
                        <Input type="tel" id="phone" placeholder="Phone" className="bg-transparent border-0 border-b rounded-none px-0 text-black placeholder:text-gray-500" />
                    </div>
                    <div>
                        <label htmlFor="message" className="sr-only">Message</label>
                        <Textarea id="message" placeholder="Message" className="bg-transparent border-0 border-b rounded-none px-0 text-black placeholder:text-gray-500" />
                    </div>
                    <div className="flex justify-between items-center pt-4">
                        <Button variant="ghost" className="text-muted-foreground">
                            <Upload className="h-5 w-5 mr-2"/>
                            Upload file
                        </Button>
                        <Button className="bg-black text-white hover:bg-gray-800">
                            SEND MESSAGE —
                        </Button>
                    </div>
                </form>
            </div>
        </div>
      </div>
    </div>
  );
}
