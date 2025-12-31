"use client";

import { useNewsStore } from "@/store/newsStore";
import { NewsCard } from "@/components/NewsCard";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Trash2 } from "lucide-react";
import Link from "next/link";

export default function BookmarksPage() {
  const { bookmarks, toggleBookmark } = useNewsStore();

  return (
    <div className="container py-8 px-4 max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/">
           <Button variant="ghost" size="icon">
             <ArrowLeft className="h-5 w-5" />
           </Button>
        </Link>
        <h1 className="text-3xl font-bold">Saved Articles</h1>
        <span className="ml-auto text-muted-foreground">{bookmarks.length} articles</span>
      </div>

      {bookmarks.length === 0 ? (
        <div className="text-center py-20 bg-muted/30 rounded-xl border-dashed border-2">
          <h2 className="text-xl font-semibold mb-2">No bookmarks yet</h2>
          <p className="text-muted-foreground mb-4">Save interesting stories to read them later</p>
          <Link href="/">
            <Button>Explore News</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookmarks.map((article) => (
            <div key={article.article_id} className="relative group">
               <NewsCard article={article} />
               <Button 
                  variant="destructive" 
                  size="icon" 
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10"
                  onClick={(e) => {
                    e.preventDefault();
                    toggleBookmark(article);
                  }}
               >
                 <Trash2 className="h-4 w-4" />
               </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
