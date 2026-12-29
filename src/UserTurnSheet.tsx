import { BookOpen, Brain, CheckCircle2, MoonStar } from 'lucide-react';
import type { PageContent } from '@/types';

type Props = {
  pageContent: PageContent;
  surahName: string;
  pageInSurah: number;
  hafizMode: boolean;
  onFinish: () => void;
};

const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
function toArabicDigits(n: number): string {
  return String(n)
    .split('')
    .map((d) => ARABIC_DIGITS[Number(d)])
    .join('');
}

function VerseNumber({ n }: { n: number }) {
  return (
    <span className="relative mx-1 inline-flex h-8 w-8 items-center justify-center align-middle">
      <span className="absolute inset-0 rotate-45 rounded-[6px] border-2 border-gold-400/70 bg-cream-100/10" />
      <span className="relative text-xs font-bold text-gold-300">{toArabicDigits(n)}</span>
    </span>
  );
}

export function UserTurnSheet({
  pageContent,
  surahName,
  pageInSurah,
  hafizMode,
  onFinish,
}: Props) {
  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-night-950/70 backdrop-blur-sm animate-fade-in">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="دورك في التلاوة"
        className="mushaf-scroll max-h-[82vh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-gold-400/40 bg-gradient-to-b from-night-800 to-night-900 px-5 pb-6 pt-4 shadow-[0_-10px_50px_rgba(245,158,11,0.25)] animate-sheet-up safe-b"
      >
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-cream-200/25" />

        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {hafizMode ? (
              <Brain className="h-5 w-5 text-ember-400" />
            ) : (
              <BookOpen className="h-5 w-5 text-gold-300" />
            )}
            <h2 className="text-lg font-bold text-cream-100">
              {hafizMode ? 'دورك — رتّل من حفظك' : 'دورك — اقرأ من المصحف'}
            </h2>
          </div>
          <span className="rounded-full bg-ember-500/20 px-3 py-1 text-xs font-semibold text-ember-300">
            {surahName} · صفحة {toArabicDigits(pageInSurah)}
          </span>
        </div>

        {hafizMode ? (
          <div className="mb-4 rounded-2xl border border-gold-400/30 bg-night-950/50 p-4 text-center animate-fade-in">
            <MoonStar className="mx-auto mb-2 h-6 w-6 text-gold-300" />
            <p className="text-xs text-cream-200/70">الآية البادئة</p>
            <p dir="rtl" className="mt-2 font-quran text-lg leading-[1.9] text-cream-100">
              {pageContent.firstWords} …
            </p>
            <p className="mt-3 text-[11px] leading-relaxed text-cream-200/60">
              أغمض عينيك ورتّل ما حفظت — لا تقلق، المصحف مخفيّ عنك.
            </p>
          </div>
        ) : (
          <div className="mb-4 rounded-2xl border border-gold-400/30 bg-cream-100 p-4 shadow-inner animate-fade-in">
            <p dir="rtl" className="text-center font-quran text-[1.45rem] leading-[2.15] text-night-900">
              {pageContent.ayahs.map((a) => (
                <span key={a.number}>
                  {a.text}
                  <VerseNumber n={a.numberInSurah} />
                </span>
              ))}
            </p>
          </div>
        )}

        <button
          onClick={onFinish}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-ember-400 to-ember-600 px-6 py-4 text-lg font-extrabold text-night-950 shadow-[0_6px_24px_rgba(245,158,11,0.45)] transition active:scale-[0.97] hover:brightness-110"
        >
          <CheckCircle2 className="h-6 w-6" />
          أتممت القراءة
        </button>
        <p className="mt-3 text-center text-[11px] text-cream-200/60">
          عند الضغط ينتقل الدور إلى الشيخ الأول لقراءة الصفحة التالية.
        </p>
      </div>
    </div>
  );
}
