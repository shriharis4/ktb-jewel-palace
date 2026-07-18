"use client";

import { Share2 } from "lucide-react";

interface ShareButtonProps {
  title: string;
}

export default function ShareButton({ title }: ShareButtonProps) {
  const handleShare = () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      navigator.share({ title, url: window.location.href });
    }
  };

  return (
    <button
      onClick={handleShare}
      className="flex items-center justify-center gap-2 px-6 py-3 border border-warm-gray-200 text-warm-gray-700 hover:bg-warm-gray-50 font-medium rounded-lg transition-colors"
    >
      <Share2 size={18} />
      Share
    </button>
  );
}
