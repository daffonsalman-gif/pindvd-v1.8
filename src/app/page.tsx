import { Hero } from '@/components/sections/hero';
import { Cta } from '@/components/sections/cta';
import { ScrollAnimator } from '@/components/ui/scroll-animator';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

const influencers = [
  {
    profileId: 'influencer-animolife-profile',
    phoneId: 'influencer-animolife-phone',
    username: '@animolife',
    following: '34',
    followers: '6.8K',
    posts: '71',
  },
  {
    profileId: 'creator-dearaya',
    phoneId: 'influencer-dearaya-phone',
    username: '@dearaya',
    following: '642',
    followers: '12.4K',
    posts: '65',
  },
  {
    profileId: 'creator-faranov',
    phoneId: 'influencer-faranov-phone',
    username: '@faranov',
    following: '595',
    followers: '105K',
    posts: '138',
  },
  {
    profileId: 'influencer-placeholder-1',
    phoneId: 'influencer-wiraz-phone',
    username: '@wiraz',
    following: '1,015',
    followers: '2.1M',
    posts: '452',
  },
  {
    profileId: 'influencer-selena',
    phoneId: 'influencer-sinta-phone',
    username: '@sinta',
    following: '88',
    followers: '500K',
    posts: '120',
  },
];

export default function Home() {
  const getImage = (id: string) => PlaceHolderImages.find((img) => img.id === id);

  const duplicatedInfluencers = [...influencers, ...influencers];

  return (
    <>
      <Hero />
      <div className="bg-background">
        <ScrollAnimator>
          <Cta />
        </ScrollAnimator>
        <ScrollAnimator>
          <div className="bg-muted py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                  The only link in bio trusted by 70M+
                  <br />
                  <span className="text-accent">influencers</span>
                </h2>
              </div>
            </div>
            <div className="mt-16 overflow-hidden scrolling-container">
              <div className="flex animate-scroll-left-infinite space-x-8">
                {duplicatedInfluencers.map((influencer, index) => {
                  const profileImage = getImage(influencer.profileId);
                  const phoneImage = getImage(influencer.phoneId);
                  return (
                    <div
                      key={`${influencer.username}-${index}`}
                      className="flex-shrink-0 w-[360px] flex flex-col gap-4"
                    >
                      <div className="bg-white rounded-2xl shadow-lg p-6">
                        <div className="flex flex-col items-center text-center">
                          {profileImage ? (
                            <Image
                              src={profileImage.imageUrl}
                              alt={profileImage.description}
                              width={80}
                              height={80}
                              className="rounded-full object-cover h-20 w-20"
                              data-ai-hint={profileImage.imageHint}
                            />
                          ) : (
                            <div className="h-20 w-20 rounded-full bg-gray-200" />
                          )}
                          <p className="mt-4 font-semibold text-lg">{influencer.username}</p>
                        </div>
                        <div className="mt-4 flex justify-around items-center text-center">
                          <div>
                            <p className="font-bold text-lg">{influencer.following}</p>
                            <p className="text-sm text-muted-foreground">Following</p>
                          </div>
                          <Separator orientation="vertical" className="h-10" />
                          <div>
                            <p className="font-bold text-lg">{influencer.followers}</p>
                            <p className="text-sm text-muted-foreground">Followers</p>
                          </div>
                          <Separator orientation="vertical" className="h-10" />
                          <div>
                            <p className="font-bold text-lg">{influencer.posts}</p>
                            <p className="text-sm text-muted-foreground">Posts</p>
                          </div>
                        </div>
                      </div>

                      {phoneImage && (
                        <div className="relative mx-auto h-[640px] w-[320px] bg-zinc-900 rounded-[32px] border-8 border-zinc-900 shadow-2xl">
                           <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-20"></div>
                           <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-gray-400 rounded-full"></div>
                           <Image
                              src={phoneImage.imageUrl}
                              alt={phoneImage.description}
                              fill
                              className="rounded-[24px] object-cover object-top"
                              data-ai-hint={phoneImage.imageHint}
                           />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </ScrollAnimator>
      </div>
    </>
  );
}
