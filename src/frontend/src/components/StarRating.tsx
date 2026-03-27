import { Star } from "lucide-react";
import React from "react";

interface StarRatingProps {
  rating: number; // 0–5, supports half
  size?: number;
}

export function StarRating({ rating, size = 14 }: StarRatingProps) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={
            i <= Math.round(rating) ? "star-filled fill-current" : "star-empty"
          }
        />
      ))}
      <span className="ml-1 text-xs text-snack-brown-mid font-medium">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}
