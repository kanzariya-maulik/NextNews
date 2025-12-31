"use client";

import { useNewsStore } from "@/store/newsStore";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";

import { useTranslation } from "@/hooks/useTranslation";

// Standard NewsData.io categories
const CATEGORIES = [
  "top", "business", "entertainment", "health", "science", "sports", "technology", "politics", "world"
];

export const CategoryTabs = () => {
  const { selectedCategory, setCategory } = useNewsStore();
  const { t } = useTranslation();

  return (
    <div className="w-full mb-6 sticky top-16 z-40 bg-background/95 backdrop-blur py-2 border-b">
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex w-max space-x-2 px-4">
          <Button
            variant={!selectedCategory ? "default" : "secondary"}
            size="sm"
            onClick={() => setCategory(null)}
            className="rounded-full flex items-center gap-1"
          >
            {t.all}
          </Button>
          {CATEGORIES.map((cat) => (
             <Button
               key={cat}
               variant={selectedCategory === cat ? "default" : "secondary"}
               size="sm"
               onClick={() => setCategory(cat)}
               className="rounded-full"
             >
               {(t as any)[cat] || cat}
             </Button>
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="invisible" />
      </ScrollArea>
    </div>
  );
};
