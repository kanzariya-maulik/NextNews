"use client";

import { useEffect } from 'react';
import { ADSENSE_CLIENT_ID } from '@/app/lib/ads';

// Simple Auto Ad component - Google will automatically place ads
export const AutoAd = ({ className = "" }: { className?: string }) => {
  useEffect(() => {
    // Auto ads are handled automatically by the AdSense script
    // No manual push needed for auto ads
  }, []);

  return (
    <div className={`w-full ${className}`}>
      {/* Auto ads will be inserted here automatically by Google */}
      <div className="text-center py-4">
        <span className="text-xs text-gray-500">Advertisement</span>
      </div>
    </div>
  );
};

// Placeholder for where ads might appear in the feed
export const FeedAdPlaceholder = () => {
  return (
    <div className="border-separator px-4 py-6">
      <div className="flex items-center justify-center">
        <div className="text-center">
          <div className="w-full h-24 bg-gray-800/30 rounded-lg flex items-center justify-center mb-2">
            <span className="text-xs text-gray-500">Auto Ad Space</span>
          </div>
          <span className="text-xs text-gray-500">
            Google will automatically place ads here
          </span>
        </div>
      </div>
    </div>
  );
};

// Banner ad placeholder
export const BannerAdPlaceholder = () => {
  return (
    <div className="w-full py-4">
      <div className="text-center mb-2">
        <span className="text-xs text-gray-500">Advertisement</span>
      </div>
      <div className="w-full h-20 bg-gray-800/30 rounded-lg flex items-center justify-center max-w-2xl mx-auto">
        <span className="text-xs text-gray-500">Auto Ad Banner Space</span>
      </div>
    </div>
  );
};