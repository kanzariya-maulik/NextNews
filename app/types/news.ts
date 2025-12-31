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

export interface NewsResponse {
  results: NewsArticle[];
  nextPage?: string;
}
