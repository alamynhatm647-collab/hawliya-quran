export function Rug() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <svg viewBox="0 0 360 360" className="h-[320px] w-[320px] sm:h-[360px] sm:w-[360px] drop-shadow-[0_12px_35px_rgba(6,78,59,0.75)]">
        <defs>
          <radialGradient id="emeraldRug" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#065f46" />
            <stop offset="65%" stopColor="#064e3b" />
            <stop offset="100%" stopColor="#022c22" />
          </radialGradient>
        </defs>
        <circle cx="180" cy="180" r="172" fill="url(#emeraldRug)" stroke="#d97706" strokeWidth="3.5" />
        <circle cx="180" cy="180" r="160" fill="none" stroke="#fbbf24" strokeWidth="1.2" strokeDasharray="6 4" opacity="0.7" />
        <circle cx="180" cy="180" r="128" fill="none" stroke="#10b981" strokeWidth="1" opacity="0.35" />
        <circle cx="180" cy="180" r="68" fill="#022c22" stroke="#f59e0b" strokeWidth="1.8" opacity="0.85" />
      </svg>
    </div>
  );
}