import { useEffect, useState } from 'react';
import { Search, ShoppingBag, Heart, Menu, X, Phone } from 'lucide-react';
import { useRouter } from '@/lib/router';
import { useStore } from '@/lib/store';
import { cx } from '@/lib/format';
import { Logo } from './Logo';

export function Navbar() {
  const { navigate, route } = useRouter();
  const { cartCount, wishlistCount } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setSearchOpen(false);
  }, [route.path]);

  const links = [
    { label: 'Home', path: '/' },
    { label: 'Shop', path: '/shop' },
    { label: 'Best Sellers', path: '/shop?filter=best' },
    { label: 'New Arrivals', path: '/shop?cat=new-arrivals' },
    { label: 'Track Order', path: '/track' },
    { label: 'About', path: '/#about' },
    { label: 'Contact', path: '/#contact' },
  ];

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) {
      navigate(`/shop?q=${encodeURIComponent(q.trim())}`);
      setQ('');
      setSearchOpen(false);
    }
  };

  return (
    <>
      <header
        className={cx(
          'fixed top-0 inset-x-0 z-50 transition-all duration-500',
          scrolled ? 'glass border-b border-white/10' : 'bg-transparent',
        )}
      >
        <div className="mx-auto max-w-8xl px-5 sm:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            <button onClick={() => navigate('/')} className="shrink-0">
              <Logo glow={!scrolled} />
            </button>

            <nav className="hidden lg:flex items-center gap-7">
              {links.map((l) => (
                <button
                  key={l.label}
                  onClick={() => navigate(l.path)}
                  className="text-[13px] font-medium tracking-wide text-white/70 hover:text-white transition-colors duration-200"
                >
                  {l.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                onClick={() => setSearchOpen((s) => !s)}
                className="p-2.5 rounded-full hover:bg-white/10 transition-colors"
                aria-label="Search"
              >
                <Search size={18} />
              </button>
              <button
                onClick={() => navigate('/wishlist')}
                className="relative p-2.5 rounded-full hover:bg-white/10 transition-colors"
                aria-label="Wishlist"
              >
                <Heart size={18} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-white text-black text-[10px] font-bold flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => navigate('/cart')}
                className="relative p-2.5 rounded-full hover:bg-white/10 transition-colors"
                aria-label="Cart"
              >
                <ShoppingBag size={18} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-white text-black text-[10px] font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => setOpen((o) => !o)}
                className="lg:hidden p-2.5 rounded-full hover:bg-white/10 transition-colors"
                aria-label="Menu"
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {searchOpen && (
            <form
              onSubmit={submitSearch}
              className="pb-4 pt-1 animate-fade-in"
            >
              <div className="flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-5 py-3">
                <Search size={18} className="text-muted" />
                <input
                  autoFocus
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search t-shirts, collections…"
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-white/40"
                />
                <button type="submit" className="text-xs font-medium text-white/70 hover:text-white">
                  Go
                </button>
              </div>
            </form>
          )}
        </div>
      </header>

      {/* mobile drawer */}
      <div
        className={cx(
          'fixed inset-0 z-40 lg:hidden transition-opacity duration-300',
          open ? 'opacity-100' : 'opacity-0 pointer-events-none',
        )}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
        <div
          className={cx(
            'absolute right-0 top-0 h-full w-[78%] max-w-sm glass border-l border-white/10 p-6 pt-20 transition-transform duration-400',
            open ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <button
                key={l.label}
                onClick={() => navigate(l.path)}
                className="text-left py-3.5 px-4 rounded-xl text-base font-medium text-white/80 hover:text-white hover:bg-white/5 transition-colors"
              >
                {l.label}
              </button>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-white/10">
            <a
              href="tel:8367232769"
              className="flex items-center gap-3 text-sm text-white/70"
            >
              <Phone size={16} /> 8367232769
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
