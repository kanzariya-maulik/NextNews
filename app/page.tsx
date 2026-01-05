"use client";

import { useEffect, useRef, useState } from "react";
import type { NewsArticle, NewsResponse } from "@/app/types/news";
import { FeedAdPlaceholder, BannerAdPlaceholder } from "@/components/AdSense";

// Pulse Logo Component
const PulseLogo = ({ size = 32 }: { size?: number }) => (
  <div className="flex items-center gap-3">
    <div className="relative">
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="16" fill="url(#pulseGradient)" />
        <path 
          d="M8 16h4l2-6 4 12 2-6h4" 
          stroke="white" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient id="pulseGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1d9bf0" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 opacity-20 animate-pulse"></div>
    </div>
    <span className="text-xl font-bold pulse-gradient">Pulse</span>
  </div>
);

// Loading skeleton component
const TweetSkeleton = () => (
  <div className="border-separator px-4 py-3">
    <div className="flex gap-3">
      <div className="shimmer-dark w-12 h-12 rounded-full"></div>
      <div className="flex-1 space-y-3">
        <div className="flex gap-2">
          <div className="shimmer-dark h-4 w-24 rounded"></div>
          <div className="shimmer-dark h-4 w-16 rounded"></div>
        </div>
        <div className="space-y-2">
          <div className="shimmer-dark h-4 w-full rounded"></div>
          <div className="shimmer-dark h-4 w-3/4 rounded"></div>
        </div>
        <div className="shimmer-dark h-32 w-full rounded-2xl"></div>
        <div className="flex gap-6">
          <div className="shimmer-dark h-4 w-12 rounded"></div>
          <div className="shimmer-dark h-4 w-12 rounded"></div>
          <div className="shimmer-dark h-4 w-12 rounded"></div>
        </div>
      </div>
    </div>
  </div>
);

// Tweet-style news card component
const NewsCard = ({ article, index }: { article: NewsArticle; index: number }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "now";
    if (diffInHours < 24) return `${diffInHours}h`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <article 
      className="border-separator px-4 py-3 tweet-hover slide-in"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="flex gap-3">
        {/* Avatar */}
        <div className="flex-shrink-0">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
            {article.source_name.charAt(0).toUpperCase()}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center gap-2 mb-1">
            <span className="font-bold text-white truncate">{article.source_name}</span>
            <span className="text-gray-500 text-sm">@{article.source_name.toLowerCase().replace(/\s+/g, '')}</span>
            <span className="text-gray-500">·</span>
            <span className="text-gray-500 text-sm">{formatTime(article.pubDate)}</span>
          </div>

          {/* Tweet content */}
          <div className="mb-3">
            <h2 className="text-white text-[15px] leading-5 mb-2 font-normal">
              {article.title}
            </h2>
            {article.description && (
              <p className="text-gray-400 text-[15px] leading-5 line-clamp-2">
                {article.description}
              </p>
            )}
          </div>

          {/* Image */}
          {article.image_url && !imageError && (
            <div className="mb-3 rounded-2xl overflow-hidden border border-gray-800 relative">
              {!imageLoaded && (
                <div className="shimmer-dark w-full h-64"></div>
              )}
              <img
                src={article.image_url}
                alt={article.title}
                className={`w-full h-auto max-h-96 object-cover transition-opacity duration-300 ${
                  imageLoaded ? 'opacity-100' : 'opacity-0 absolute inset-0'
                }`}
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageError(true)}
                loading="lazy"
              />
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between max-w-md text-gray-500">
            <button className="flex items-center gap-2 hover:text-blue-400 transition-colors group">
              <div className="p-2 rounded-full group-hover:bg-blue-400/10 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <span className="text-sm">Reply</span>
            </button>

            <button className="flex items-center gap-2 hover:text-green-400 transition-colors group">
              <div className="p-2 rounded-full group-hover:bg-green-400/10 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <span className="text-sm">Repost</span>
            </button>

            <button className="flex items-center gap-2 hover:text-red-400 transition-colors group">
              <div className="p-2 rounded-full group-hover:bg-red-400/10 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <span className="text-sm">Like</span>
            </button>

            <button className="flex items-center gap-2 hover:text-blue-400 transition-colors group">
              <div className="p-2 rounded-full group-hover:bg-blue-400/10 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                </svg>
              </div>
              <span className="text-sm">Share</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default function HomePage() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [nextPage, setNextPage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  const loaderRef = useRef<HTMLDivElement | null>(null);

  const fetchNews = async (page?: string) => {
    if (loading) return;
    setLoading(true);

    try {
      const url = page ? `/api?page=${page}` : `/api/`;
      const res = await fetch(url);
      const data: NewsResponse = await res.json();

      setArticles((prev) => [...prev, ...data.results]);
      setNextPage(data.nextPage ?? null);
    } catch (error) {
      console.error('Failed to fetch news:', error);
    } finally {
      setLoading(false);
      setInitialLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  useEffect(() => {
    if (!loaderRef.current || !nextPage || loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          fetchNews(nextPage);
        }
      },
      { threshold: 0.1, rootMargin: '100px' }
    );

    observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [nextPage, loading]);

  // Function to render feed items with ad placeholders
  const renderFeedWithAds = () => {
    const feedItems = [];
    
    // Add banner ad placeholder at the top
    feedItems.push(
      <BannerAdPlaceholder key="banner-top" />
    );

    articles.forEach((article, index) => {
      // Add news article
      feedItems.push(
        <NewsCard key={article.article_id} article={article} index={index} />
      );

      // Insert ad placeholder every 7 articles (less frequent for better UX)
      if ((index + 1) % 7 === 0) {
        feedItems.push(
          <FeedAdPlaceholder key={`ad-${index}`} />
        );
      }
    });

    return feedItems;
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-2xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <PulseLogo />
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-900 rounded-full transition-colors">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button className="p-2 hover:bg-gray-900 rounded-full transition-colors">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Feed */}
      <main className="max-w-2xl mx-auto">
        {initialLoading ? (
          <div>
            {Array.from({ length: 8 }).map((_, i) => (
              <TweetSkeleton key={i} />
            ))}
          </div>
        ) : (
          <>
            {renderFeedWithAds()}

            {/* Load more indicator */}
            {nextPage && (
              <div ref={loaderRef} className="flex justify-center py-8">
                {loading ? (
                  <div className="flex items-center gap-3 text-gray-500">
                    <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-sm">Loading more stories...</span>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="w-6 h-6 mx-auto mb-2 text-gray-600">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            )}

            {!nextPage && !loading && articles.length > 0 && (
              <div className="text-center py-12 border-separator">
                <div className="w-12 h-12 mx-auto mb-4 text-gray-600">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-gray-500 text-sm">You're all caught up with the pulse!</p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}