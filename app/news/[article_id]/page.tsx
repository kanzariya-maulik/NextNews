"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useNewsStore } from "@/store/newsStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Share2, Bookmark, Clock, Calendar, ArrowLeft, ExternalLink } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import type { NewsArticle } from "@/types/news";
import { SkeletonCard } from "@/components/SkeletonCard";
import { useTranslation } from "@/hooks/useTranslation";

export default function ArticlePage() {
  const params = useParams();
  const raw_article_id = typeof params.article_id === 'string' ? params.article_id : Array.isArray(params.article_id) ? params.article_id[0] : null;
  const article_id = raw_article_id ? decodeURIComponent(raw_article_id) : null;
  
  const router = useRouter();
  const { articles, toggleBookmark, bookmarks } = useNewsStore();
  const { t } = useTranslation();
  
  const [localArticle, setLocalArticle] = useState<NewsArticle | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);

  // Find article in store or local state
  const article = 
    articles.find(a => a.article_id === article_id) || 
    bookmarks.find(a => a.article_id === article_id) ||
    localArticle;

  const isBookmarked = article ? bookmarks.some(b => b.article_id === article.article_id) : false;

  useEffect(() => {
    // If article not found in store, fetch it
    if (!article && article_id && !isLoading && !apiError) {
      const fetchArticle = async () => {
        try {
          setIsLoading(true);
          const res = await fetch(`/api?id=${encodeURIComponent(article_id)}`);
          const data = await res.json();
          
          if (data.results && data.results.length > 0) {
            setLocalArticle(data.results[0]);
          } else if (data.status === 'error') {
            setApiError(data.message || "API Error occurred");
          } else {
            setApiError("Article not found in the latest news database.");
          }
        } catch (err) {
          console.error(err);
          setApiError("Failed to connect to the news server.");
        } finally {
          setIsLoading(false);
        }
      };
      fetchArticle();
    }
  }, [article_id, article, isLoading, apiError]);

  if (isLoading) {
    return (
      <div className="container py-20 text-center space-y-4">
        <SkeletonCard className="mx-auto max-w-xl" />
        <p className="text-muted-foreground animate-pulse">{t.fetching}</p>
      </div>
    );
  }

  if (!article || apiError) {
    return (
      <div className="container py-20 text-center max-w-md mx-auto">
        <div className="bg-destructive/10 p-6 rounded-2xl border border-destructive/20 mb-6">
           <h1 className="text-2xl font-bold mb-2 text-destructive">{t.articleNotAvailable}</h1>
           <p className="text-muted-foreground text-sm">
             {apiError || t.articleNotAvailable}
           </p>
        </div>
        <Button onClick={() => router.push('/')} className="w-full">
          {t.backToFeed}
        </Button>
      </div>
    );
  }

  return (
    <article className="min-h-screen bg-background pb-20">
      {/* Header Image */}
      <div className="relative w-full h-[40vh] md:h-[50vh] bg-muted">
        {article.image_url && !imageError ? (
          <Image
            src={article.image_url}
            alt={article.title}
            fill
            className="object-cover"
            priority
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-secondary">
             <span className="text-4xl font-bold opacity-20">GDN</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        
        <Button 
          variant="outline" 
          size="icon" 
          className="absolute top-4 left-4 rounded-full bg-background/50 hover:bg-background backdrop-blur"
          onClick={() => router.back()}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
      </div>

      <div className="container max-w-3xl -mt-20 relative z-10 px-4">
        <div className="bg-card border rounded-xl shadow-lg p-6 md:p-10 space-y-6">
           <div className="flex flex-wrap gap-2 items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {article.category?.map((cat: string) => (
                  <Badge key={cat} variant="secondary">{cat}</Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" onClick={() => toggleBookmark(article)}>
                  <Bookmark className={cn("h-5 w-5", isBookmarked && "text-primary fill-current")} />
                </Button>
                <Button 
                variant="ghost" 
                size="icon"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: article.title,
                      text: article.description || undefined,
                      url: window.location.href
                    });
                  }
                }}
              >
                 <Share2 className="h-5 w-5" />
               </Button>
             </div>
          </div>

          <h1 className={cn(
            "text-2xl md:text-4xl font-bold leading-tight text-foreground",
            article.language === 'gu' && "font-gujarati"
          )}>
            {article.title}
          </h1>

          <div className="flex items-center gap-4 py-4 border-y text-sm text-muted-foreground">
             {article.source_icon && <img src={article.source_icon} alt="" className="w-8 h-8 rounded-full" />}
             <span className="font-semibold text-foreground">{article.source_name}</span>
             <span>•</span>
             <span className="flex items-center gap-1">
               <Calendar className="h-4 w-4" />
               {new Date(article.pubDate).toLocaleDateString(undefined, { dateStyle: 'long' })}
             </span>
          </div>

          <div className={cn(
            "prose prose-lg dark:prose-invert max-w-none text-foreground/90 leading-relaxed",
            article.language === 'gu' && "font-gujarati"
          )}>
            <p className="whitespace-pre-wrap">{article.description}</p>
          </div>

          <div className="pt-8 border-b pb-12">
            <Button className="w-full" size="lg" asChild>
              <a href={article.link} target="_blank" rel="noopener noreferrer">
                {t.originalArticle} <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          {/* Related News Section */}
          <div className="pt-12 space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <div className="h-5 w-1 bg-primary rounded-full" />
                {t.relatedNews}
              </h2>
              {article.category && article.category[0] && (
                <Button variant="link" onClick={() => router.push(`/?category=${article.category![0]}`)}>
                  {t.viewAll} {article.category[0]}
                </Button>
              )}
            </div>
            
            <RelatedNewsSection 
              category={article.category?.[0]} 
              currentId={article.article_id} 
              language={article.language}
            />
          </div>
        </div>
      </div>
    </article>
  );
}

function RelatedNewsSection({ category, currentId, language }: { category?: string, currentId: string, language?: string }) {
  const [related, setRelated] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRelated = async () => {
      try {
        const res = await fetch(`/api?category=${category || 'top'}&language=${language || 'gu'}`);
        const data = await res.json();
        if (data.results) {
          setRelated(data.results.filter((a: NewsArticle) => a.article_id !== currentId).slice(0, 3));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchRelated();
  }, [category, currentId, language]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {[1, 2, 3].map(i => <div key={i} className="h-64 bg-muted animate-pulse rounded-xl" />)}
      </div>
    );
  }

  if (related.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {related.map(item => (
        <Link key={item.article_id} href={`/news/${encodeURIComponent(item.article_id)}`} className="group flex flex-col gap-3">
          <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
            {item.image_url ? (
              <Image src={item.image_url} alt={item.title} fill className="object-cover transition-transform group-hover:scale-105" />
            ) : (
              <div className="h-full w-full flex items-center justify-center bg-secondary font-bold opacity-20">GDN</div>
            )}
          </div>
          <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors font-gujarati">
            {item.title}
          </h3>
          <p className="text-[10px] text-muted-foreground uppercase">{item.source_name}</p>
        </Link>
      ))}
    </div>
  );
}
