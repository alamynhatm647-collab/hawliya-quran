import { useMemo } from 'react';

export function NightSky() {
  const stars = useMemo(
    () =>
      Array.from({ length: 46 }, (_, i) => ({
        id: i,
        top: `${Math.random() * 58}%`,
        left: `${Math.random() * 100}%`,
        size: Math.random() > 0.75 ? 2.5 : 1.5,
        delay: `${Math.random() * 4}s`,
        duration: `${2.5 + Math.random() * 3}s`,
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-gradient-to-b from-night-950 via-night-900 to-night-800" />
      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-cream-100 animate-twinkle"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        />
      ))}
      {/* crescent moon */}
      <div className="absolute left-6 top-5 h-10 w-10 opacity-80">
        <div className="absolute inset-0 rounded-full bg-cream-200 shadow-[0_0_24px_6px_rgba(246,236,212,0.25)]" />
        <div className="absolute -right-2 -top-1 h-9 w-9 rounded-full bg-night-950/95" />
      </div>
      {/* horizon warm haze from the fire */}
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ember-600/15 via-ember-600/5 to-transparent" />
    </div>
  );
}
