import { cx } from '@/lib/format';

export function Logo({
  className,
  glow = false,
  size = 'md',
}: {
  className?: string;
  glow?: boolean;
  size?: 'sm' | 'md' | 'lg';
}) {
  const imgSize = size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-14 w-14' : 'h-8 w-8';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg';

  return (
    <span className={cx('inline-flex items-center gap-2.5 select-none', className)}>
      <img
        src="/WhatsApp_Image_2026-07-23_at_7.03.58_PM.jpeg"
        alt="VENTA logo"
        className={cx(
          imgSize,
          'rounded-lg object-cover',
          glow && 'drop-shadow-[0_0_16px_rgba(255,255,255,0.55)]',
        )}
      />
      <span
        className={cx(
          'font-display uppercase tracking-[0.28em]',
          textSize,
          glow && 'glow-text',
        )}
        style={{ fontWeight: 800 }}
      >
        VENTA
      </span>
    </span>
  );
}
