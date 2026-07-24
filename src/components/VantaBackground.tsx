export function VantaBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-vanta-bg">
      {/* deep radial glow */}
      <div
        className="absolute -top-1/3 left-1/2 h-[80vh] w-[80vh] -translate-x-1/2 rounded-full opacity-40 animate-glow-pulse"
        style={{
          background:
            'radial-gradient(circle, rgba(120,120,140,0.18) 0%, transparent 70%)',
        }}
      />
      {/* moving grid */}
      <div
        className="absolute inset-0 opacity-[0.04] animate-grid-move"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      {/* noise / grain */}
      <div
        className="absolute inset-0 opacity-[0.025] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
      {/* bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-vanta-bg to-transparent" />
    </div>
  );
}
