import { WaveBars } from "@/components/WaveBars";
import type { Participant } from "@/types";

type Props = {
  participant: Participant;
  index: number;
  total: number;
  active: boolean;
  isNextUser: boolean;
  onSelect?: () => void;
};

const SEAT_RADIUS = 152;

function SheikhIllustration({ isUser, active }: { isUser: boolean; active: boolean }) {
  return (
    <svg viewBox="0 0 80 80" className="h-full w-full p-1.5">
      <circle cx="40" cy="34" r="24" fill={isUser ? "rgba(251, 191, 36, 0.22)" : "rgba(245, 158, 11, 0.14)"} />
      <path d="M16 74 C16 56, 26 48, 40 48 C54 48, 64 56, 64 74 Z" fill={isUser ? "#1e3a5f" : "#291d16"} stroke={active ? "#fbbf24" : "#d97706"} strokeWidth="1.5" />
      <path d="M34 48 L40 58 L46 48" fill="none" stroke="#fbbf24" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="40" cy="31" r="11" fill="#e5b887" />
      {!isUser && <path d="M29 31 C29 41, 34 45, 40 45 C46 45, 51 41, 51 31 C49 36, 45 38, 40 38 C35 38, 31 36, 29 31 Z" fill="#4b3621" />}
      <path d="M27 26 C27 16, 53 16, 53 26 C53 29, 27 29, 27 26 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="1.2" />
      <path d="M29 22 Q40 17 51 22" fill="none" stroke="#f59e0b" strokeWidth="1.2" />
      <path d="M26 57 L40 61 L54 57 L54 68 L40 72 L26 68 Z" fill="#fffbeb" stroke="#b45309" strokeWidth="1.5" strokeLinejoin="round" />
      <line x1="40" y1="61" x2="40" y2="72" stroke="#b45309" strokeWidth="1.4" />
    </svg>
  );
}

export function AvatarSeat({ participant, index, total, active, isNextUser, onSelect }: Props) {
  const angleDeg = (360 / total) * index;
  const rad = (angleDeg * Math.PI) / 180;
  const x = Math.sin(rad) * SEAT_RADIUS;
  const y = -Math.cos(rad) * SEAT_RADIUS;

  return (
    <button
      type="button"
      onClick={onSelect}
      title={"اضغط للبدء من: " + participant.short}
      style={{ left: "calc(50% + " + x + "px)", top: "calc(50% + " + y + "px)", transform: "translate(-50%, -50%)" }}
      className="absolute flex flex-col items-center transition-all duration-300 hover:scale-105 focus:outline-none cursor-pointer"
    >
      <div className={"relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border-2 transition-all duration-500 " + (active ? "scale-110 border-amber-300 bg-amber-950/90 shadow-[0_0_25px_rgba(251,191,36,0.85)]" : isNextUser ? "border-amber-400/80 bg-stone-900/90 shadow-[0_0_15px_rgba(245,158,11,0.35)]" : "border-amber-600/50 bg-stone-900/85 shadow-lg")}>
        <SheikhIllustration isUser={participant.isUser} active={active} />
        {active && !participant.isUser && <div className="absolute -bottom-1.5 rounded-full bg-amber-500 px-1.5 py-0.5 shadow"><WaveBars /></div>}
      </div>
      <span className={"mt-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide shadow-md transition-all " + (active ? "bg-amber-400 text-stone-950 scale-105" : participant.isUser ? "border border-amber-400/50 bg-stone-900/95 text-amber-300" : "bg-stone-950/85 text-amber-100/90 border border-amber-500/20")}>
        {participant.short}
      </span>
    </button>
  );
}