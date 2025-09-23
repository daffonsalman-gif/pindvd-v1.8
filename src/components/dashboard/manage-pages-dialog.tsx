
"use client";

import { useState, useEffect } from 'react';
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
import { doc, updateDoc, deleteDoc, type DocumentData, collection, getDocs } from 'firebase/firestore';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Trash2, Edit, X } from 'lucide-react';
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
import { Badge } from '../ui/badge';
import { CategorySelection, type Interest } from './category-selection';

const pageSchema = z.object({
  name: z.string().min(1, 'Page name is required'),
  categories: z.array(z.string()),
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
  const [isBrowsingCategories, setIsBrowsingCategories] = useState(false);
  const [categories, setCategories] = useState<Interest[]>([]);
  
  const { 
      register, 
      handleSubmit, 
      setValue, 
      watch, 
      control,
      formState: { errors }, 
      reset 
    } = useForm<PageFormValues>({
    resolver: zodResolver(pageSchema),
    defaultValues: { name: '', categories: [] },
  });

  const selectedCategories = watch('categories');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categoriesCollection = collection(db, 'interests');
        const categoriesSnapshot = await getDocs(categoriesCollection);
        const categoriesList = categoriesSnapshot.docs.map(doc => ({ id: doc.id, name: doc.data().name as string }));
        setCategories(categoriesList);
      } catch (error) {
        console.error("Error fetching categories: ", error);
      }
    };

    fetchCategories();
  }, []);

  const handleEditClick = (page: DocumentData) => {
    setEditingPage(page);
    setValue('name', page.name);
    setValue('categories', page.categories || []);
  };

  const handleCloseEditDialog = () => {
    setEditingPage(null);
    setIsBrowsingCategories(false);
    reset();
  }
  
  const toggleCategory = (categoryName: string) => {
    const newCategories = selectedCategories.includes(categoryName)
      ? selectedCategories.filter((c) => c !== categoryName)
      : [...selectedCategories, categoryName];
    setValue('categories', newCategories, { shouldValidate: true });
  };
  
  const clearCategories = () => {
    setValue('categories', [], { shouldValidate: true });
  }

  const handleUpdatePage = async (data: PageFormValues) => {
    if (!editingPage) return;

    try {
      const pageRef = doc(db, `users/${userId}/createdPages`, editingPage.id);
      await updateDoc(pageRef, { 
        name: data.name,
        categories: data.categories,
      });
      toast({ title: 'Success', description: 'Page details updated.' });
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
                    Update the details of your page. Click save when you're done.
                </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(handleUpdatePage)} className="space-y-4 py-4">
                <div className="space-y-2">
                    <Label htmlFor="name-edit">Name</Label>
                    <Input id="name-edit" {...register('name')} />
                     {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                </div>

                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label>Category</Label>
                        {selectedCategories.length > 0 ? (
                          <Button variant="ghost" size="icon" type="button" className="p-0 h-auto" onClick={clearCategories}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        ) : (
                          <Button variant="link" type="button" className="p-0 h-auto" onClick={() => setIsBrowsingCategories(!isBrowsingCategories)}>
                            Browse Category
                          </Button>
                        )}
                    </div>
                    <div className="flex items-center min-h-[40px] rounded-md border border-input p-2">
                      {selectedCategories.length === 0 ? (
                        <p className="text-sm text-muted-foreground">Any</p>
                      ) : (
                        <ScrollArea className="w-full whitespace-nowrap">
                            <div className="flex space-x-2">
                                {selectedCategories.map((category) => (
                                <Badge key={category} variant="secondary" className="flex items-center gap-1.5">
                                    {category}
                                    <button type="button" onClick={() => toggleCategory(category)} className="rounded-full hover:bg-black/10">
                                        <X className="h-3 w-3" />
                                    </button>
                                </Badge>
                                ))}
                            </div>
                            <div className="pointer-events-none absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-white dark:from-zinc-950"></div>
                        </ScrollArea>
                      )}
                    </div>
                 </div>

                 {isBrowsingCategories && (
                    <CategorySelection 
                        categories={categories}
                        selectedCategories={selectedCategories}
                        onSelectCategory={toggleCategory}
                    />
                 )}
                
                 <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="secondary" onClick={handleCloseEditDialog}>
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
