import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  centered = true,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(centered && "text-center", "mb-5 sm:mb-8 lg:mb-10", className)}>
      <h2 className="font-display text-lg sm:text-3xl lg:text-4xl font-bold text-warm-gray-900">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-1.5 sm:mt-2 text-xs sm:text-base text-warm-gray-500 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
      {/* Ornamental divider */}
      <div className={cn("flex items-center gap-2 mt-2.5 sm:mt-4", centered && "justify-center")}>
        <span className="w-6 sm:w-8 h-px bg-gold-300" />
        <span className="text-gold-500 text-xs">✦</span>
        <span className="w-6 sm:w-8 h-px bg-gold-300" />
      </div>
    </div>
  );
}
