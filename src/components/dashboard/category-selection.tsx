
"use client";

import { Button } from '@/components/ui/button';

export interface Interest {
    id: string;
    name: string;
}

interface CategorySelectionProps {
  categories: Interest[];
  selectedCategories: string[];
  onSelectCategory: (categoryName: string) => void;
}

export function CategorySelection({ categories, selectedCategories, onSelectCategory }: CategorySelectionProps) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {categories.map((category) => (
        <Button
          key={category.id}
          type="button"
          variant={selectedCategories.includes(category.name) ? 'default' : 'outline'}
          size="sm"
          onClick={() => onSelectCategory(category.name)}
        >
          {category.name}
        </Button>
      ))}
    </div>
  );
}
