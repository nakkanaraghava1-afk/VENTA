import { Star } from 'lucide-react';
import { cx } from '@/lib/format';

export function StarRating({
  value,
  size = 14,
  className,
}: {
  value: number;
  size?: number;
  className?: string;
}) {
  return (
    <div className={cx('flex items-center gap-0.5', className)}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={cx(
            i <= Math.round(value) ? 'text-white' : 'text-white/25',
          )}
          fill={i <= Math.round(value) ? 'currentColor' : 'none'}
        />
      ))}
    </div>
  );
}
