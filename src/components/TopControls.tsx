import { Sparkles } from 'lucide-react';
import { SURAHS } from '@/data/halaqa';

type Props = {
  surahId: number;
  onSurahChange: (id: number) => void;
  hafizMode: boolean;
  onHafizToggle: (on: boolean) => void;
};

export function TopControls({ surahId, onSurahChange, hafizMode, onHafizToggle }: Props) {
  return (
    <div className="relative z-20 mx-3 mt-3 flex items-center gap-2 rounded-2xl border border-gold-400/25 bg-night-900/70 px-3 py-2.5 backdrop-blur-md">
      <Sparkles className="h-4 w-4 shrink-0 text-gold-300" />
      <select
        value={surahId}
        onChange={(e) => onSurahChange(Number(e.target.value))}
        aria-label="اختيار السورة"
        className="min-w-0 flex-1 appearance-none rounded-xl border border-gold-400/30 bg-night-800 px-3 py-2 text-sm font-semibold text-cream-100 outline-none transition focus:border-gold-300"
        dir="rtl"
      >
        {SURAHS.map((s) => (
          <option key={s.id} value={s.id} className="bg-night-800">
            {s.name}
          </option>
        ))}
      </select>

      <button
        role="switch"
        aria-checked={hafizMode}
        onClick={() => onHafizToggle(!hafizMode)}
        className="flex shrink-0 items-center gap-2 rounded-xl border border-gold-400/30 bg-night-800 px-3 py-2 transition hover:border-gold-300/60"
      >
        <span className={`text-xs font-bold transition-colors ${hafizMode ? 'text-ember-300' : 'text-cream-200/60'}`}>
          وضع الحافظ
        </span>
        <span
          className={`relative h-5 w-9 rounded-full transition-colors duration-300 ${
            hafizMode ? 'bg-ember-500' : 'bg-cream-200/20'
          }`}
        >
          <span
            className={`absolute top-0.5 h-4 w-4 rounded-full bg-cream-100 shadow transition-all duration-300 ${
              hafizMode ? 'right-0.5' : 'right-[18px]'
            }`}
          />
        </span>
      </button>
    </div>
  );
}
