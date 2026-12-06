import { Star } from 'lucide-react';

export default function RatingStars({ rating, size = 14, showCount, reviews }) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            size={size}
            className={
              i <= Math.round(rating)
                ? 'fill-amber-400 text-amber-400'
                : 'fill-stone-200 text-stone-200'
            }
          />
        ))}
      </div>
      {showCount && (
        <span className="text-xs font-medium text-stone-500">
          {rating.toFixed(1)} ({reviews.toLocaleString()})
        </span>
      )}
    </div>
  );
}
