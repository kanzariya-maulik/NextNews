import { getRedisClient } from "./redis";

const API_KEYS = [
  "pub_ada5dff2a86744a188753ff7bb1dfe03",
];

const INDEX_KEY = "news_api_key_index";

export async function getNextApiKey() {
  if (API_KEYS.length === 0) {
    throw new Error("No API keys configured");
  }

  if (API_KEYS.length === 1) {
    return API_KEYS[0];
  }

  try {
    const redis = await getRedisClient();
    // Increment index in Redis
    const nextIndex = await redis.incr(INDEX_KEY);
    
    // Safety check to keep index within bounds (though incr is fine)
    const index = nextIndex % API_KEYS.length;
    
    // We could also reset it if it gets too large, but MOD is fine.
    return API_KEYS[index];
  } catch (error) {
    console.error("Redis error in API rotation, falling back to first key:", error);
    return API_KEYS[0];
  }
}
