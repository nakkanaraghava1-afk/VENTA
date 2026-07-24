import { useState } from 'react';
import { Check, CreditCard, Truck, Wallet, ArrowLeft, ShieldCheck } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useRouter } from '@/lib/router';
import { useStore } from '@/lib/store';
import { inr, cx } from '@/lib/format';
import type { Order } from '@/lib/types';

export function Checkout() {
  const { navigate } = useRouter();
  const { cart, cartTotal, clearCart } = useStore();
  const [form, setForm] = useState({
    customer_name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    notes: '',
  });
  const [payment, setPayment] = useState<'cod' | 'online'>('cod');
  const [placing, setPlacing] = useState(false);
  const [done, setDone] = useState<Order | null>(null);

  const shipping = cartTotal > 1499 ? 0 : 79;
  const total = cartTotal + shipping;

  const placeOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.customer_name || !form.phone || !form.address || !form.city || !form.pincode) return;
    setPlacing(true);

    const { data: order } = await supabase
      .from('orders')
      .insert({
        customer_name: form.customer_name,
        email: form.email || null,
        phone: form.phone,
        address: form.address,
        city: form.city,
        pincode: form.pincode,
        notes: form.notes || null,
        payment_method: payment,
        total,
        status: 'placed',
      })
      .select()
      .single();

    if (order) {
      const items = cart.map((c) => ({
        order_id: (order as Order).id,
        product_id: c.product_id,
        product_name: c.name,
        size: c.size,
        qty: c.qty,
        price: c.price,
        image_url: c.image_url,
      }));
      await supabase.from('order_items').insert(items);
      clearCart();
      setDone(order as Order);
    }
    setPlacing(false);
  };

  if (done) {
    return (
      <div className="pt-32 pb-24 min-h-screen">
        <div className="mx-auto max-w-xl px-5 text-center">
          <div className="inline-flex p-5 rounded-full bg-green-500/15 border border-green-500/30 mb-6 animate-scale-in">
            <Check size={36} className="text-green-400" />
          </div>
          <h1 className="font-display text-3xl font-bold mb-3">Order Placed!</h1>
          <p className="text-white/60 mb-2">
            Thank you, {done.customer_name}. Your order has been received.
          </p>
          <div className="mt-6 rounded-2xl border border-vanta-border bg-vanta-surface/60 p-6 text-left">
            <div className="flex justify-between mb-3">
              <span className="text-white/50 text-sm">Order Number</span>
              <span className="font-mono font-semibold">{done.order_number}</span>
            </div>
            <div className="flex justify-between mb-3">
              <span className="text-white/50 text-sm">Payment</span>
              <span className="text-sm">
                {done.payment_method === 'cod' ? 'Cash on Delivery' : 'Online Payment'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50 text-sm">Total</span>
              <span className="font-semibold">{inr(Number(done.total))}</span>
            </div>
          </div>
          <p className="mt-4 text-sm text-white/40">
            {done.payment_method === 'cod'
              ? 'Pay in cash when your order arrives.'
              : 'We will send a payment link to your phone shortly.'}
          </p>
          <div className="mt-8 flex gap-3 justify-center">
            <button onClick={() => navigate(`/track?order=${done.order_number}`)} className="btn-primary">
              Track Order
            </button>
            <button onClick={() => navigate('/shop')} className="btn-ghost">
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="pt-32 pb-24 min-h-screen text-center">
        <p className="text-white/60 mb-6">Your cart is empty.</p>
        <button onClick={() => navigate('/shop')} className="btn-primary">Shop Now</button>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <button onClick={() => navigate('/cart')} className="mb-6 inline-flex items-center gap-2 text-sm text-white/60 hover:text-white">
          <ArrowLeft size={16} /> Back to Cart
        </button>
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-8">Checkout</h1>

        <form onSubmit={placeOrder} className="grid gap-8 lg:grid-cols-3">
          {/* shipping + payment */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl border border-vanta-border bg-vanta-surface/60 p-6">
              <h2 className="font-display text-lg font-semibold mb-5">Shipping Details</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="text-xs text-white/50 mb-1.5 block">Full Name *</label>
                  <input required value={form.customer_name} onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-vanta-bg px-4 py-3 text-sm outline-none focus:border-white/40" placeholder="Your name" />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Email</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-vanta-bg px-4 py-3 text-sm outline-none focus:border-white/40" placeholder="you@email.com" />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Phone *</label>
                  <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-vanta-bg px-4 py-3 text-sm outline-none focus:border-white/40" placeholder="10-digit mobile" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs text-white/50 mb-1.5 block">Address *</label>
                  <input required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-vanta-bg px-4 py-3 text-sm outline-none focus:border-white/40" placeholder="House no, street, area" />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">City *</label>
                  <input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-vanta-bg px-4 py-3 text-sm outline-none focus:border-white/40" placeholder="City" />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Pincode *</label>
                  <input required value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-vanta-bg px-4 py-3 text-sm outline-none focus:border-white/40" placeholder="6-digit pincode" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs text-white/50 mb-1.5 block">Order Notes</label>
                  <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={2}
                    className="w-full rounded-xl border border-white/10 bg-vanta-bg px-4 py-3 text-sm outline-none focus:border-white/40 resize-none" placeholder="Delivery instructions (optional)" />
                </div>
              </div>
            </div>

            {/* payment */}
            <div className="rounded-2xl border border-vanta-border bg-vanta-surface/60 p-6">
              <h2 className="font-display text-lg font-semibold mb-5">Payment Method</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setPayment('cod')}
                  className={cx(
                    'flex items-start gap-3 rounded-xl border p-4 text-left transition-all',
                    payment === 'cod' ? 'border-white bg-white/5' : 'border-white/15 hover:border-white/40',
                  )}
                >
                  <Wallet size={20} className={payment === 'cod' ? 'text-white' : 'text-white/50'} />
                  <div>
                    <div className="text-sm font-semibold">Cash on Delivery</div>
                    <div className="text-xs text-white/50 mt-0.5">Pay when it arrives</div>
                  </div>
                  {payment === 'cod' && <Check size={16} className="ml-auto text-white" />}
                </button>
                <button
                  type="button"
                  onClick={() => setPayment('online')}
                  className={cx(
                    'flex items-start gap-3 rounded-xl border p-4 text-left transition-all',
                    payment === 'online' ? 'border-white bg-white/5' : 'border-white/15 hover:border-white/40',
                  )}
                >
                  <CreditCard size={20} className={payment === 'online' ? 'text-white' : 'text-white/50'} />
                  <div>
                    <div className="text-sm font-semibold">Online Payment</div>
                    <div className="text-xs text-white/50 mt-0.5">UPI / Card / Net Banking</div>
                  </div>
                  {payment === 'online' && <Check size={16} className="ml-auto text-white" />}
                </button>
              </div>
              {payment === 'online' && (
                <p className="mt-3 text-xs text-white/40 flex items-center gap-2">
                  <ShieldCheck size={14} /> A secure payment link will be sent to your phone after order confirmation.
                </p>
              )}
            </div>
          </div>

          {/* summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl border border-vanta-border bg-vanta-surface/60 p-6">
              <h2 className="font-display text-lg font-semibold mb-5">Your Order</h2>
              <div className="space-y-3 max-h-52 overflow-y-auto mb-4">
                {cart.map((item) => (
                  <div key={`${item.product_id}-${item.size}`} className="flex gap-3 text-sm">
                    <div className="h-12 w-12 shrink-0 rounded-lg overflow-hidden bg-vanta-bg">
                      {item.image_url && <img src={item.image_url} alt="" className="h-full w-full object-cover" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-xs">{item.name}</p>
                      <p className="text-white/40 text-xs">{item.size} · Qty {item.qty}</p>
                    </div>
                    <span className="text-xs font-medium">{inr(item.price * item.qty)}</span>
                  </div>
                ))}
              </div>
              <div className="divider-line my-3" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-white/60">Subtotal</span><span>{inr(cartTotal)}</span></div>
                <div className="flex justify-between"><span className="text-white/60">Shipping</span><span>{shipping === 0 ? 'FREE' : inr(shipping)}</span></div>
                <div className="divider-line my-2" />
                <div className="flex justify-between text-base font-semibold"><span>Total</span><span>{inr(total)}</span></div>
              </div>
              <button type="submit" disabled={placing} className="btn-primary w-full mt-5 disabled:opacity-50">
                {placing ? 'Placing Order…' : (
                  <>
                    <Truck size={17} /> Place Order
                  </>
                )}
              </button>
              <p className="mt-3 text-xs text-white/40 text-center flex items-center justify-center gap-1.5">
                <ShieldCheck size={13} /> Secure & encrypted checkout
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
