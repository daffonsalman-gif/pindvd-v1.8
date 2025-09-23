
"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { db } from '@/lib/firebase';
import { doc, updateDoc, deleteDoc, type DocumentData } from 'firebase/firestore';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Trash2, Edit } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

const pageSchema = z.object({
  name: z.string().min(1, 'Page name is required'),
});

type PageFormValues = z.infer<typeof pageSchema>;

interface ManagePagesDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  userId: string;
  pages: DocumentData[];
  onPageUpdated: () => void;
  onPageDeleted: (pageId: string) => void;
}

export function ManagePagesDialog({ isOpen, setIsOpen, userId, pages, onPageUpdated, onPageDeleted }: ManagePagesDialogProps) {
  const { toast } = useToast();
  const [editingPageId, setEditingPageId] = useState<string | null>(null);
  
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<PageFormValues>({
    resolver: zodResolver(pageSchema),
  });

  const handleEditClick = (page: DocumentData) => {
    setEditingPageId(page.id);
    setValue('name', page.name);
  };

  const handleCancelEdit = () => {
    setEditingPageId(null);
  };

  const handleUpdatePage = async (pageId: string, data: PageFormValues) => {
    try {
      const pageRef = doc(db, `users/${userId}/createdPages`, pageId);
      await updateDoc(pageRef, { name: data.name });
      toast({ title: 'Success', description: 'Page name updated.' });
      onPageUpdated();
      setEditingPageId(null);
    } catch (error) {
      console.error('Error updating page: ', error);
      toast({ title: 'Error', description: 'Failed to update page.', variant: 'destructive' });
    }
  };
  
  const handleDeletePage = async (pageId: string) => {
    try {
      const pageRef = doc(db, `users/${userId}/createdPages`, pageId);
      await deleteDoc(pageRef);
      toast({ title: 'Success', description: 'Page deleted.' });
      onPageDeleted(pageId);
    } catch (error) {
      console.error('Error deleting page: ', error);
      toast({ title: 'Error', description: 'Failed to delete page.', variant: 'destructive' });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Manage Your Pages</DialogTitle>
          <DialogDescription>
            Here you can edit or delete your existing pages.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-80">
          <div className="space-y-4 pr-6">
            {pages.map((page) => (
              <div key={page.id} className="flex items-center justify-between p-2 rounded-md border">
                {editingPageId === page.id ? (
                  <form onSubmit={handleSubmit((data) => handleUpdatePage(page.id, data))} className="flex-grow flex items-center gap-2">
                    <Input {...register('name')} className="h-8" />
                    <Button type="submit" size="sm">Save</Button>
                    <Button type="button" variant="ghost" size="sm" onClick={handleCancelEdit}>Cancel</Button>
                  </form>
                ) : (
                  <>
                    <p className="font-medium">{page.name}</p>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEditClick(page)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete your
                                page and all of its content.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDeletePage(page.id)}>
                                Continue
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

