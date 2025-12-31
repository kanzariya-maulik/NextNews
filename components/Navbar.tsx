"use client";

import Link from "next/link";
import { useNewsStore } from "@/store/newsStore";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Newspaper, Search, Globe, Bookmark, Menu } from "lucide-react";
import { useState, useEffect } from "react";
import { Language } from "@/types/news";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";

export const Navbar = () => {
  const { language, setLanguage, setSearchQuery, searchQuery } = useNewsStore();
  const { t } = useTranslation();
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const { setTheme, theme } = useTheme();

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(localSearch);
    }, 500);
    return () => clearTimeout(timer);
  }, [localSearch, setSearchQuery]);

  const languages: { code: Language; label: string }[] = [
    { code: "gu", label: "ગુજરાતી" },
    { code: "en", label: "English" },
    { code: "hi", label: "हिन्दी" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl mr-4" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <Newspaper className="h-6 w-6 text-primary" />
          <span className="hidden sm:inline-block">{t.appName}</span>
          <span className="sm:hidden">GDN</span>
        </Link>

        {/* Search - Hidden on mobile, visible on tablet+ */}
        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder={t.searchPlaceholder}
              className="pl-9 w-full bg-muted/50 focus:bg-background transition-colors"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            title="Toggle Theme"
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          <Link href="/bookmarks">
            <Button variant="ghost" size="icon" title="Bookmarks">
              <Bookmark className="h-5 w-5" />
            </Button>
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" title="Language">
                <Globe className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {languages.map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onClick={() => {
                     setLanguage(lang.code);
                     window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={language === lang.code ? "bg-accent" : ""}
                >
                  {lang.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
};
