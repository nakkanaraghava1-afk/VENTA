import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useRouter } from '@/lib/router';
import { Reveal } from '@/components/Reveal';
import type { Category } from '@/lib/types';

export function Collections() {
  const { navigate } = useRouter();
  const [cats, setCats] = useState<Category[]>([]);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('categories')
        .select('*')
        .order('display_order');
      if (data) setCats(data as Category[]);
    })();
  }, []);

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-8xl px-5 sm:px-8">
        <Reveal className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-white/40 mb-3">
            Featured Collections
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold">
            Curated For The Bold
          </h2>
        </Reveal>

        <div className="grid gap-4 sm:gap-5 grid-cols-2 lg:grid-cols-3">
          {cats.map((c, i) => (
            <Reveal key={c.id} delay={i * 80}>
              <button
                onClick={() => navigate(`/shop?cat=${c.slug}`)}
                className="group relative block w-full aspect-[3/4] sm:aspect-[4/5] overflow-hidden rounded-2xl bg-vanta-surface border border-vanta-border text-left"
              >
                {c.image_url && (
                  <img
                    src={c.image_url}
                    alt={c.name}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-semibold leading-tight">
                        {c.name}
                      </h3>
                      <p className="mt-1 text-xs text-white/50 line-clamp-2">
                        {c.description}
                      </p>
                    </div>
                    <span className="shrink-0 p-2 rounded-full border border-white/20 group-hover:bg-white group-hover:text-black group-hover:border-white transition-all duration-300">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
