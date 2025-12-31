"use client";

import { useIntersectionObserver } from "@/lib/observer";
import { Loader2 } from "lucide-react";

interface InfiniteScrollTriggerProps {
  onIntersect: () => void;
  isLoading: boolean;
  hasMore: boolean;
}

export const InfiniteScrollTrigger = ({ onIntersect, isLoading, hasMore }: InfiniteScrollTriggerProps) => {
  const triggerRef = useIntersectionObserver(() => {
    if (!isLoading && hasMore) {
      onIntersect();
    }
  });

  if (!hasMore) return <div className="py-8 text-center text-muted-foreground text-sm">No more articles to load</div>;

  return (
    <div ref={triggerRef} className="py-8 flex justify-center w-full">
      {isLoading && <Loader2 className="w-8 h-8 animate-spin text-primary" />}
    </div>
  );
};
