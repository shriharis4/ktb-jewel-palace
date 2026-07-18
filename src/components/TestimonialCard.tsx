import { BadgeCheck } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  rating: number;
  text: string;
  date?: string;
  isVerified?: boolean;
}

export default function TestimonialCard({
  name,
  rating,
  text,
  date,
  isVerified,
}: TestimonialCardProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="bg-white rounded-xl border border-warm-gray-100 p-4 sm:p-5 shadow-sm hover:shadow-md transition-shadow duration-300">
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        {/* Avatar */}
        <div className="w-10 h-10 bg-gold-100 rounded-full flex items-center justify-center shrink-0">
          <span className="text-sm font-bold text-gold-700">{initials}</span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <h4 className="text-sm font-semibold text-warm-gray-800 truncate">
              {name}
            </h4>
            {isVerified && (
              <BadgeCheck size={14} className="text-blue-500 shrink-0" aria-label="Verified review" />
            )}
          </div>

          {/* Stars */}
          <div className="flex items-center gap-0.5 mt-0.5">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className={i < rating ? "text-gold-500" : "text-warm-gray-200"}
                aria-hidden="true"
              >
                ★
              </span>
            ))}
            <span className="sr-only">{rating} out of 5 stars</span>
          </div>
        </div>
      </div>

      {/* Review Text */}
      <p className="text-sm text-warm-gray-600 leading-relaxed line-clamp-4">
        &ldquo;{text}&rdquo;
      </p>

      {/* Date */}
      {date && (
        <p className="mt-3 text-[10px] text-warm-gray-400">
          {new Date(date).toLocaleDateString("en-IN", {
            month: "short",
            year: "numeric",
          })}
        </p>
      )}
    </div>
  );
}
