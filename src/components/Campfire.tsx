const LIGHT_MOTES = [
  { left: '44%', delay: '0s', duration: '2.6s' },
  { left: '50%', delay: '0.8s', duration: '3.1s' },
  { left: '56%', delay: '1.5s', duration: '2.8s' },
];

export function Campfire() {
  return (
    <div className="pointer-events-none relative flex h-24 w-24 items-center justify-center">
      {/* Soft golden halo */}
      <div className="absolute -inset-8 rounded-full bg-amber-400/25 blur-2xl animate-pulse" />
      <div className="absolute -inset-3 rounded-full bg-emerald-400/15 blur-xl" />

      {/* Hanging ring */}
      <div className="absolute top-1 h-3 w-3 rounded-full border-2 border-amber-400/80" />

      {/* Lamp top cap */}
      <div className="absolute top-3.5 h-2.5 w-8 rounded-t-full bg-gradient-to-b from-amber-300 to-amber-600 shadow-md" />

      {/* Lamp glowing glass body */}
      <div className="relative mt-2 flex h-12 w-10 items-center justify-center rounded-2xl border-2 border-amber-400/90 bg-gradient-to-b from-amber-200/40 via-amber-400/35 to-amber-600/40 shadow-[0_0_25px_rgba(251,191,36,0.65)] backdrop-blur-sm">
        {/* Inner glowing wick */}
        <div className="h-5 w-3 rounded-full bg-gradient-to-t from-amber-400 via-amber-100 to-white shadow-[0_0_16px_#fde68a] animate-pulse" />
      </div>

      {/* Lamp base */}
      <div className="absolute bottom-2.5 h-2.5 w-9 rounded-b-full bg-gradient-to-t from-amber-700 to-amber-400 shadow-md" />

      {/* Gentle rising light motes */}
      {LIGHT_MOTES.map((m, i) => (
        <span
          key={i}
          className="absolute bottom-10 h-1 w-1 rounded-full bg-amber-200/90 shadow-[0_0_6px_#fde68a] animate-bounce"
          style={{ left: m.left, animationDelay: m.delay, animationDuration: m.duration }}
        />
      ))}
    </div>
  );
}