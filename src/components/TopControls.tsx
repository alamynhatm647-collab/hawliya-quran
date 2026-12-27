import { useState, useRef, useEffect } from 'react';
import { Sparkles, ChevronDown, Check } from 'lucide-react';

const LIST = "الفاتحة,البقرة,آل عمران,النساء,المائدة,الأنعام,الأعراف,الأنفال,التوبة,يونس,هود,يوسف,الرعد,إبراهيم,الحجر,النحل,الإسراء,الكهف,مريم,طه,الأنبياء,الحج,المؤمنون,النور,الفرقان,الشعراء,النمل,القصص,العنكبوت,الروم,لقمان,السجدة,الأحزاب,سبأ,فاطر,يس,الصافات,ص,الزمر,غافر,فصلت,الشورى,الزخرف,الدخان,الجاثية,الأحقاف,محمد,الفتح,الحجرات,ق,الذاريات,الطور,النجم,القمر,الرحمن,الواقعة,الحديد,المجادلة,الحشر,الممتحنة,الصف,الجمعة,المنافقون,التغابن,الطلاق,التحريم,الملك,القلم,الحاقة,المعارج,نوح,الجن,المزمل,المدثر,القيامة,الإنسان,المرسلات,النبأ,النازعات,عبس,التكوير,الانفطار,المطففين,الانشقاق,البروج,الطارق,الأعلى,الغاشية,الفجر,البلد,الشمس,الليل,الضحى,الشرح,التين,العلق,القدر,البينة,الزلزلة,العاديات,القارعة,التكاثر,العصر,الهمزة,الفيل,قريش,الماعون,الكوثر,الكافرون,النصر,المسد,الإخلاص,الفلق,الناس".split(",").map((n, i) => ({ id: i + 1, name: (i + 1) + ". " + n }));


type Props = {
  surahId: number;
  onSurahChange: (id: number) => void;
  hafizMode: boolean;
  onHafizToggle: (on: boolean) => void;
};

export function TopControls({ surahId, onSurahChange, hafizMode, onHafizToggle }: Props) {
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const currentSurah = LIST.find((s) => s.id === surahId) || LIST[0];

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  return (
    <div ref={boxRef} className="relative z-30 mx-3 mt-3 flex items-center gap-2 rounded-2xl border border-amber-500/30 bg-stone-950/90 px-3 py-2 shadow-lg backdrop-blur-md">
      <Sparkles className="h-4 w-4 shrink-0 text-amber-400" />
      <div className="relative min-w-0 flex-1" dir="rtl">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between rounded-xl border border-amber-500/40 bg-emerald-950/80 px-3 py-2 text-right font-quran text-base font-bold text-amber-200 shadow-inner"
        >
          <span className="truncate">{currentSurah.name}</span>
          <ChevronDown className={"h-4 w-4 shrink-0 text-amber-400 transition-transform " + (open ? "rotate-180" : "")} />
        </button>

        {open && (
          <div className="absolute right-0 left-0 mt-2 max-h-64 overflow-y-auto rounded-2xl border border-amber-500/50 bg-stone-950/95 p-1.5 shadow-2xl">
            {LIST.map((s) => {
              const active = s.id === surahId;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    onSurahChange(s.id);
                    setOpen(false);
                  }}
                  className={"flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-right font-quran text-base " + (active ? "border border-amber-500/40 bg-emerald-900/90 font-bold text-amber-300" : "text-amber-100/90")}
                >
                  <span>{s.name}</span>
                  {active && <Check className="h-4 w-4 text-amber-400" />}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={hafizMode}
        onClick={() => onHafizToggle(!hafizMode)}
        className="flex shrink-0 items-center gap-2 rounded-xl border border-amber-500/40 bg-stone-900/90 px-3 py-2"
      >
        <span className={"text-xs font-bold " + (hafizMode ? "text-amber-300" : "text-amber-100/80")}>
          وضع الحفظ
        </span>
        <span className={"relative h-5 w-9 rounded-full transition-colors duration-300 " + (hafizMode ? "bg-amber-500" : "bg-stone-700")}>
          <span className={"absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all duration-300 " + (hafizMode ? "right-0.5" : "right-4")} />
        </span>
      </button>
    </div>
  );
}
