import { Heart, ShoppingBag } from 'lucide-react';
import { useRouter } from '@/lib/router';
import { useStore } from '@/lib/store';
import { inr, cx } from '@/lib/format';
import type { Product } from '@/lib/types';
import { StarRating } from './StarRating';

export function ProductCard({ product }: { product: Product }) {
  const { navigate } = useRouter();
  const { addToCart, toggleWishlist, isWished } = useStore();
  const wished = isWished(product.id);

  return (
    <div
      className="group relative cursor-pointer animate-fade-up"
      onClick={() => navigate(`/product/${product.slug}`)}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-vanta-surface border border-vanta-border">
        {product.image_url && (
          <img
            src={product.image_url}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

        {/* top badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.is_best_seller && (
            <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold tracking-wide text-black">
              BEST SELLER
            </span>
          )}
          {product.compare_at_price && (
            <span className="rounded-full bg-red-600/90 px-2.5 py-1 text-[10px] font-bold tracking-wide text-white">
              {Math.round((1 - Number(product.price) / Number(product.compare_at_price)) * 100)}% OFF
            </span>
          )}
        </div>

        {/* wishlist */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={cx(
            'absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all duration-300',
            wished
              ? 'bg-white text-black scale-105'
              : 'bg-black/40 text-white hover:bg-black/60 hover:scale-110',
          )}
          aria-label="Toggle wishlist"
        >
          <Heart size={15} fill={wished ? 'currentColor' : 'none'} />
        </button>

        {/* quick add */}
        <div className="absolute inset-x-3 bottom-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product, product.sizes[0] || 'M', 1);
            }}
            className="w-full flex items-center justify-center gap-2 rounded-full bg-white/95 backdrop-blur py-2.5 text-xs font-semibold text-black hover:bg-white transition-colors"
          >
            <ShoppingBag size={14} /> Quick Add
          </button>
        </div>
      </div>

      <div className="mt-3 px-0.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-medium text-white truncate">{product.name}</h3>
          <StarRating value={product.rating} size={12} />
        </div>
        <div className="mt-1 flex items-center gap-2">
          <span className="text-sm font-semibold text-white">{inr(Number(product.price))}</span>
          {product.compare_at_price && (
            <span className="text-xs text-muted line-through">
              {inr(Number(product.compare_at_price))}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
