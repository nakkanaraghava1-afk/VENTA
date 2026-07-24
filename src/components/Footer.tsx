import { Instagram, Twitter, Facebook, Phone, MessageCircle, Mail } from 'lucide-react';
import { useRouter } from '@/lib/router';
import { Logo } from './Logo';

export function Footer() {
  const { navigate } = useRouter();

  return (
    <footer className="relative border-t border-white/10 bg-vanta-surface/60">
      <div className="mx-auto max-w-8xl px-5 sm:px-8 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-4 text-sm text-muted leading-relaxed max-w-xs">
              Premium printed t-shirts designed for men who stand out. Wear
              beyond ordinary.
            </p>
            <div className="mt-5 flex gap-3">
              {[
                { Icon: Instagram, href: '#' },
                { Icon: Twitter, href: '#' },
                { Icon: Facebook, href: '#' },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="p-2.5 rounded-full border border-white/10 text-white/70 hover:text-white hover:border-white/40 hover:scale-110 transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 mb-4">
              Shop
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                ['Oversized Tees', '/shop?cat=oversized'],
                ['Graphic Tees', '/shop?cat=graphic-tees'],
                ['Minimalist', '/shop?cat=minimalist'],
                ['New Arrivals', '/shop?cat=new-arrivals'],
              ].map(([label, path]) => (
                <li key={label}>
                  <button
                    onClick={() => navigate(path)}
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 mb-4">
              Help
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <button onClick={() => navigate('/track')} className="text-white/60 hover:text-white transition-colors">
                  Track Your Order
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/#contact')} className="text-white/60 hover:text-white transition-colors">
                  Contact Us
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/#about')} className="text-white/60 hover:text-white transition-colors">
                  About VENTA
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/admin')} className="text-white/60 hover:text-white transition-colors">
                  Admin Panel
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 mb-4">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="tel:8367232769" className="flex items-center gap-2.5 text-white/60 hover:text-white transition-colors">
                  <Phone size={15} /> 8367232769
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/918367232769"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 text-white/60 hover:text-white transition-colors"
                >
                  <MessageCircle size={15} /> WhatsApp Chat
                </a>
              </li>
              <li>
                <a href="mailto:hello@venta.store" className="flex items-center gap-2.5 text-white/60 hover:text-white transition-colors">
                  <Mail size={15} /> hello@venta.store
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="divider-line my-10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} VENTA. Wear Beyond Ordinary. All rights reserved.</p>
          <p className="flex items-center gap-3">
            <span>COD Available</span>
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span>Secure Checkout</span>
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span>Fast Delivery</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
