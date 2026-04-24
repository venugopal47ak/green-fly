import { Star } from 'lucide-react';

const RatingStars = ({ rating }) => (
  <div className="flex items-center gap-1">
    {Array.from({ length: 5 }).map((_, index) => {
      const fill = index + 1 <= Math.round(rating);
      return (
        <Star
          key={index}
          size={16}
          className={fill ? 'fill-amber-400 text-amber-400' : 'text-[#c7b98f]'}
        />
      );
    })}
    <span className="ml-2 text-sm font-medium text-ink/70">{rating}</span>
  </div>
);

export default RatingStars;
