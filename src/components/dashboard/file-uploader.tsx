
'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X, Image as ImageIcon, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { storage } from '@/lib/firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface FileUploaderProps {
  userId: string;
  initialUrl?: string;
  onUpload: (url: string) => void;
}

export function FileUploader({ userId, initialUrl, onUpload }: FileUploaderProps) {
  const [preview, setPreview] = useState<string | null>(initialUrl || null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
        toast({
            title: 'Invalid file type',
            description: 'Please upload an image file.',
            variant: 'destructive'
        });
        return;
    }
    
    // Create a local URL for instant preview
    const localUrl = URL.createObjectURL(file);
    setPreview(localUrl);
    onUpload(localUrl);

    setIsLoading(true);
    try {
      const storageRef = ref(storage, `users/${userId}/images/${Date.now()}_${file.name}`);
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);
      
      // Revoke the local URL after the upload is complete to free up memory
      if (localUrl.startsWith('blob:')) {
        URL.revokeObjectURL(localUrl);
      }
      
      setPreview(downloadURL);
      onUpload(downloadURL);
      
      toast({
        title: 'Success!',
        description: 'Image uploaded and saved.',
      });

    } catch (error) {
      console.error("Error uploading file: ", error);
      toast({
        title: 'Upload failed',
        description: 'Something went wrong while uploading your image.',
        variant: 'destructive',
      });
      // If upload fails, revert to the initial state
      setPreview(initialUrl || null);
      onUpload(initialUrl || '');
    } finally {
      setIsLoading(false);
    }
  }, [userId, onUpload, toast, initialUrl]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: false,
  });
  
  const handleRemoveImage = () => {
    if (preview && preview.startsWith('blob:')) {
        URL.revokeObjectURL(preview);
    }
    setPreview(null);
    onUpload('');
    // Note: This does not delete the file from Firebase Storage.
    // A more robust implementation might include file deletion logic.
  }

  if (preview) {
    return (
        <div className="relative w-full aspect-square rounded-lg overflow-hidden border">
            <Image src={preview} alt="Uploaded preview" fill className="object-cover" />
            <div className="absolute top-2 right-2 flex gap-2">
                <Button 
                    variant="destructive" 
                    size="icon" 
                    className="h-8 w-8"
                    onClick={handleRemoveImage}
                    disabled={isLoading}
                >
                    {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <X className="h-4 w-4" />}
                </Button>
            </div>
        </div>
    )
  }

  return (
    <div
      {...getRootProps()}
      className={cn(
        'flex flex-col items-center justify-center w-full aspect-square border-2 border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted/75 transition-colors',
        isDragActive && 'border-primary bg-primary/10'
      )}
    >
      <input {...getInputProps()} />
      {isLoading ? (
        <div className="flex flex-col items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="mt-2 text-sm text-muted-foreground">Uploading...</p>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center">
          <Upload className="h-10 w-10 text-muted-foreground" />
          <p className="mt-4 text-sm text-muted-foreground">
            <span className="font-semibold text-primary">Click to upload</span> or drag and drop
          </p>
          <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 10MB</p>
        </div>
      )}
    </div>
  );
}
