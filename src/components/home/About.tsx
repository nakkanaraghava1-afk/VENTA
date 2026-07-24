import { Reveal } from '@/components/Reveal';

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 scroll-mt-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-white/40 mb-3">
            About VENTA
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-8">
            Beyond Ordinary
          </h2>
          <p className="text-lg sm:text-xl text-white/60 leading-relaxed max-w-3xl mx-auto">
            VENTA is a modern fashion brand that creates premium printed
            t-shirts for men who want to express their individuality and
            confidence through style. Every piece is engineered with
            heavyweight fabrics, original prints, and a fit that moves with you.
          </p>
          <p className="mt-6 text-base text-white/40 max-w-2xl mx-auto">
            We believe clothing is a statement. Ours says you don't blend in —
            you stand out.
          </p>
        </Reveal>

        <Reveal delay={150} className="mt-14 grid grid-cols-3 gap-6 max-w-2xl mx-auto">
          {[
            ['50K+', 'Tees Shipped'],
            ['4.8★', 'Avg Rating'],
            ['24h', 'Dispatch Time'],
          ].map(([n, l]) => (
            <div key={l} className="text-center">
              <div className="font-display text-3xl sm:text-4xl font-bold glow-text">{n}</div>
              <div className="mt-1 text-xs text-white/40 tracking-wide uppercase">{l}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
