import { useEffect, useState } from 'react';
import {
  Lock, Package, ShoppingCart, Star, Plus, Pencil, Trash2, X, Check, DollarSign, TrendingUp,
  MessageSquare, ScrollText, Send, Mail, Phone, ExternalLink,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { inr, cx } from '@/lib/format';
import type { Product, Order, Review, Category, OrderStatus } from '@/lib/types';

const ADMIN_PASS = 'venta2024';
const WHATSAPP_PHONE = '918367232769';

type AuditEntry = {
  id: string;
  action: string;
  entity: string | null;
  entity_id: string | null;
  detail: string | null;
  created_at: string;
};

type AdminMessage = {
  id: string;
  recipient: string;
  subject: string | null;
  body: string;
  channel: 'whatsapp' | 'email' | 'sms' | 'internal';
  status: 'draft' | 'sent' | 'failed';
  created_at: string;
};

async function logAction(action: string, entity?: string, entity_id?: string, detail?: string) {
  await supabase.from('admin_audit_log').insert({
    action,
    entity: entity || null,
    entity_id: entity_id || null,
    detail: detail || null,
  });
}

export function Admin() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('venta_admin') === '1');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState(false);
  const [tab, setTab] = useState<'products' | 'orders' | 'reviews' | 'messages' | 'audit'>('products');

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    if (pass === ADMIN_PASS) {
      sessionStorage.setItem('venta_admin', '1');
      setAuthed(true);
    } else {
      setErr(true);
    }
  };

  if (!authed) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex items-center justify-center">
        <form onSubmit={login} className="w-full max-w-sm mx-auto px-5">
          <div className="text-center mb-8">
            <div className="inline-flex p-4 rounded-full border border-white/10 bg-vanta-surface mb-5">
              <Lock size={28} className="text-white/60" />
            </div>
            <h1 className="font-display text-2xl font-bold">Admin Panel</h1>
            <p className="text-sm text-white/50 mt-2">Enter your password to manage VENTA..</p>
          </div>
          <input
            type="password"
            value={pass}
            onChange={(e) => { setPass(e.target.value); setErr(false); }}
            placeholder="Password"
            className={cx(
              'w-full rounded-xl border bg-vanta-bg px-4 py-3.5 text-sm outline-none transition-colors',
              err ? 'border-red-500/50' : 'border-white/10 focus:border-white/40',
            )}
          />
          {err && <p className="text-xs text-red-400 mt-2">Incorrect password.</p>}
          <button type="submit" className="btn-primary w-full mt-4">Enter</button>
          <p className="text-xs text-white/30 text-center mt-4">Demo password: venta2024</p>
        </form>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="mx-auto max-w-8xl px-5 sm:px-8">
        <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
          <h1 className="font-display text-3xl sm:text-4xl font-bold">Admin Dashboard</h1>
          <button
            onClick={() => { sessionStorage.removeItem('venta_admin'); setAuthed(false); }}
            className="text-sm text-white/60 hover:text-white"
          >
            Log out
          </button>
        </div>

        {/* tabs */}
        <div className="flex gap-1 sm:gap-2 mb-8 border-b border-white/10 overflow-x-auto">
          {([
            { key: 'products', label: 'Products', Icon: Package },
            { key: 'orders', label: 'Orders', Icon: ShoppingCart },
            { key: 'reviews', label: 'Reviews', Icon: Star },
            { key: 'messages', label: 'Messages', Icon: MessageSquare },
            { key: 'audit', label: 'Audit Log', Icon: ScrollText },
          ] as const).map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={cx(
                'flex items-center gap-2 px-3 sm:px-4 py-3 text-sm font-medium border-b-2 transition-colors -mb-px whitespace-nowrap',
                tab === t.key ? 'border-white text-white' : 'border-transparent text-white/50 hover:text-white',
              )}
            >
              <t.Icon size={16} /> {t.label}
            </button>
          ))}
        </div>

        {tab === 'products' && <ProductsTab />}
        {tab === 'orders' && <OrdersTab />}
        {tab === 'reviews' && <ReviewsTab />}
        {tab === 'messages' && <MessagesTab />}
        {tab === 'audit' && <AuditTab />}
      </div>
    </div>
  );
}

