import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
  useCallback,
} from 'react';
import { supabase } from './supabase';
import { getSessionId } from './session';
import type { CartItem, Product } from './types';

type StoreCtx = {
  cart: CartItem[];
  addToCart: (p: Product, size: string, qty?: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateQty: (productId: string, size: string, qty: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWished: (productId: string) => boolean;
  wishlistCount: number;
};

const Ctx = createContext<StoreCtx | null>(null);

const CART_KEY = 'vanta_cart';
const WISH_KEY = 'vanta_wishlist_local';

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    } catch {
      return [];
    }
  });
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(WISH_KEY) || '[]');
    } catch {
      return [];
    }
  });
  const [dbWishlist, setDbWishlist] = useState<string[]>([]);
  const sessionId = getSessionId();

  // load wishlist from db
  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('wishlists')
        .select('product_id')
        .eq('session_id', sessionId);
      if (data) {
        setDbWishlist(data.map((d: { product_id: string }) => d.product_id));
        setWishlist(data.map((d: { product_id: string }) => d.product_id));
      }
    })();
  }, [sessionId]);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = useCallback((p: Product, size: string, qty = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (i) => i.product_id === p.id && i.size === size,
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: Math.min(next[idx].qty + qty, p.stock) };
        return next;
      }
      return [
        ...prev,
        {
          product_id: p.id,
          name: p.name,
          slug: p.slug,
          price: Number(p.price),
          image_url: p.image_url,
          size,
          qty: Math.min(qty, p.stock),
          stock: p.stock,
        },
      ];
    });
  }, []);

  const removeFromCart = useCallback((productId: string, size: string) => {
    setCart((prev) =>
      prev.filter((i) => !(i.product_id === productId && i.size === size)),
    );
  }, []);

  const updateQty = useCallback(
    (productId: string, size: string, qty: number) => {
      setCart((prev) =>
        prev.map((i) =>
          i.product_id === productId && i.size === size
            ? { ...i, qty: Math.max(1, Math.min(qty, i.stock)) }
            : i,
        ),
      );
    },
    [],
  );

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const has = prev.includes(productId);
        const next = has
          ? prev.filter((id) => id !== productId)
          : [...prev, productId];
        (async () => {
          if (has) {
            await supabase
              .from('wishlists')
              .delete()
              .eq('session_id', sessionId)
              .eq('product_id', productId);
          } else {
            await supabase
              .from('wishlists')
              .insert({ session_id: sessionId, product_id: productId });
          }
        })();
        return next;
      });
    },
    [sessionId],
  );

  const isWished = (id: string) => wishlist.includes(id);
  void dbWishlist;

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <Ctx.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        cartCount,
        cartTotal,
        wishlist,
        toggleWishlist,
        isWished,
        wishlistCount: wishlist.length,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
