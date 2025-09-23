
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
  DialogClose
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
import { Label } from '../ui/label';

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
  const [editingPage, setEditingPage] = useState<DocumentData | null>(null);
  
  const { register, handleSubmit, setValue, formState: { errors }, reset } = useForm<PageFormValues>({
    resolver: zodResolver(pageSchema),
  });

  const handleEditClick = (page: DocumentData) => {
    setEditingPage(page);
    setValue('name', page.name);
  };

  const handleCloseEditDialog = () => {
    setEditingPage(null);
    reset();
  }

  const handleUpdatePage = async (data: PageFormValues) => {
    if (!editingPage) return;

    try {
      const pageRef = doc(db, `users/${userId}/createdPages`, editingPage.id);
      await updateDoc(pageRef, { name: data.name });
      toast({ title: 'Success', description: 'Page name updated.' });
      onPageUpdated();
      handleCloseEditDialog();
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
    <>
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

    <Dialog open={!!editingPage} onOpenChange={(open) => !open && handleCloseEditDialog()}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Edit Page</DialogTitle>
                <DialogDescription>
                    Update the name of your page. Click save when you're done.
                </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(handleUpdatePage)}>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name-edit" className="text-right">
                            Name
                        </Label>
                        <Input id="name-edit" {...register('name')} className="col-span-3" />
                         {errors.name && <p className="col-span-4 text-red-500 text-sm text-right">{errors.name.message}</p>}
                    </div>
                </div>
                 <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="secondary">
                            Cancel
                        </Button>
                    </DialogClose>
                    <Button type="submit">Save Changes</Button>
                </DialogFooter>
            </form>
        </DialogContent>
    </Dialog>
    </>
  );
}