/* ---------------- Products ---------------- */
function ProductsTab() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cats, setCats] = useState<Category[]>([]);
  const [editing, setEditing] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);

  const load = async () => {
    const [{ data: p }, { data: c }] = await Promise.all([
      supabase.from('products').select('*').order('created_at', { ascending: false }),
      supabase.from('categories').select('*').order('display_order'),
    ]);
    setProducts((p || []) as Product[]);
    setCats((c || []) as Category[]);
  };

  useEffect(() => { load(); }, []);

  const del = async (p: Product) => {
    if (!confirm(`Delete "${p.name}"?`)) return;
    await supabase.from('products').delete().eq('id', p.id);
    await logAction('delete', 'product', p.id, `Deleted product: ${p.name}`);
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <p className="text-sm text-white/50">{products.length} products</p>
        <button
          onClick={() => { setEditing(null); setShowForm(true); }}
          className="btn-primary"
        >
          <Plus size={16} /> Add Product
        </button>
      </div>

      <div className="grid gap-3">
        {products.map((p) => (
          <div key={p.id} className="flex items-center gap-4 rounded-xl border border-vanta-border bg-vanta-surface/60 p-3">
            <div className="h-14 w-14 shrink-0 rounded-lg overflow-hidden bg-vanta-bg">
              {p.image_url && <img src={p.image_url} alt="" className="h-full w-full object-cover" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{p.name}</p>
              <p className="text-xs text-white/40">
                {inr(Number(p.price))} · Stock: {p.stock} · {p.is_best_seller ? 'Best Seller' : 'Standard'} · {p.is_active ? 'Active' : 'Hidden'}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => { setEditing(p); setShowForm(true); }}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Pencil size={15} />
              </button>
              <button
                onClick={() => del(p)}
                className="p-2 rounded-lg hover:bg-red-500/20 text-white/60 hover:text-red-400 transition-colors"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <ProductForm
          product={editing}
          cats={cats}
          onClose={() => setShowForm(false)}
          onSaved={() => { setShowForm(false); load(); }}
        />
      )}
    </div>
  );
}

