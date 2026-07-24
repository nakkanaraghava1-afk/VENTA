import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useRouter } from '@/lib/router';
import { Reveal } from '@/components/Reveal';
import { ProductCard } from '@/components/ProductCard';
import type { Product } from '@/lib/types';

export function BestSellers() {
  const { navigate } = useRouter();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .eq('is_best_seller', true)
        .limit(4);
      if (data) setProducts(data as Product[]);
    })();
  }, []);

  if (!products.length) return null;

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-8xl px-5 sm:px-8">
        <Reveal className="flex items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-white/40 mb-3">
              Best Sellers
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold">
              Most Wanted
            </h2>
          </div>
          <button
            onClick={() => navigate('/shop?filter=best')}
            className="hidden sm:flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors group"
          >
            View All
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </Reveal>

        <div className="grid gap-5 grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>

        <div className="mt-8 sm:hidden text-center">
          <button onClick={() => navigate('/shop?filter=best')} className="btn-ghost">
            View All
          </button>
        </div>
      </div>
    </section>
  );
}
