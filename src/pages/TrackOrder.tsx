import { useEffect, useState } from 'react';
import { Search, Package, Truck, CheckCircle2, Clock, XCircle, MapPin, MessageCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useRouter } from '@/lib/router';
import { inr, cx } from '@/lib/format';
import type { Order, OrderItem, OrderStatus } from '@/lib/types';

const STEPS: { key: OrderStatus; label: string; Icon: typeof Package }[] = [
  { key: 'placed', label: 'Order Placed', Icon: Clock },
  { key: 'confirmed', label: 'Confirmed', Icon: CheckCircle2 },
  { key: 'shipped', label: 'Shipped', Icon: Package },
  { key: 'out_for_delivery', label: 'Out for Delivery', Icon: Truck },
  { key: 'delivered', label: 'Delivered', Icon: CheckCircle2 },
];

export function TrackOrder() {
  const { route } = useRouter();
  const [orderNo, setOrderNo] = useState(route.params.order || '');
  const [order, setOrder] = useState<Order | null>(null);
  const [items, setItems] = useState<OrderItem[]>([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const search = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!orderNo.trim()) return;
    setLoading(true);
    setSearched(true);
    const { data: o } = await supabase
      .from('orders')
      .select('*')
      .eq('order_number', orderNo.trim().toUpperCase())
      .maybeSingle();
    if (o) {
      setOrder(o as Order);
      const { data: its } = await supabase
        .from('order_items')
        .select('*')
        .eq('order_id', (o as Order).id);
      setItems((its || []) as OrderItem[]);
    } else {
      setOrder(null);
      setItems([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (route.params.order) {
      setOrderNo(route.params.order);
      search();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route.params.order]);

  const currentStep = order
    ? order.status === 'cancelled'
      ? -1
      : STEPS.findIndex((s) => s.key === order.status)
    : -1;

  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-2">Track Your Order</h1>
        <p className="text-white/50 text-sm mb-8">Enter your order number to see the latest status.</p>

        <form onSubmit={search} className="flex gap-3 mb-8">
          <div className="flex-1 flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-3">
            <Search size={16} className="text-muted" />
            <input
              value={orderNo}
              onChange={(e) => setOrderNo(e.target.value)}
              placeholder="e.g. VNT-AB12CD34"
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-white/40 uppercase"
            />
          </div>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Searching…' : 'Track'}
          </button>
        </form>

        {searched && !order && !loading && (
          <div className="text-center py-16 rounded-2xl border border-vanta-border bg-vanta-surface/40">
            <XCircle size={32} className="text-white/30 mx-auto mb-4" />
            <p className="text-white/50">No order found with that number.</p>
            <p className="text-white/30 text-sm mt-1">Double-check your order number and try again.</p>
          </div>
        )}

        {order && (
          <div className="animate-fade-up">
            {/* status tracker */}
            {order.status === 'cancelled' ? (
              <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-center mb-6">
                <XCircle size={28} className="text-red-400 mx-auto mb-3" />
                <h2 className="font-display text-lg font-semibold text-red-400">Order Cancelled</h2>
                <p className="text-sm text-white/50 mt-1">This order has been cancelled. Contact us for help.</p>
              </div>
            ) : (
              <div className="rounded-2xl border border-vanta-border bg-vanta-surface/60 p-6 mb-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-xs text-white/40 uppercase tracking-wide">Order</p>
                    <p className="font-mono font-semibold">{order.order_number}</p>
                  </div>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium capitalize">
                    {order.status.replace(/_/g, ' ')}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  {STEPS.map((s, i) => {
                    const done = i <= currentStep;
                    return (
                      <div key={s.key} className="flex flex-col items-center flex-1 relative">
                        {i > 0 && (
                          <div
                            className={cx(
                              'absolute right-1/2 top-5 h-0.5 w-full',
                              i <= currentStep ? 'bg-white' : 'bg-white/15',
                            )}
                          />
                        )}
                        <div
                          className={cx(
                            'relative z-10 h-10 w-10 rounded-full flex items-center justify-center border-2 transition-all',
                            done ? 'bg-white border-white text-black' : 'border-white/20 text-white/40',
                          )}
                        >
                          <s.Icon size={18} />
                        </div>
                        <span className={cx('mt-2 text-[10px] text-center font-medium', done ? 'text-white' : 'text-white/40')}>
                          {s.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* items */}
            <div className="rounded-2xl border border-vanta-border bg-vanta-surface/60 p-6">
              <h3 className="font-display font-semibold mb-4">Items</h3>
              <div className="space-y-3">
                {items.map((it) => (
                  <div key={it.id} className="flex gap-3 items-center text-sm">
                    <div className="h-12 w-12 rounded-lg overflow-hidden bg-vanta-bg shrink-0">
                      {it.image_url && <img src={it.image_url} alt="" className="h-full w-full object-cover" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="truncate font-medium">{it.product_name}</p>
                      <p className="text-white/40 text-xs">{it.size} · Qty {it.qty}</p>
                    </div>
                    <span className="text-sm font-medium">{inr(Number(it.price) * it.qty)}</span>
                  </div>
                ))}
              </div>
              <div className="divider-line my-4" />
              <div className="flex justify-between text-sm">
                <span className="text-white/60">Total</span>
                <span className="font-semibold">{inr(Number(order.total))}</span>
              </div>
              <div className="flex justify-between text-sm mt-2">
                <span className="text-white/60">Payment</span>
                <span>{order.payment_method === 'cod' ? 'Cash on Delivery' : 'Online Payment'}</span>
              </div>
            </div>

            {/* shipping */}
            <div className="rounded-2xl border border-vanta-border bg-vanta-surface/60 p-6 mt-4">
              <h3 className="font-display font-semibold mb-3 flex items-center gap-2">
                <MapPin size={16} /> Shipping To
              </h3>
              <p className="text-sm text-white/70">{order.customer_name}</p>
              <p className="text-sm text-white/50">{order.address}, {order.city} - {order.pincode}</p>
              <p className="text-sm text-white/50 mt-1">Phone: {order.phone}</p>
            </div>

            {/* WhatsApp share */}
            <a
              href={`https://wa.me/918367232769?text=${encodeURIComponent(
                `Hi VENTA, I want to track my order.\nOrder: ${order.order_number}\nStatus: ${order.status.replace(/_/g, ' ')}\nTotal: ${inr(Number(order.total))}`,
              )}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex items-center justify-center gap-2 rounded-2xl border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-3.5 text-sm font-semibold text-[#25D366] hover:bg-[#25D366]/20 transition-colors"
            >
              <MessageCircle size={17} /> Ask about this order on WhatsApp
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
