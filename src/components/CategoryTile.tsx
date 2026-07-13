import Image from "next/image";
import Link from "next/link";

interface CategoryTileProps {
  name: string;
  slug: string;
  image?: string;
  description?: string;
  productCount?: number;
}

export default function CategoryTile({
  name,
  slug,
  image,
  description,
  productCount,
}: CategoryTileProps) {
  return (
    <Link
      href={`/collections?category=${slug}`}
      className="group relative overflow-hidden rounded-xl bg-warm-gray-100 aspect-[4/5] block"
    >
      {/* Background Image */}
      {image && (
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
      )}

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h3 className="font-display text-lg font-semibold text-white mb-1 group-hover:text-gold-300 transition-colors">
          {name}
        </h3>
        {description && (
          <p className="text-xs text-warm-gray-300 line-clamp-2 mb-1">
            {description}
          </p>
        )}
        {productCount !== undefined && productCount > 0 && (
          <span className="text-[10px] text-gold-300 font-medium">
            {productCount} pieces
          </span>
        )}
      </div>

      {/* Hover border accent */}
      <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-gold-400 transition-colors duration-300" />
    </Link>
  );
}
