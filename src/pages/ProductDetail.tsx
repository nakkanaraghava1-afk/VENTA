import { useEffect, useState } from 'react';
import { ArrowLeft, Check, Heart, Minus, Plus, ShoppingBag, Truck, ShieldCheck, RotateCcw } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useRouter } from '@/lib/router';
import { useStore } from '@/lib/store';
import { inr, cx } from '@/lib/format';
import { StarRating } from '@/components/StarRating';
import { ProductCard } from '@/components/ProductCard';
import type { Product, Review } from '@/lib/types';

export function ProductDetail({ slug }: { slug: string }) {
  const { navigate } = useRouter();
  const { addToCart, toggleWishlist, isWished } = useStore();
  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [related, setRelated] = useState<Product[]>([]);
  const [size, setSize] = useState('');
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);

  // review form
  const [rv, setRv] = useState({ name: '', rating: 5, title: '', body: '' });
  const [rvSent, setRvSent] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data: p } = await supabase
        .from('products')
        .select('*')
        .eq('slug', slug)
        .eq('is_active', true)
        .maybeSingle();
      if (p) {
        const prod = p as Product;
        setProduct(prod);
        setSize(prod.sizes[0] || 'M');
        const [{ data: r }, { data: rel }] = await Promise.all([
          supabase
            .from('reviews')
            .select('id, product_id, name, rating, title, body, approved, created_at')
            .eq('product_id', prod.id)
            .eq('approved', true)
            .order('created_at', { ascending: false }),
          supabase
            .from('products')
            .select('*')
            .eq('is_active', true)
            .eq('category_id', prod.category_id || '')
            .neq('id', prod.id)
            .limit(4),
        ]);
        if (r) setReviews(r as Review[]);
        if (rel) setRelated(rel as Product[]);
      }
      setLoading(false);
    })();
  }, [slug]);

  const onAdd = () => {
    if (!product) return;
    addToCart(product, size, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product || !rv.name || !rv.body) return;
    await supabase.from('reviews').insert({
      product_id: product.id,
      name: rv.name,
      rating: rv.rating,
      title: rv.title || null,
      body: rv.body,
      approved: false,
    });
    setRvSent(true);
    setRv({ name: '', rating: 5, title: '', body: '' });
    setTimeout(() => setRvSent(false), 5000);
  };

  if (loading) {
    return (
      <div className="pt-24 min-h-screen">
        <div className="mx-auto max-w-8xl px-5 sm:px-8 grid gap-10 lg:grid-cols-2">
          <div className="aspect-[4/5] rounded-2xl bg-vanta-surface animate-pulse" />
          <div className="space-y-4">
            <div className="h-8 w-2/3 rounded bg-vanta-surface animate-pulse" />
            <div className="h-6 w-1/3 rounded bg-vanta-surface animate-pulse" />
            <div className="h-24 w-full rounded bg-vanta-surface animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-32 min-h-screen text-center">
        <p className="text-white/60">Product not found.</p>
        <button onClick={() => navigate('/shop')} className="btn-ghost mt-6">Back to Shop</button>
      </div>
    );
  }

  const wished = isWished(product.id);

  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="mx-auto max-w-8xl px-5 sm:px-8">
        <button
          onClick={() => navigate('/shop')}
          className="mb-6 inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
        >
          <ArrowLeft size={16} /> Back to Shop
        </button>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* image */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-vanta-surface border border-vanta-border">
            {product.image_url && (
              <img src={product.image_url} alt={product.name} className="h-full w-full object-cover" />
            )}
            {product.is_best_seller && (
              <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-black">
                BEST SELLER
              </span>
            )}
          </div>

          {/* info */}
          <div className="flex flex-col">
            <h1 className="font-display text-3xl sm:text-4xl font-bold">{product.name}</h1>
            <div className="mt-3 flex items-center gap-3">
              <StarRating value={product.rating} size={16} />
              <span className="text-sm text-white/50">{product.rating} · {reviews.length} reviews</span>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <span className="font-display text-3xl font-bold">{inr(Number(product.price))}</span>
              {product.compare_at_price && (
                <>
                  <span className="text-lg text-muted line-through">{inr(Number(product.compare_at_price))}</span>
                  <span className="rounded-full bg-red-600/20 text-red-400 px-2.5 py-0.5 text-xs font-semibold">
                    Save {inr(Number(product.compare_at_price) - Number(product.price))}
                  </span>
                </>
              )}
            </div>

            <p className="mt-5 text-white/60 leading-relaxed">{product.description}</p>

            {/* sizes */}
            <div className="mt-7">
              <p className="text-xs font-semibold tracking-wide uppercase text-white/40 mb-3">Size</p>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={cx(
                      'min-w-[3rem] rounded-xl border px-4 py-2.5 text-sm font-medium transition-all',
                      size === s
                        ? 'border-white bg-white text-black'
                        : 'border-white/15 text-white/70 hover:border-white/40',
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* qty + actions */}
            <div className="mt-7 flex items-center gap-4">
              <div className="flex items-center rounded-full border border-white/15">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3 hover:text-white text-white/60 transition-colors">
                  <Minus size={16} />
                </button>
                <span className="w-10 text-center text-sm font-medium">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} className="p-3 hover:text-white text-white/60 transition-colors">
                  <Plus size={16} />
                </button>
              </div>
              <button
                onClick={onAdd}
                className={cx('btn-primary flex-1', added && 'bg-green-500 hover:bg-green-500')}
              >
                {added ? (
                  <><Check size={17} /> Added to Cart</>
                ) : (
                  <><ShoppingBag size={17} /> Add to Cart</>
                )}
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className={cx(
                  'p-3.5 rounded-full border transition-all',
                  wished ? 'bg-white text-black border-white' : 'border-white/15 hover:border-white/40',
                )}
                aria-label="Wishlist"
              >
                <Heart size={18} fill={wished ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* buy now */}
            <button
              onClick={() => { onAdd(); navigate('/cart'); }}
              className="btn-ghost mt-3"
            >
              Buy Now
            </button>

            {/* trust badges */}
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
              {[
                { Icon: Truck, label: 'Fast Delivery' },
                { Icon: ShieldCheck, label: 'Secure Checkout' },
                { Icon: RotateCcw, label: 'Easy Returns' },
              ].map(({ Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2 text-center">
                  <Icon size={20} className="text-white/70" />
                  <span className="text-xs text-white/50">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* reviews */}
        <div className="mt-20">
          <h2 className="font-display text-2xl font-bold mb-8">Customer Reviews</h2>
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-4">
              {reviews.length === 0 ? (
                <p className="text-white/50 text-sm">No reviews yet. Be the first to review!</p>
              ) : (
                reviews.map((r) => (
                  <div key={r.id} className="rounded-2xl border border-vanta-border bg-vanta-surface/60 p-5">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-white/10 flex items-center justify-center text-sm font-semibold">
                          {r.name.charAt(0)}
                        </div>
                        <span className="text-sm font-medium">{r.name}</span>
                      </div>
                      <StarRating value={r.rating} size={13} />
                    </div>
                    {r.title && <h4 className="font-display font-semibold text-sm mb-1">{r.title}</h4>}
                    <p className="text-sm text-white/60 leading-relaxed">{r.body}</p>
                  </div>
                ))
              )}
            </div>

            {/* write review */}
            <div>
              <form onSubmit={submitReview} className="rounded-2xl border border-vanta-border bg-vanta-surface/60 p-6">
                <h3 className="font-display font-semibold mb-4">Write a Review</h3>
                <div className="space-y-3">
                  <input
                    value={rv.name}
                    onChange={(e) => setRv({ ...rv, name: e.target.value })}
                    placeholder="Your name *"
                    required
                    className="w-full rounded-xl border border-white/10 bg-vanta-bg px-4 py-2.5 text-sm outline-none focus:border-white/40"
                  />
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-white/50">Rating:</span>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setRv({ ...rv, rating: i })}
                        className="text-lg"
                      >
                        <span className={i <= rv.rating ? 'text-white' : 'text-white/25'}>★</span>
                      </button>
                    ))}
                  </div>
                  <input
                    value={rv.title}
                    onChange={(e) => setRv({ ...rv, title: e.target.value })}
                    placeholder="Title"
                    className="w-full rounded-xl border border-white/10 bg-vanta-bg px-4 py-2.5 text-sm outline-none focus:border-white/40"
                  />
                  <textarea
                    value={rv.body}
                    onChange={(e) => setRv({ ...rv, body: e.target.value })}
                    placeholder="Your review *"
                    required
                    rows={3}
                    className="w-full rounded-xl border border-white/10 bg-vanta-bg px-4 py-2.5 text-sm outline-none focus:border-white/40 resize-none"
                  />
                  <button type="submit" className="btn-primary w-full">
                    {rvSent ? <><Check size={16} /> Submitted</> : 'Submit Review'}
                  </button>
                  {rvSent && (
                    <p className="text-xs text-center text-white/50 animate-fade-in">
                      Thanks! Your review will appear after approval.
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* related */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="font-display text-2xl font-bold mb-8">You May Also Like</h2>
            <div className="grid gap-5 grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
