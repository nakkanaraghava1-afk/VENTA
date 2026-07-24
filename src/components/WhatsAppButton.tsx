import { useState } from 'react';
import { MessageCircle, X, Send, ChevronUp, ChevronDown } from 'lucide-react';
import { cx } from '@/lib/format';

const PHONE = '918367232769';

const presets = [
  'Hi VENTA, I have a question about a product.',
  'I want to track my order. My order number is: ',
  'Do you have Cash on Delivery?',
  'What sizes are available for [product name]?',
];

export function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState('');
  const [showPresets, setShowPresets] = useState(false);

  const send = (text: string) => {
    const encoded = encodeURIComponent(text || 'Hi VENTA, I have a question.');
    window.open(`https://wa.me/${PHONE}?text=${encoded}`, '_blank');
    setMsg('');
    setOpen(false);
  };

  return (
    <>
      {/* floating button */}
      <button
        onClick={() => setOpen((o) => !o)}
        className={cx(
          'fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full px-4 py-3.5 text-sm font-semibold shadow-lg transition-all duration-300 active:scale-95',
          open
            ? 'bg-white text-black'
            : 'bg-[#25D366] text-black shadow-[#25D366]/30 hover:scale-105',
        )}
        aria-label="Chat on WhatsApp"
      >
        {open ? <X size={20} /> : <MessageCircle size={20} />}
        <span className="hidden sm:inline">{open ? 'Close' : 'Chat with us'}</span>
      </button>

      {/* message box */}
      {open && (
        <div className="fixed bottom-20 right-6 z-50 w-[calc(100vw-3rem)] max-w-sm animate-scale-in origin-bottom-right">
          <div className="overflow-hidden rounded-2xl border border-white/15 glass shadow-2xl">
            {/* header */}
            <div className="flex items-center gap-3 bg-[#25D366]/15 px-4 py-3.5 border-b border-white/10">
              <div className="relative">
                <div className="h-9 w-9 rounded-full bg-[#25D366] flex items-center justify-center">
                  <MessageCircle size={18} className="text-black" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-green-400 border-2 border-vanta-bg" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold">VENTA Support</p>
                <p className="text-[11px] text-white/50">Typically replies in minutes</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10"
              >
                <X size={16} />
              </button>
            </div>

            {/* body */}
            <div className="p-4 space-y-3 bg-vanta-bg/80">
              {/* incoming bubble */}
              <div className="flex gap-2">
                <div className="h-7 w-7 rounded-full bg-[#25D366] flex items-center justify-center shrink-0">
                  <MessageCircle size={14} className="text-black" />
                </div>
                <div className="rounded-2xl rounded-tl-sm bg-white/10 px-3.5 py-2.5 text-sm max-w-[80%]">
                  Hi! Welcome to VENTA. How can we help you today?
                </div>
              </div>

              {/* preset quick replies */}
              <div className="space-y-1.5">
                <button
                  onClick={() => setShowPresets((s) => !s)}
                  className="flex items-center gap-1.5 text-xs text-white/50 hover:text-white/80 transition-colors"
                >
                  {showPresets ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                  Quick messages
                </button>
                {showPresets && (
                  <div className="space-y-1.5 animate-fade-in">
                    {presets.map((p, i) => (
                      <button
                        key={i}
                        onClick={() => setMsg(p)}
                        className="block w-full text-left text-xs rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white/70 hover:border-white/30 hover:text-white transition-colors"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* input */}
              <form
                onSubmit={(e) => { e.preventDefault(); send(msg); }}
                className="flex items-end gap-2"
              >
                <textarea
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  placeholder="Type a message…"
                  rows={2}
                  className="flex-1 resize-none rounded-xl border border-white/10 bg-vanta-surface px-3.5 py-2.5 text-sm outline-none focus:border-white/40 placeholder:text-white/40"
                />
                <button
                  type="submit"
                  className="shrink-0 p-3 rounded-xl bg-[#25D366] text-black hover:bg-[#1ebe5d] transition-colors"
                  aria-label="Send"
                >
                  <Send size={17} />
                </button>
              </form>
              <p className="text-[10px] text-white/30 text-center">
                Opens WhatsApp with your message ready to send
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
