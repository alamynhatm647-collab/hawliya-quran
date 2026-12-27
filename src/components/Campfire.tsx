const SPARKS = [
  { left: '46%', delay: '0s', duration: '2.1s' },
  { left: '50%', delay: '0.7s', duration: '2.5s' },
  { left: '54%', delay: '1.3s', duration: '2.2s' },
  { left: '48%', delay: '1.8s', duration: '2.7s' },
];

export function Campfire() {
  return (
<div className="pointer-events-none relative flex h-24 w-24 items-center justify-center">
  <div className="absolute -inset-10 rounded-full bg-amber-500/30 blur-2xl animate-pulse" />      {/* pulsing ambient light */}
      <div className="absolute -inset-10 rounded-full bg-ember-500/30 blur-2xl animate-glow-pulse" />
      {/* stone ring */}
      <div className="absolute bottom-0 flex w-20 justify-between">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className="h-3 w-3.5 rounded-full bg-stone-500 shadow-[inset_0_1px_2px_rgba(255,255,255,0.4)]"
            style={{ transform: `rotate(${i * 60}deg) translateY(-4px)` }}
          />
        ))}
      </div>
      {/* logs */}
      <div className="absolute bottom-1 h-1.5 w-14 rotate-[24deg] rounded-full bg-rug-800" />
      <div className="absolute bottom-1 h-1.5 w-14 -rotate-[24deg] rounded-full bg-rug-700" />
      {/* flames */}
      <div className="absolute bottom-2 flex flex-col items-center">
        <div className="h-10 w-6 rounded-[50%_50%_50%_50%/62%_62%_38%_38%] bg-gradient-to-t from-ember-600 via-ember-400 to-cream-200 animate-flame-flicker shadow-[0_0_22px_8px_rgba(245,158,11,0.55)]" />
        <div className="-mt-7 h-6 w-3.5 rounded-[50%_50%_50%_50%/62%_62%_38%_38%] bg-gradient-to-t from-ember-500 to-cream-100 animate-flame-flicker" style={{ animationDelay: '0.35s' }} />
      </div>
      {/* sparks */}
      {SPARKS.map((s, i) => (
        <span
          key={i}
          className="absolute bottom-8 h-1 w-1 rounded-full bg-ember-300 animate-spark-rise"
          style={{ left: s.left, animationDelay: s.delay, animationDuration: s.duration }}
        />
      ))}
    </div>
  );
}
