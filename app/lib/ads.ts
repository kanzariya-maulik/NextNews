// AdSense configuration and utilities
export const ADSENSE_CLIENT_ID = "ca-pub-7500822934700671";

// Using Auto ads - no slot IDs needed, Google will automatically place ads
export const AD_SLOTS = {
  AUTO_AD: "auto", // Auto ads don't need specific slot IDs
} as const;

// Initialize AdSense ads
export const initializeAds = () => {
  if (typeof window !== "undefined" && window.adsbygoogle) {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (error) {
      console.error("AdSense initialization error:", error);
    }
  }
};

// Push ads to AdSense queue
export const pushAd = () => {
  if (typeof window !== "undefined") {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (error) {
      console.error("AdSense push error:", error);
    }
  }
};

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}
