import { Award, Palette, Shirt, ShieldCheck, Truck } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

const features = [
  { Icon: Award, title: 'Premium Quality Fabrics', desc: 'Heavyweight 240 GSM cotton built to last wash after wash.' },
  { Icon: Palette, title: 'Unique & Trendy Designs', desc: 'Original prints you won\'t find anywhere else. Limited runs.' },
  { Icon: Shirt, title: 'Comfortable Fit', desc: 'Tailored silhouettes engineered for all-day comfort.' },
  { Icon: ShieldCheck, title: 'Secure Online Ordering', desc: 'Encrypted checkout with COD and online payment options.' },
  { Icon: Truck, title: 'Fast Delivery', desc: 'Dispatched within 24 hours. Pan-India delivery.' },
];

export function WhyVanta() {
  return (
    <section className="relative py-24 sm:py-32 border-y border-white/5 bg-vanta-surface/40">
      <div className="mx-auto max-w-8xl px-5 sm:px-8">
        <Reveal className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-white/40 mb-3">
            Why VENTA
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold">
            The VENTA Standard
          </h2>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 80}>
              <div className="group h-full rounded-2xl border border-vanta-border bg-vanta-bg/60 p-6 hover:border-white/30 hover:bg-white/[0.03] transition-all duration-400">
                <div className="mb-5 inline-flex p-3 rounded-xl bg-white/5 border border-white/10 group-hover:bg-white group-hover:text-black transition-all duration-400">
                  <f.Icon size={22} />
                </div>
                <h3 className="font-display text-base font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
