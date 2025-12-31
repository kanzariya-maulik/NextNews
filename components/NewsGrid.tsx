"use client";

import { useNewsStore } from "@/store/newsStore";
import { Button } from "@/components/ui/button";
import { NewsCard } from "./NewsCard";
import { Hero } from "./Hero";
import { SkeletonCard } from "./SkeletonCard";
import { InfiniteScrollTrigger } from "./InfiniteScrollTrigger";
import { CategoryTabs } from "./CategoryTabs";
import { useEffect, useMemo, useCallback, useState } from "react";

export const NewsGrid = () => {
  const { 
    articles, 
    isLoading, 
    nextPage, 
    setNextPage, 
    setArticles, 
    setLoading, 
    language,
    selectedCategory,
    searchQuery
  } = useNewsStore();
  
  const [error, setError] = useState<string | null>(null);

  const fetchNews = useCallback(async (page?: string | null) => {
    try {
      setLoading(true);
      setError(null);
      const params = new URLSearchParams();
      if (page) params.set("page", page);
      
      if (selectedCategory) {
        params.set("category", selectedCategory);
        // Language is often implicit in category for some news APIs, but we'll send it if not in "top"
        // actually newsdata.io requires country or language for category usually.
        params.set("language", language); 
      } else if (searchQuery) {
        params.set("q", searchQuery);
        params.set("language", "gu,hi,en");
      } else {
        params.set("language", language);
        params.set("category", "top"); // Default to top news
      }
      
      const res = await fetch(`/api?${params.toString()}`);
      
      if (res.status === 429) {
          setError("Daily news limit reached. Please try again later or read saved articles.");
          return;
      }

      const data = await res.json();
      
      if (data.results) {
        setArticles(data.results, !!page);
        setNextPage(data.nextPage);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load news. Please check your connection.");
    } finally {
      setLoading(false);
    }
  }, [language, searchQuery, selectedCategory, setArticles, setNextPage, setLoading]);

  // Handle Search, Category, Language changes (Auto-fetch)
  useEffect(() => {
    // We perform a fresh fetch whenever search or language changes.
    // We use a small timeout to avoid conflict with store updates or hydration if needed, 
    // but mostly to ensure we are resetting clean.
    const resetAndFetch = () => {
       setArticles([], false);
       setNextPage(null);
       setError(null);
       fetchNews(null);
    };

    resetAndFetch();
    
    // Note: fetchNews depends on searchQuery/language/selectedCategory, so it changes when they change.
    // relying on fetchNews as dependency is sufficient.
  }, [fetchNews, setArticles, setNextPage]);

  // Filtered Articles - Now pure pass-through as server handles all
  const filteredArticles = articles;

  const heroArticle = filteredArticles[0];
  const gridArticles = filteredArticles.slice(1);

  return (
    <div className="container px-4 py-8 mx-auto max-w-7xl">
       <CategoryTabs />
       
       {error && (
         <div className="bg-destructive/15 text-destructive p-4 rounded-lg mb-6 text-center font-medium">
           {error}
         </div>
       )}
       
       {articles.length === 0 && isLoading ? (
          <div className="space-y-8">
             <div className="h-[400px] w-full rounded-xl bg-muted animate-pulse" />
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
             </div>
          </div>
       ) : (
         <>
           {heroArticle && !searchQuery && !selectedCategory && <Hero article={heroArticle} />}
           
           {filteredArticles.length === 0 && !isLoading && !error ? (
             <div className="text-center py-20">
               <h2 className="text-2xl font-bold text-muted-foreground">No news found</h2>
               <p className="mb-4">Try adjusting your filters</p>
             </div>
           ) : (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-500">
               {/* Note: if hero is shown, we map gridArticles, else we map all filtered */}
               {(searchQuery || selectedCategory ? filteredArticles : gridArticles).map((article) => (
                 <NewsCard key={article.article_id} article={article} />
               ))}
             </div>
           )}

           {!error && (
             <InfiniteScrollTrigger 
               onIntersect={() => fetchNews(nextPage)}
               isLoading={isLoading}
               hasMore={!!nextPage}
             />
           )}
         </>
       )}
    </div>
  );
};
