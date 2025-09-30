
'use client';

import { Search } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import type { DocumentData } from 'firebase/firestore';
import Image from 'next/image';
import { ScrollArea } from '@/components/ui/scroll-area';

interface PhonePreviewProps {
    username?: string | null;
    blocks?: DocumentData[];
    loading?: boolean;
}

export function PhonePreview({ username = 'user', blocks = [], loading = false }: PhonePreviewProps) {

  const renderBlock = (block: DocumentData) => {
    const style = block.style || {};

    switch (block.type) {
      case 'text':
        return (
          <p style={style} className="text-sm w-full text-center">
            {block.content}
          </p>
        );
      case 'link':
        return (
          <a 
            href={block.extraData?.url || '#'} 
            target="_blank" 
            rel="noopener noreferrer" 
            style={style}
            className="w-full p-3 bg-gray-200 text-gray-800 text-center rounded-lg font-semibold text-sm hover:bg-gray-300 transition-colors"
          >
            {block.content || 'Link'}
          </a>
        );
      case 'socialConnect':
        return (
           <a 
             href={block.extraData?.url || '#'} 
             target="_blank" 
             rel="noopener noreferrer" 
             style={style}
             className="w-full p-3 bg-gray-200 text-gray-800 text-center rounded-lg font-semibold text-sm hover:bg-gray-300 transition-colors"
            >
            {`Follow on ${block.extraData?.platform || 'Social Media'}`}
          </a>
        )
      case 'video': {
        const videoUrl = block.extraData?.videoUrl;
        return videoUrl ? (
            <div className="w-full flex flex-col items-center space-y-2">
                <div className="aspect-video w-full">
                  <video
                      src={videoUrl}
                      controls
                      className="rounded-lg w-full h-full object-cover"
                  />
                </div>
                {block.content && <p className="text-sm text-center font-semibold">{block.content}</p>}
            </div>
        ) : (
            <div className="w-full space-y-2 p-4 text-center bg-gray-100 rounded-lg">
                <p className="text-sm text-gray-500">Upload a video to see a preview.</p>
            </div>
        );
      }
      case 'image': {
          const imageUrlRaw = block.extraData?.imageUrl;
          const altText = block.extraData?.altText || 'User uploaded image';
          const placeholderUrl = 'https://picsum.photos/seed/placeholder/400/400';
          
          let isValidUrl = false;
          try {
            if (imageUrlRaw) {
              new URL(imageUrlRaw);
              isValidUrl = true;
            }
          } catch(e) {
            isValidUrl = false;
          }
          
          const finalImageUrl = isValidUrl ? imageUrlRaw : placeholderUrl;
          
          return (
              <div className="w-full flex flex-col items-center space-y-2">
                  <div className="w-full aspect-square relative">
                      <Image 
                        src={finalImageUrl}
                        alt={altText} 
                        fill
                        className="rounded-lg object-cover"
                      />
                  </div>
                  {altText && altText !== 'User uploaded image' && <p className="text-xs text-gray-500">{altText}</p>}
              </div>
          );
      }
      default:
        return null;
    }
  }

  return (
    <div className="lg:sticky top-6">
      <h2 className="font-semibold text-lg mb-4 text-center">Page Preview</h2>
      <div className="bg-gray-200 p-4 rounded-[40px] shadow-lg">
        <div className="relative mx-auto h-[640px] w-[320px] bg-zinc-900 rounded-[32px] border-8 border-zinc-900 shadow-2xl">
          {/* Physical buttons */}
          <div className="absolute -left-[11px] top-[100px] h-[30px] w-[3px] rounded-l-lg bg-zinc-700"></div>
          <div className="absolute -left-[11px] top-[140px] h-[60px] w-[3px] rounded-l-lg bg-zinc-700"></div>
          <div className="absolute -right-[11px] top-[120px] h-[60px] w-[3px] rounded-r-lg bg-zinc-700"></div>

          <div className="h-full w-full overflow-hidden rounded-[24px] bg-black">
            <div className="relative h-full w-full bg-white">
              {/* Dynamic Island */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-20"></div>
              
              {/* Screen Content */}
              <ScrollArea className="h-full">
                <div className="p-4 space-y-4 bg-white min-h-full">
                  <div className="flex flex-col items-center text-center space-y-3 pt-8">
                    <div className="w-16 h-16 flex items-center justify-center">
                      <svg
                        viewBox="0 0 100 100"
                        className="w-full h-full"
                        fill="#10B981"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <circle cx="50" cy="30" r="20" />
                        <path d="M 20 85 C 20 60, 80 60, 80 85" />
                      </svg>
                    </div>
                    {loading ? (
                      <Skeleton className="h-7 w-32" />
                    ) : (
                      <p className="font-bold text-lg text-black">
                        @{username}
                      </p>
                    )}
                  </div>
                  
                  <div className="space-y-3 flex flex-col items-center pb-8">
                    {loading ? (
                      <>
                        <Skeleton className="h-12 w-full rounded-lg" />
                        <Skeleton className="h-20 w-full rounded-lg" />
                        <Skeleton className="h-12 w-full rounded-lg" />
                      </>
                    ) : (
                      blocks.filter(block => block.isActive).map(block => (
                        <div key={block.id} className="w-full flex justify-center">
                          {renderBlock(block)}
                        </div>
                      ))
                    )}
                  </div>

                </div>
              </ScrollArea>
               {/* Home Indicator */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-gray-400 rounded-full z-20"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
