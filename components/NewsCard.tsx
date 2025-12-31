"use client";

import { useNewsStore } from "@/store/newsStore";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bookmark, Share2, ExternalLink, Clock } from "lucide-react";
import type { NewsArticle } from "@/types/news";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/hooks/useTranslation";

interface NewsCardProps {
  article: NewsArticle;
}

export const NewsCard = ({ article }: NewsCardProps) => {
  const { toggleBookmark, bookmarks, addToHistory } = useNewsStore();
  const { t } = useTranslation();
  const isBookmarked = bookmarks.some((b) => b.article_id === article.article_id);
  const [imageError, setImageError] = useState(false);

  // Helper for relative time localized
  const timeAgo = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (seconds < 60) return t.justNow;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}${t.minAgo}`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}${t.hourAgo}`;
    return date.toLocaleDateString(); 
  };

  // Helper for reading time localized
  const getReadingTime = (text?: string) => {
     if (!text) return `1 ${t.minRead}`;
     const words = text.trim().split(/\s+/).length;
     const min = Math.ceil(words / 200);
     return `${min} ${t.minRead}`;
  };

  // Determine categories to show (max 1)
  const category = article.category && article.category.length > 0 ? article.category[0] : null;

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleBookmark(article);
  };

  return (
    <Link href={`/news/${encodeURIComponent(article.article_id)}`} onClick={() => addToHistory(article)}>
      <Card className="group h-full flex flex-col overflow-hidden hover:shadow-xl transition-all duration-300 border-muted hover:border-primary/50 bg-card">
        {/* Image Area */}
        <div className="relative h-52 w-full overflow-hidden bg-muted">
          {article.image_url && !imageError ? (
            <Image
              src={article.image_url}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
              onError={() => setImageError(true)}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900 text-secondary-foreground">
              <span className="text-4xl font-bold opacity-10">GDN</span>
            </div>
          )}
          
          {category && (
             <Badge className="absolute top-3 left-3 z-10 bg-primary/90 text-primary-foreground backdrop-blur-md shadow-sm border-none uppercase text-[10px] tracking-wider">
               {(t as any)[category] || category}
             </Badge>
          )}

          {/* Reading time badge bottom right */}
          <div className="absolute bottom-2 right-2 z-10 bg-black/60 text-white text-[10px] px-2 py-1 rounded-md backdrop-blur-sm flex items-center gap-1">
             <Clock className="w-3 h-3" /> {getReadingTime(article.description || article.content)}
          </div>
        </div>

        <CardContent className="p-5 flex-1 space-y-3">
           {/* Metadata Row */}
           <div className="flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                {article.source_icon ? (
                  <img src={article.source_icon} alt="" className="w-4 h-4 rounded-full" />
                ) : (
                  <div className="w-4 h-4 rounded-full bg-primary/20" />
                )}
                <span className="font-medium text-foreground">{article.source_name || "Unknown"}</span>
              </div>
              <time className="font-medium">{timeAgo(article.pubDate)}</time>
           </div>

          <h3 className={cn(
            "font-bold text-lg leading-snug line-clamp-3 group-hover:text-primary transition-colors",
            article.language === 'gu' ? "font-gujarati" : "font-sans"
          )}>
            {article.title}
          </h3>
          
          <p className={cn(
            "text-sm text-muted-foreground line-clamp-2 leading-relaxed",
            article.language === 'gu' && "font-gujarati"
          )}>
            {article.description}
          </p>
        </CardContent>

        <CardFooter className="p-4 pt-0 mt-auto flex justify-between items-center border-t bg-muted/5">
           <Button 
            variant="ghost" 
            size="sm" 
            className="text-muted-foreground hover:text-primary pl-0 gap-1"
           >
             {t.readFull} <ExternalLink className="h-3 w-3" />
           </Button>

           <div className="flex gap-1">
              <Button 
                variant="ghost" 
                size="icon" 
                className={cn("h-8 w-8 hover:text-primary hover:bg-primary/10", isBookmarked && "text-primary fill-current")}
                onClick={handleBookmark}
              >
                <Bookmark className={cn("h-4 w-4", isBookmarked && "fill-current")} />
              </Button>
               <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 hover:text-blue-500 hover:bg-blue-500/10"
                onClick={(e) => {
                  e.preventDefault();
                  // Native share if supported
                  if (navigator.share) {
                    navigator.share({
                      title: article.title,
                      text: article.description || undefined,
                      url: window.location.origin + `/news/${encodeURIComponent(article.article_id)}`
                    });
                  }
                }}
              >
                <Share2 className="h-4 w-4" />
              </Button>
           </div>
        </CardFooter>
      </Card>
    </Link>
  );
};
