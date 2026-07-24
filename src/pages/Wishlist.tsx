import { useEffect, useState } from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useRouter } from '@/lib/router';
import { useStore } from '@/lib/store';
import { ProductCard } from '@/components/ProductCard';
import { Reveal } from '@/components/Reveal';
import type { Product } from '@/lib/types';

export function Wishlist() {
  const { navigate } = useRouter();
  const { wishlist } = useStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      if (wishlist.length === 0) {
        setProducts([]);
        setLoading(false);
        return;
      }
      const { data } = await supabase
        .from('products')
        .select('*')
        .in('id', wishlist)
        .eq('is_active', true);
      setProducts((data || []) as Product[]);
      setLoading(false);
    })();
  }, [wishlist]);

  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="mx-auto max-w-8xl px-5 sm:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-white/40 mb-2">
            Saved Items
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">Your Wishlist</h1>
        </div>

        {loading ? (
          <div className="grid gap-5 grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-[4/5] rounded-2xl bg-vanta-surface animate-pulse" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-24">
            <div className="inline-flex p-5 rounded-full border border-white/10 bg-vanta-surface mb-6">
              <Heart size={32} className="text-white/40" />
            </div>
            <h2 className="font-display text-xl font-semibold mb-2">No saved items yet</h2>
            <p className="text-white/50 mb-8">Tap the heart on any product to save it here.</p>
            <button onClick={() => navigate('/shop')} className="btn-primary">
              Browse Products <ArrowRight size={17} />
            </button>
          </div>
        ) : (
          <div className="grid gap-5 grid-cols-2 lg:grid-cols-4">
            {products.map((p, i) => (
              <Reveal key={p.id} delay={Math.min(i * 50, 300)}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
