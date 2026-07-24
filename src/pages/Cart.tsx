import { ArrowRight, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useRouter } from '@/lib/router';
import { useStore } from '@/lib/store';
import { inr } from '@/lib/format';

export function Cart() {
  const { navigate } = useRouter();
  const { cart, removeFromCart, updateQty, cartTotal } = useStore();

  if (cart.length === 0) {
    return (
      <div className="pt-32 pb-24 min-h-screen">
        <div className="mx-auto max-w-2xl px-5 text-center">
          <div className="inline-flex p-5 rounded-full border border-white/10 bg-vanta-surface mb-6">
            <ShoppingBag size={32} className="text-white/40" />
          </div>
          <h1 className="font-display text-3xl font-bold mb-3">Your cart is empty</h1>
          <p className="text-white/50 mb-8">Looks like you haven't added anything yet.</p>
          <button onClick={() => navigate('/shop')} className="btn-primary">
            Start Shopping <ArrowRight size={17} />
          </button>
        </div>
      </div>
    );
  }

  const shipping = cartTotal > 1499 ? 0 : 79;
  const total = cartTotal + shipping;

  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-8">Your Cart</h1>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={`${item.product_id}-${item.size}`}
                className="flex gap-4 rounded-2xl border border-vanta-border bg-vanta-surface/60 p-4 animate-fade-up"
              >
                <button
                  onClick={() => navigate(`/product/${item.slug}`)}
                  className="shrink-0 h-24 w-24 overflow-hidden rounded-xl bg-vanta-bg"
                >
                  {item.image_url && (
                    <img src={item.image_url} alt={item.name} className="h-full w-full object-cover" />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <button
                    onClick={() => navigate(`/product/${item.slug}`)}
                    className="text-left text-sm font-medium hover:text-white/80"
                  >
                    {item.name}
                  </button>
                  <p className="text-xs text-white/40 mt-0.5">Size: {item.size}</p>
                  <p className="text-sm font-semibold mt-1">{inr(item.price)}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="flex items-center rounded-full border border-white/15">
                      <button onClick={() => updateQty(item.product_id, item.size, item.qty - 1)} className="p-2 text-white/60 hover:text-white">
                        <Minus size={13} />
                      </button>
                      <span className="w-8 text-center text-xs">{item.qty}</span>
                      <button onClick={() => updateQty(item.product_id, item.size, item.qty + 1)} className="p-2 text-white/60 hover:text-white">
                        <Plus size={13} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product_id, item.size)}
                      className="p-2 text-white/40 hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-sm font-semibold">{inr(item.price * item.qty)}</span>
                </div>
              </div>
            ))}
          </div>

          {/* summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl border border-vanta-border bg-vanta-surface/60 p-6">
              <h2 className="font-display text-lg font-semibold mb-5">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/60">Subtotal</span>
                  <span>{inr(cartTotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : inr(shipping)}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-white/40">
                    Add {inr(1499 - cartTotal)} more for free shipping.
                  </p>
                )}
                <div className="divider-line my-3" />
                <div className="flex justify-between text-base font-semibold">
                  <span>Total</span>
                  <span>{inr(total)}</span>
                </div>
              </div>
              <button onClick={() => navigate('/checkout')} className="btn-primary w-full mt-5">
                Checkout <ArrowRight size={17} />
              </button>
              <button onClick={() => navigate('/shop')} className="btn-ghost w-full mt-3">
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
