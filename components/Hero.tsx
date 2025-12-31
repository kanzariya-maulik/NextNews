"use client";

import { NewsArticle } from "@/types/news";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { PlayCircle } from "lucide-react";

interface HeroProps {
  article: NewsArticle;
}

export const Hero = ({ article }: HeroProps) => {
  return (
    <Link href={`/news/${article.article_id}`} className="block group mb-8 relative rounded-xl overflow-hidden aspect-[21/9] w-full bg-muted">
      {article.image_url ? (
        <Image
          src={article.image_url}
          alt={article.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          priority
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-primary/80 to-primary flex items-center justify-center">
            <h1 className="text-4xl font-bold text-primary-foreground opacity-50">Featured Story</h1>
        </div>
      )}
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6 sm:p-10">
        <div className="max-w-3xl space-y-3 animate-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center gap-3">
            {article.category?.[0] && (
               <Badge className="bg-primary text-primary-foreground text-sm hover:bg-primary/90">{article.category[0]}</Badge>
            )}
            <span className="text-gray-300 text-sm font-medium flex items-center gap-2">
               {article.source_name} • {new Date(article.pubDate).toLocaleDateString()}
            </span>
          </div>
          
          <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight">
            {article.title}
          </h1>
          
          {article.description && (
             <p className="text-gray-300 line-clamp-2 md:line-clamp-3 max-w-2xl text-base sm:text-lg">
               {article.description}
             </p>
          )}
        </div>
      </div>
    </Link>
  );
};
