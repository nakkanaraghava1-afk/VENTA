import { useEffect, useMemo, useState } from 'react';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useRouter } from '@/lib/router';
import { ProductCard } from '@/components/ProductCard';
import { Reveal } from '@/components/Reveal';
import { cx } from '@/lib/format';
import type { Product, Category } from '@/lib/types';

export function Shop() {
  const { route, navigate } = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [cats, setCats] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const activeCat = route.params.cat || '';
  const query = route.params.q || '';
  const filter = route.params.filter || '';
  const [sort, setSort] = useState('featured');
  const [localQ, setLocalQ] = useState(query);

  useEffect(() => {
    (async () => {
      const [pRes, cRes] = await Promise.all([
        supabase.from('products').select('*').eq('is_active', true),
        supabase.from('categories').select('*').order('display_order'),
      ]);
      if (pRes.data) setProducts(pRes.data as Product[]);
      if (cRes.data) setCats(cRes.data as Category[]);
      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    setLocalQ(query);
  }, [query]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (activeCat) {
      const cat = cats.find((c) => c.slug === activeCat);
      if (cat) list = list.filter((p) => p.category_id === cat.id);
    }
    if (filter === 'best') list = list.filter((p) => p.is_best_seller);
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.description || '').toLowerCase().includes(q),
      );
    }
    if (sort === 'low') list.sort((a, b) => Number(a.price) - Number(b.price));
    if (sort === 'high') list.sort((a, b) => Number(b.price) - Number(a.price));
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, cats, activeCat, filter, query, sort]);

  const activeCatName = cats.find((c) => c.slug === activeCat)?.name;

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (activeCat) params.set('cat', activeCat);
    if (filter) params.set('filter', filter);
    if (localQ.trim()) params.set('q', localQ.trim());
    navigate(`/shop${params.toString() ? '?' + params.toString() : ''}`);
  };

  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="mx-auto max-w-8xl px-5 sm:px-8">
        {/* header */}
        <div className="mb-8 animate-fade-up">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-white/40 mb-2">
            Shop
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold">
            {activeCatName || (filter === 'best' ? 'Best Sellers' : query ? `Results for "${query}"` : 'All Products')}
          </h1>
          <p className="mt-2 text-sm text-white/50">
            {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
          </p>
        </div>

        {/* search + sort bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <form onSubmit={submitSearch} className="flex-1 flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5">
            <Search size={16} className="text-muted" />
            <input
              value={localQ}
              onChange={(e) => setLocalQ(e.target.value)}
              placeholder="Search products…"
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-white/40"
            />
            {localQ && (
              <button type="button" onClick={() => { setLocalQ(''); navigate('/shop'); }}>
                <X size={15} className="text-muted hover:text-white" />
              </button>
            )}
          </form>
          <div className="flex gap-3">
            <button
              onClick={() => setShowFilters((s) => !s)}
              className="lg:hidden flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm"
            >
              <SlidersHorizontal size={15} /> Filters
            </button>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-full border border-white/15 bg-vanta-surface px-4 py-2.5 text-sm outline-none cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div className="flex gap-8">
          {/* sidebar filters */}
          <aside
            className={cx(
              'lg:w-56 shrink-0',
              showFilters ? 'block' : 'hidden lg:block',
            )}
          >
            <div className="sticky top-24">
              <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/40 mb-4">
                Collections
              </h3>
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => navigate('/shop')}
                  className={cx(
                    'text-left text-sm py-2 px-3 rounded-lg transition-colors',
                    !activeCat && !filter ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white hover:bg-white/5',
                  )}
                >
                  All Products
                </button>
                <button
                  onClick={() => navigate('/shop?filter=best')}
                  className={cx(
                    'text-left text-sm py-2 px-3 rounded-lg transition-colors',
                    filter === 'best' ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white hover:bg-white/5',
                  )}
                >
                  Best Sellers
                </button>
                {cats.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => navigate(`/shop?cat=${c.slug}`)}
                    className={cx(
                      'text-left text-sm py-2 px-3 rounded-lg transition-colors',
                      activeCat === c.slug ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white hover:bg-white/5',
                    )}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* grid */}
          <div className="flex-1">
            {loading ? (
              <div className="grid gap-5 grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="aspect-[4/5] rounded-2xl bg-vanta-surface animate-pulse" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-24">
                <p className="text-white/50">No products found. Try a different search or filter.</p>
                <button onClick={() => navigate('/shop')} className="btn-ghost mt-6">
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid gap-5 grid-cols-2 lg:grid-cols-3">
                {filtered.map((p, i) => (
                  <Reveal key={p.id} delay={Math.min(i * 50, 300)}>
                    <ProductCard product={p} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