function ProductForm({
  product, cats, onClose, onSaved,
}: {
  product: Product | null;
  cats: Category[];
  onClose: () => void;
  onSaved: () => void;
}) {
  const [f, setF] = useState({
    name: product?.name || '',
    slug: product?.slug || '',
    description: product?.description || '',
    price: product?.price?.toString() || '',
    compare_at_price: product?.compare_at_price?.toString() || '',
    image_url: product?.image_url || '',
    sizes: (product?.sizes || ['S', 'M', 'L', 'XL']).join(','),
    stock: product?.stock?.toString() || '0',
    category_id: product?.category_id || cats[0]?.id || '',
    is_best_seller: product?.is_best_seller || false,
    is_active: product?.is_active ?? true,
    rating: product?.rating?.toString() || '4.5',
  });
  const [saving, setSaving] = useState(false);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      name: f.name,
      slug: f.slug || f.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      description: f.description || null,
      price: Number(f.price) || 0,
      compare_at_price: f.compare_at_price ? Number(f.compare_at_price) : null,
      image_url: f.image_url || null,
      sizes: f.sizes.split(',').map((s) => s.trim()).filter(Boolean),
      stock: Number(f.stock) || 0,
      category_id: f.category_id || null,
      is_best_seller: f.is_best_seller,
      is_active: f.is_active,
      rating: Number(f.rating) || 0,
    };
    if (product) {
      await supabase.from('products').update(payload).eq('id', product.id);
      await logAction('update', 'product', product.id, `Updated product: ${f.name}`);
    } else {
      const { data } = await supabase.from('products').insert(payload).select().single();
      await logAction('create', 'product', data?.id || null, `Created product: ${f.name}`);
    }
    setSaving(false);
    onSaved();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <form onSubmit={save} className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl border border-vanta-border bg-vanta-surface p-6 animate-scale-in">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-lg font-semibold">{product ? 'Edit Product' : 'Add Product'}</h2>
          <button type="button" onClick={onClose} className="p-2 rounded-lg hover:bg-white/10">
            <X size={18} />
          </button>
        </div>
        <div className="grid gap-4">
          <Field label="Name"><input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className={inputCls} /></Field>
          <Field label="Slug (leave blank to auto-generate)"><input value={f.slug} onChange={(e) => setF({ ...f, slug: e.target.value })} className={inputCls} /></Field>
          <Field label="Description"><textarea value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} rows={2} className={cx(inputCls, 'resize-none')} /></Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Price (₹)"><input required type="number" value={f.price} onChange={(e) => setF({ ...f, price: e.target.value })} className={inputCls} /></Field>
            <Field label="Compare at (₹)"><input type="number" value={f.compare_at_price} onChange={(e) => setF({ ...f, compare_at_price: e.target.value })} className={inputCls} /></Field>
          </div>
          <Field label="Image URL"><input value={f.image_url} onChange={(e) => setF({ ...f, image_url: e.target.value })} className={inputCls} placeholder="https://…" /></Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Sizes (comma separated)"><input value={f.sizes} onChange={(e) => setF({ ...f, sizes: e.target.value })} className={inputCls} /></Field>
            <Field label="Stock"><input type="number" value={f.stock} onChange={(e) => setF({ ...f, stock: e.target.value })} className={inputCls} /></Field>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Category">
              <select value={f.category_id} onChange={(e) => setF({ ...f, category_id: e.target.value })} className={inputCls}>
                {cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </Field>
            <Field label="Rating"><input type="number" step="0.1" value={f.rating} onChange={(e) => setF({ ...f, rating: e.target.value })} className={inputCls} /></Field>
          </div>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={f.is_best_seller} onChange={(e) => setF({ ...f, is_best_seller: e.target.checked })} className="accent-white" />
              Best Seller
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={f.is_active} onChange={(e) => setF({ ...f, is_active: e.target.checked })} className="accent-white" />
              Active
            </label>
          </div>
        </div>
        <button type="submit" disabled={saving} className="btn-primary w-full mt-6 disabled:opacity-50">
          {saving ? 'Saving…' : 'Save Product'}
        </button>
      </form>
    </div>
  );
}

