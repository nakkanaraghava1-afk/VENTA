import { useState } from 'react';
import { Phone, MessageCircle, Send, CheckCircle2, Mail } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Reveal } from '@/components/Reveal';

const PHONE = '918367232769';

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.message) return;
    setLoading(true);
    await supabase.from('contact_messages').insert({
      name: form.name,
      email: form.email || null,
      phone: form.phone || null,
      message: form.message,
    });
    setLoading(false);
    setSent(true);
    setForm({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setSent(false), 5000);
  };

  const sendWhatsApp = () => {
    const parts = [
      `Hi VENTA, I have a question.`,
      form.name && `Name: ${form.name}`,
      form.phone && `Phone: ${form.phone}`,
      form.email && `Email: ${form.email}`,
      form.message && `Message: ${form.message}`,
    ].filter(Boolean);
    const text = encodeURIComponent(parts.join('\n'));
    window.open(`https://wa.me/${PHONE}?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 scroll-mt-20 border-t border-white/5">
      <div className="mx-auto max-w-8xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-white/40 mb-3">
              Get In Touch
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold mb-6">
              Let's Talk
            </h2>
            <p className="text-white/60 leading-relaxed max-w-md mb-8">
              Questions about sizing, orders, or anything else? We're here to
              help. Reach out and we'll get back to you fast.
            </p>

            <div className="space-y-4">
              <a
                href="tel:8367232769"
                className="flex items-center gap-4 rounded-2xl border border-vanta-border bg-vanta-surface/60 p-4 hover:border-white/30 transition-colors group"
              >
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:bg-white group-hover:text-black transition-all">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="text-xs text-white/40 uppercase tracking-wide">Call Us</div>
                  <div className="text-base font-medium">8367232769</div>
                </div>
              </a>

              <a
                href={`https://wa.me/${PHONE}?text=${encodeURIComponent('Hi VENTA, I have a question about your products.')}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-vanta-border bg-vanta-surface/60 p-4 hover:border-white/30 transition-colors group"
              >
                <div className="p-3 rounded-xl bg-[#25D366]/15 border border-[#25D366]/30 text-[#25D366] group-hover:bg-[#25D366] group-hover:text-black transition-all">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <div className="text-xs text-white/40 uppercase tracking-wide">WhatsApp</div>
                  <div className="text-base font-medium">Chat with us</div>
                </div>
              </a>

              <a
                href="mailto:hello@venta.store"
                className="flex items-center gap-4 rounded-2xl border border-vanta-border bg-vanta-surface/60 p-4 hover:border-white/30 transition-colors group"
              >
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:bg-white group-hover:text-black transition-all">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-xs text-white/40 uppercase tracking-wide">Email</div>
                  <div className="text-base font-medium">hello@venta.store</div>
                </div>
              </a>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <form
              onSubmit={submit}
              className="rounded-2xl border border-vanta-border bg-vanta-surface/60 p-6 sm:p-8"
            >
              <div className="grid gap-4">
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Name *</label>
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-vanta-bg px-4 py-3 text-sm outline-none focus:border-white/40 transition-colors"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-white/50 mb-1.5 block">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-vanta-bg px-4 py-3 text-sm outline-none focus:border-white/40 transition-colors"
                      placeholder="you@email.com"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-white/50 mb-1.5 block">Phone</label>
                    <input
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-vanta-bg px-4 py-3 text-sm outline-none focus:border-white/40 transition-colors"
                      placeholder="Your phone"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Message *</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={4}
                    className="w-full rounded-xl border border-white/10 bg-vanta-bg px-4 py-3 text-sm outline-none focus:border-white/40 transition-colors resize-none"
                    placeholder="How can we help?"
                    required
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-3 mt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary flex-1 disabled:opacity-50"
                  >
                    {sent ? (
                      <><CheckCircle2 size={17} /> Message Sent</>
                    ) : (
                      <><Send size={16} /> {loading ? 'Sending…' : 'Send Message'}</>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={sendWhatsApp}
                    className="btn-ghost flex-1 !border-[#25D366]/40 !text-[#25D366] hover:!bg-[#25D366]/10 hover:!border-[#25D366]"
                  >
                    <MessageCircle size={16} /> Send via WhatsApp
                  </button>
                </div>
                {sent && (
                  <p className="text-xs text-center text-white/50 animate-fade-in">
                    Thanks! We'll get back to you shortly.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
