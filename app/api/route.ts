import { NextResponse } from "next/server";
import { getRedisClient } from "@/lib/redis";
import { getNextApiKey } from "@/lib/api-keys";

const BASE_URL = "https://newsdata.io/api/1/latest";
const CACHE_DURATION = 60 * 60;

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const page = searchParams.get("page");
    const language = searchParams.get("language") || "gu";
    const query = searchParams.get("q");
    const category = searchParams.get("category");
    const id = searchParams.get("id");

    const cacheKey = id 
      ? `news:id:${id}` 
      : `news:${language}:${page || 'first'}:${query || 'all'}:${category || 'all'}`;

    try {
      const redis = await getRedisClient();
      const cachedData = await redis.get(cacheKey);
      
      if (cachedData) {
        return NextResponse.json(JSON.parse(cachedData));
      }
    } catch (redisError) {
      console.error("Redis Cache Error (skipping cache):", redisError);
    }

    // Fetch from API if not cached
    const apiKey = await getNextApiKey();
    const url = new URL(BASE_URL);
    url.searchParams.set("apikey", apiKey);

    if (id) {
       url.searchParams.set("id", id);
    } else {
      url.searchParams.set("removeduplicate", "1");
      url.searchParams.set("language", language);
      url.searchParams.set("prioritydomain", "top");

      if (query) {
         url.searchParams.set("q", query);
      }
      
      if (category) {
         url.searchParams.set("category", category);
      }

      if (page) {
        url.searchParams.set("page", page);
      }
    }

    const res = await fetch(url.toString(), {
      next: { revalidate: 0 }, // Disable Next.js fetch cache in favor of Redis
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch news" },
        { status: res.status }
      );
    }

    const data = await res.json();
    
    // Validate data before caching (don't cache errors)
    if (data.status === 'success') {
      try {
        const redis = await getRedisClient();
        await redis.set(cacheKey, JSON.stringify(data), {
          EX: CACHE_DURATION
        });
      } catch (cacheError) {
        console.error("Failed to set cache:", cacheError);
      }
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}