/* ---------------- Orders ---------------- */
function OrdersTab() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);

  const load = async () => {
    const { data } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
    setOrders((data || []) as Order[]);
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (o: Order, status: OrderStatus) => {
    await supabase.from('orders').update({ status }).eq('id', o.id);
    await logAction('status_change', 'order', o.id, `Order ${o.order_number}: ${o.status} → ${status}`);
    load();
  };

  const stats = {
    total: orders.length,
    revenue: orders.filter((o) => o.status !== 'cancelled').reduce((s, o) => s + Number(o.total), 0),
    pending: orders.filter((o) => o.status === 'placed' || o.status === 'confirmed').length,
  };

  return (
    <div>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <StatCard Icon={ShoppingCart} label="Total Orders" value={stats.total.toString()} />
        <StatCard Icon={DollarSign} label="Revenue" value={inr(stats.revenue)} />
        <StatCard Icon={TrendingUp} label="Pending" value={stats.pending.toString()} />
      </div>

      <div className="grid gap-3">
        {orders.length === 0 && <p className="text-white/50 text-sm">No orders yet.</p>}
        {orders.map((o) => (
          <div key={o.id} className="rounded-xl border border-vanta-border bg-vanta-surface/60">
            <button
              onClick={() => setExpanded(expanded === o.id ? null : o.id)}
              className="w-full flex items-center gap-4 p-4 text-left"
            >
              <div className="flex-1 min-w-0">
                <p className="font-mono text-sm font-semibold">{o.order_number}</p>
                <p className="text-xs text-white/40">{o.customer_name} · {new Date(o.created_at).toLocaleDateString()}</p>
              </div>
              <span className="text-sm font-medium hidden sm:block">{inr(Number(o.total))}</span>
              <span className={cx(
                'rounded-full px-2.5 py-0.5 text-[11px] font-medium capitalize whitespace-nowrap',
                o.status === 'delivered' ? 'bg-green-500/20 text-green-400' :
                o.status === 'cancelled' ? 'bg-red-500/20 text-red-400' :
                'bg-white/10 text-white/70',
              )}>
                {o.status.replace(/_/g, ' ')}
              </span>
            </button>
            {expanded === o.id && (
              <div className="border-t border-white/10 p-4 space-y-3 animate-fade-in">
                <div className="text-sm">
                  <p className="text-white/50">{o.address}, {o.city} - {o.pincode}</p>
                  <p className="text-white/50">Phone: {o.phone} · Payment: {o.payment_method === 'cod' ? 'COD' : 'Online'}</p>
                  {o.notes && <p className="text-white/40 mt-1">Notes: {o.notes}</p>}
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-wide mb-2">Update Status</p>
                  <div className="flex flex-wrap gap-2">
                    {(['placed', 'confirmed', 'shipped', 'out_for_delivery', 'delivered', 'cancelled'] as OrderStatus[]).map((s) => (
                      <button
                        key={s}
                        onClick={() => updateStatus(o, s)}
                        className={cx(
                          'rounded-full px-3 py-1.5 text-xs font-medium capitalize transition-colors',
                          o.status === s ? 'bg-white text-black' : 'border border-white/15 text-white/60 hover:border-white/40',
                        )}
                      >
                        {s.replace(/_/g, ' ')}
                      </button>
                    ))}
                  </div>
                </div>
                <a
                  href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
                    `Hi ${o.customer_name}, your VENTA order ${o.order_number} status is now: ${o.status.replace(/_/g, ' ')}. Total: ${inr(Number(o.total))}. Thank you for shopping with VENTA!`,
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-2.5 text-xs font-semibold text-[#25D366] hover:bg-[#25D366]/20 transition-colors"
                >
                  <Send size={14} /> Send status update via WhatsApp
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Reviews ---------------- */
function ReviewsTab() {
  const [reviews, setReviews] = useState<Review[]>([]);

  const load = async () => {
    const { data } = await supabase
      .from('reviews')
      .select('id, product_id, name, rating, title, body, approved, created_at')
      .order('created_at', { ascending: false });
    setReviews((data || []) as Review[]);
  };

  useEffect(() => { load(); }, []);

  const approve = async (r: Review) => {
    await supabase.from('reviews').update({ approved: true }).eq('id', r.id);
    await logAction('approve', 'review', r.id, `Approved review by ${r.name}`);
    load();
  };

  const del = async (r: Review) => {
    if (!confirm('Delete this review?')) return;
    await supabase.from('reviews').delete().eq('id', r.id);
    await logAction('delete', 'review', r.id, `Deleted review by ${r.name}`);
    load();
  };

  return (
    <div className="grid gap-3">
      {reviews.length === 0 && <p className="text-white/50 text-sm">No reviews yet.</p>}
      {reviews.map((r) => (
        <div key={r.id} className="rounded-xl border border-vanta-border bg-vanta-surface/60 p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium">{r.name}</span>
              <span className="text-xs text-white/40">{'★'.repeat(r.rating)}</span>
              {r.approved ? (
                <span className="rounded-full bg-green-500/20 text-green-400 px-2 py-0.5 text-[10px] font-medium">Approved</span>
              ) : (
                <span className="rounded-full bg-yellow-500/20 text-yellow-400 px-2 py-0.5 text-[10px] font-medium">Pending</span>
              )}
            </div>
            <div className="flex gap-2">
              {!r.approved && (
                <button onClick={() => approve(r)} className="p-2 rounded-lg hover:bg-green-500/20 text-green-400">
                  <Check size={15} />
                </button>
              )}
              <button onClick={() => del(r)} className="p-2 rounded-lg hover:bg-red-500/20 text-red-400">
                <Trash2 size={15} />
              </button>
            </div>
          </div>
          {r.title && <p className="text-sm font-semibold">{r.title}</p>}
          <p className="text-sm text-white/60">{r.body}</p>
        </div>
      ))}
    </div>
  );
}

/* ---------------- Messages ---------------- */
function MessagesTab() {
  const [messages, setMessages] = useState<AdminMessage[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [recipient, setRecipient] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [channel, setChannel] = useState<'whatsapp' | 'email' | 'sms' | 'internal'>('whatsapp');
  const [sending, setSending] = useState(false);

  const load = async () => {
    const [{ data: m }, { data: o }] = await Promise.all([
      supabase.from('admin_messages').select('*').order('created_at', { ascending: false }).limit(30),
      supabase.from('orders').select('*').order('created_at', { ascending: false }).limit(50),
    ]);
    setMessages((m || []) as AdminMessage[]);
    setOrders((o || []) as Order[]);
  };

  useEffect(() => { load(); }, []);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipient || !body) return;
    setSending(true);

    if (channel === 'whatsapp') {
      const phone = recipient.replace(/\D/g, '');
      const text = encodeURIComponent(
        subject ? `VENTA: ${subject}\n\n${body}` : `VENTA: ${body}`,
      );
      window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
    }

    await supabase.from('admin_messages').insert({
      recipient,
      subject: subject || null,
      body,
      channel,
      status: 'sent',
    });
    await logAction('send_message', 'message', undefined, `${channel} → ${recipient}: ${body.slice(0, 60)}`);
    setRecipient('');
    setSubject('');
    setBody('');
    setSending(false);
    load();
  };

  const del = async (m: AdminMessage) => {
    await supabase.from('admin_messages').delete().eq('id', m.id);
    load();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* compose */}
      <div>
        <h2 className="font-display text-lg font-semibold mb-4">Send a Message</h2>
        <form onSubmit={send} className="rounded-2xl border border-vanta-border bg-vanta-surface/60 p-6 space-y-4">
          <div>
            <label className="text-xs text-white/50 mb-1.5 block">Channel</label>
            <div className="flex gap-2">
              {([
                { key: 'whatsapp', label: 'WhatsApp', Icon: Send },
                { key: 'email', label: 'Email', Icon: Mail },
                { key: 'sms', label: 'SMS', Icon: MessageSquare },
                { key: 'internal', label: 'Internal', Icon: ScrollText },
              ] as const).map((c) => (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => setChannel(c.key)}
                  className={cx(
                    'flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-all',
                    channel === c.key ? 'border-white bg-white/10 text-white' : 'border-white/15 text-white/50 hover:border-white/30',
                  )}
                >
                  <c.Icon size={13} /> {c.label}
                </button>
              ))}
            </div>
          </div>

          <Field label="Recipient (phone / email)">
            <input
              required
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className={inputCls}
              placeholder={channel === 'whatsapp' ? 'e.g. 918367232769' : 'customer@email.com'}
            />
          </Field>

          {channel === 'whatsapp' && orders.length > 0 && (
            <div>
              <label className="text-xs text-white/50 mb-1.5 block">Quick pick from orders</label>
              <select
                onChange={(e) => {
                  const o = orders.find((x) => x.id === e.target.value);
                  if (o) {
                    setRecipient(`91${o.phone.replace(/\D/g, '').slice(-10)}`);
                    setSubject(`Order ${o.order_number}`);
                  }
                }}
                className={inputCls}
                value=""
              >
                <option value="">Select a customer…</option>
                {orders.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.customer_name} — {o.phone} ({o.order_number})
                  </option>
                ))}
              </select>
            </div>
          )}

          <Field label="Subject (optional)">
            <input value={subject} onChange={(e) => setSubject(e.target.value)} className={inputCls} placeholder="Subject" />
          </Field>

          <Field label="Message">
            <textarea
              required
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={4}
              className={cx(inputCls, 'resize-none')}
              placeholder="Type your message…"
            />
          </Field>

          <button type="submit" disabled={sending} className="btn-primary w-full disabled:opacity-50">
            {sending ? 'Sending…' : (
              <>
                <Send size={16} /> Send via {channel.charAt(0).toUpperCase() + channel.slice(1)}
              </>
            )}
          </button>
          {channel === 'whatsapp' && (
            <p className="text-xs text-white/30 text-center">
              Opens WhatsApp with the message ready to send
            </p>
          )}
        </form>
      </div>

      {/* history */}
      <div>
        <h2 className="font-display text-lg font-semibold mb-4">Message History</h2>
        <div className="grid gap-3 max-h-[600px] overflow-y-auto pr-1">
          {messages.length === 0 && <p className="text-white/50 text-sm">No messages sent yet.</p>}
          {messages.map((m) => (
            <div key={m.id} className="rounded-xl border border-vanta-border bg-vanta-surface/60 p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={cx(
                    'rounded-full px-2 py-0.5 text-[10px] font-medium capitalize',
                    m.channel === 'whatsapp' ? 'bg-[#25D366]/20 text-[#25D366]' :
                    m.channel === 'email' ? 'bg-blue-500/20 text-blue-400' :
                    'bg-white/10 text-white/60',
                  )}>
                    {m.channel}
                  </span>
                  <span className="text-sm font-medium">{m.recipient}</span>
                </div>
                <button onClick={() => del(m)} className="p-1.5 rounded-lg hover:bg-red-500/20 text-white/40 hover:text-red-400">
                  <Trash2 size={13} />
                </button>
              </div>
              {m.subject && <p className="text-xs font-semibold text-white/70 mb-1">{m.subject}</p>}
              <p className="text-sm text-white/50">{m.body}</p>
              <p className="text-[10px] text-white/30 mt-2">{new Date(m.created_at).toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Audit Log ---------------- */
function AuditTab() {
  const [entries, setEntries] = useState<AuditEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('admin_audit_log')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100);
      setEntries((data || []) as AuditEntry[]);
      setLoading(false);
    })();
  }, []);

  const actionColor = (a: string) => {
    if (a.startsWith('create')) return 'text-green-400';
    if (a.startsWith('delete')) return 'text-red-400';
    if (a.startsWith('update') || a.startsWith('status')) return 'text-blue-400';
    if (a.startsWith('approve')) return 'text-yellow-400';
    if (a.startsWith('send')) return 'text-[#25D366]';
    return 'text-white/60';
  };

  return (
    <div>
      <h2 className="font-display text-lg font-semibold mb-4">Activity Log</h2>
      {loading ? (
        <div className="grid gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-12 rounded-xl bg-vanta-surface animate-pulse" />
          ))}
        </div>
      ) : entries.length === 0 ? (
        <p className="text-white/50 text-sm">No activity logged yet.</p>
      ) : (
        <div className="grid gap-2">
          {entries.map((e) => (
            <div key={e.id} className="flex items-center gap-3 rounded-xl border border-vanta-border bg-vanta-surface/60 p-3 text-sm">
              <div className="flex-1 min-w-0">
                <span className={cx('font-medium', actionColor(e.action))}>
                  {e.action.replace(/_/g, ' ')}
                </span>
                {e.detail && <span className="text-white/50 ml-2">— {e.detail}</span>}
              </div>
              <span className="text-xs text-white/30 whitespace-nowrap">
                {new Date(e.created_at).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------- shared bits ---------------- */
const inputCls = 'w-full rounded-xl border border-white/10 bg-vanta-bg px-4 py-2.5 text-sm outline-none focus:border-white/40 transition-colors';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-xs text-white/50 mb-1.5 block">{label}</label>
      {children}
    </div>
  );
}

function StatCard({ Icon, label, value }: { Icon: typeof Package; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-vanta-border bg-vanta-surface/60 p-4">
      <div className="flex items-center gap-2 text-white/40 mb-2">
        <Icon size={16} />
        <span className="text-xs uppercase tracking-wide">{label}</span>
      </div>
      <p className="font-display text-xl font-bold">{value}</p>
    </div>
  );
}
