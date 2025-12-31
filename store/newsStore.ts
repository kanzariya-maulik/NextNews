import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { NewsArticle, Language } from '@/types/news';

interface NewsState {
  articles: NewsArticle[];
  nextPage: string | null;
  language: Language;
  selectedCategory: string | null;
  searchQuery: string;
  bookmarks: NewsArticle[];
  readingHistory: NewsArticle[];
  isLoading: boolean;
  
  // Actions
  setArticles: (articles: NewsArticle[], append?: boolean) => void;
  setNextPage: (page: string | null) => void;
  setLanguage: (lang: Language) => void;
  setCategory: (category: string | null) => void;
  setSearchQuery: (query: string) => void;
  toggleBookmark: (article: NewsArticle) => void;
  addToHistory: (article: NewsArticle) => void;
  setLoading: (loading: boolean) => void;
  resetFeed: () => void;
}

export const useNewsStore = create<NewsState>()(
  persist(
    (set) => ({
      articles: [],
      nextPage: null,
      language: 'gu',
      selectedCategory: null,
      searchQuery: '',
      bookmarks: [],
      readingHistory: [],
      isLoading: false,

      setArticles: (newArticles, append = false) => set((state) => ({
        articles: append 
          ? [...state.articles, ...newArticles.filter(n => !state.articles.find(e => e.article_id === n.article_id))]
          : newArticles
      })),

      setNextPage: (page) => set({ nextPage: page }),
      
      setLanguage: (lang) => set({ language: lang, articles: [], nextPage: null }), // Reset feed on lang change
      
      setCategory: (category) => set({ selectedCategory: category }),
      
      setSearchQuery: (query) => set({ searchQuery: query }),
      
      toggleBookmark: (article) => set((state) => {
        const exists = state.bookmarks.find(b => b.article_id === article.article_id);
        return {
          bookmarks: exists 
            ? state.bookmarks.filter(b => b.article_id !== article.article_id)
            : [article, ...state.bookmarks]
        };
      }),
      
      addToHistory: (article) => set((state) => {
        const filtered = state.readingHistory.filter(h => h.article_id !== article.article_id);
        return {
          readingHistory: [article, ...filtered].slice(0, 10)
        };
      }),

      setLoading: (loading) => set({ isLoading: loading }),

      resetFeed: () => set({ articles: [], nextPage: null })
    }),
    {
      name: 'news-storage', // unique name
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ 
        bookmarks: state.bookmarks,
        readingHistory: state.readingHistory,
        language: state.language
      }),
    }
  )
);
