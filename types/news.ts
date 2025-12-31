export interface NewsArticle {
  article_id: string;
  title: string;
  description?: string | null;
  link: string;
  source_name: string;
  pubDate: string;
  image_url?: string | null;
  source_id?: string;
  source_priority?: number;
  source_url?: string;
  source_icon?: string;
  language?: string;
  country?: string[];
  category?: string[];
  ai_tag?: string[];
  sentiment?: string;
  sentiment_stats?: string;
  ai_region?: string[];
  content?: string;
}

export interface NewsResponse {
  status: string;
  totalResults: number;
  results: NewsArticle[];
  nextPage: string | null;
}

export type Language = 'gu' | 'en' | 'hi';
