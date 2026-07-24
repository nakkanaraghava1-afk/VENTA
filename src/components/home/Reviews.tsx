import { useEffect, useState } from 'react';
import { Quote } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Reveal } from '@/components/Reveal';
import { StarRating } from '@/components/StarRating';
import type { Review } from '@/lib/types';

export function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('reviews')
        .select('id, product_id, name, rating, title, body, approved, created_at')
        .eq('approved', true)
        .order('created_at', { ascending: false })
        .limit(6);
      if (data) setReviews(data as Review[]);
    })();
  }, []);

  if (!reviews.length) return null;

  return (
    <section className="relative py-24 sm:py-32 border-y border-white/5 bg-vanta-surface/40">
      <div className="mx-auto max-w-8xl px-5 sm:px-8">
        <Reveal className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-white/40 mb-3">
            Customer Reviews
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold">
            Loved By Thousands
          </h2>
          <div className="mt-5 flex items-center justify-center gap-3">
            <StarRating value={5} size={18} />
            <span className="text-sm text-white/60">4.8 from 2,400+ reviews</span>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.id} delay={i * 80}>
              <div className="h-full rounded-2xl border border-vanta-border bg-vanta-bg/60 p-6 hover:border-white/20 transition-colors duration-400">
                <Quote size={26} className="text-white/15 mb-4" />
                {r.title && (
                  <h4 className="font-display font-semibold mb-2">{r.title}</h4>
                )}
                <p className="text-sm text-white/70 leading-relaxed mb-5">
                  "{r.body}"
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-white/10 flex items-center justify-center text-sm font-semibold">
                      {r.name.charAt(0)}
                    </div>
                    <span className="text-sm font-medium">{r.name}</span>
                  </div>
                  <StarRating value={r.rating} size={13} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
