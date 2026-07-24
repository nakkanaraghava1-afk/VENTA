import { ArrowRight, Sparkles } from 'lucide-react';
import { useRouter } from '@/lib/router';
import { Logo } from '@/components/Logo';

export function Hero() {
  const { navigate } = useRouter();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* parallax layers */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(ellipse at 50% 40%, rgba(180,180,200,0.12) 0%, transparent 60%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        }}
      />

      <div className="relative z-10 px-6 text-center max-w-4xl mx-auto">
        <div className="animate-fade-in flex justify-center mb-8">
          <Logo glow size="lg" className="scale-150 sm:scale-[1.7]" />
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs text-white/70 mb-8 animate-fade-up delay-100">
          <Sparkles size={13} />
          Premium Printed T-Shirts
        </div>

        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight animate-fade-up delay-200">
          Wear Beyond
          <br />
          <span className="glow-text">Ordinary</span>
        </h1>

        <p className="mt-7 text-base sm:text-lg text-white/60 max-w-xl mx-auto animate-fade-up delay-300">
          Premium printed t-shirts designed for men who stand out. Crafted with
          heavyweight fabrics and bold, original prints.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up delay-400">
          <button onClick={() => navigate('/shop')} className="btn-primary group">
            Shop Now
            <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button onClick={() => navigate('/shop?cat=new-arrivals')} className="btn-ghost">
            Explore Collection
          </button>
        </div>

        <div className="mt-16 flex items-center justify-center gap-8 text-xs text-white/40 animate-fade-in delay-500">
          <span>4.8★ Rated</span>
          <span className="h-1 w-1 rounded-full bg-white/30" />
          <span>COD Available</span>
          <span className="h-1 w-1 rounded-full bg-white/30" />
          <span>Fast Delivery</span>
        </div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="h-9 w-5 rounded-full border border-white/20 flex items-start justify-center p-1.5">
          <div className="h-2 w-1 rounded-full bg-white/50" />
        </div>
      </div>
    </section>
  );
}
