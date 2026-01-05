// types/news.ts
export interface NewsArticle {
  article_id: string;
  title: string;
  description: string;
  image_url: string | null;
  link: string;
  source_name: string;
  pubDate: string;
}

export interface AdContent {
  ad_id: string;
  title: string;
  description: string;
  image_url: string | null;
  link: string;
  advertiser: string;
  cta_text: string;
  type: "sponsored" | "promoted";
}

export interface FeedItem {
  type: "news" | "ad";
  content: NewsArticle | AdContent;
  id: string;
}

export interface NewsResponse {
  results: NewsArticle[];
  nextPage?: string;
}
