export const inr = (n: number) =>
  '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 0 });

export const cx = (...c: (string | false | null | undefined)[]) =>
  c.filter(Boolean).join(' ');
