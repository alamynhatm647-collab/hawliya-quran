import { useEffect, useMemo, useState } from 'react';
import {
  Lamp,
  BookOpen,
  Clock,
  Heart,
  User,
  Trophy,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Square,
  RotateCcw,
  Sun,
  Moon,
  CheckCircle2,
  Volume2,
  WifiOff,
} from 'lucide-react';
import { Campfire } from './components/Campfire';
import { CIRCLE, SURAHS } from './data/halaga';
import { useRecitationLoop } from './hooks/useRecitationLoop';

type Tab = 'halaqa' | 'challenge' | 'adhkar' | 'prayer' | 'tasbih' | 'about';

const ADHKAR_LIST = [
  { title: 'آية الكرسي', text: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ...', count: 1 },
  { title: 'سيد الاستغفار', text: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ...', count: 1 },
  { title: 'التسبيح والتهليل', text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ', count: 100 },
  { title: 'الصلاة على النبي ﷺ', text: 'اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ', count: 10 },
];

const TASBIH_PHRASES = [
  'سُبْحَانَ اللَّهِ',
  'الْحَمْدُ لِلَّهِ',
  'لَا إِلَٰهَ إِلَّا اللَّهُ',
  'اللَّهُ أَكْبَرُ',
  'أَسْتَغْفِرُ اللَّهَ',
];

function fmtTime(sec: number) {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return m + ':' + String(s).padStart(2, '0');
}

export function App() {
  const [tab, setTab] = useState<Tab>('halaqa');
  const [dark, setDark] = useState<boolean>(true);
  const [selectedSheikh, setSelectedSheikh] = useState<number>(0);

  // Tasbih state
  const [tasbihIdx, setTasbihIdx] = useState<number>(0);
  const [tasbihCount, setTasbihCount] = useState<number>(0);

  // Challenge state (3 options)
  const [qIdx, setQIdx] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [picked, setPicked] = useState<string | null>(null);

  const loop = useRecitationLoop();

  useEffect(() => {
    setPicked(null);
    setQIdx(0);
  }, [loop.surahId]);

  const challengeItems = useMemo(() => {
    const ayahs = loop.pageContent?.ayahs || [];
    const valid = ayahs.filter((a) => (a.text || '').trim().split(/\s+/).length >= 4);
    const poolWords = Array.from(
      new Set(
        valid.flatMap((a) =>
          a.text
            .trim()
            .split(/\s+/)
            .filter((w) => w.length >= 3)
        )
      )
    );
    return valid.slice(0, 12).map((a, idx) => {
      const words = a.text.trim().split(/\s+/);
      const targetPos = Math.min(words.length - 2, Math.max(1, (idx % (words.length - 1)) + 1));
      const answer = words[targetPos];
      const masked = words.map((w, i) => (i === targetPos ? '〔 ........ 〕' : w)).join(' ');
      const distractors = poolWords.filter((w) => w !== answer).slice(idx * 2, idx * 2 + 2);
      while (distractors.length < 2) {
        distractors.push(distractors.length === 0 ? 'العَلِيمُ' : 'الحَكِيمُ');
      }
      const options = [answer, distractors[0], distractors[1]].sort(
        (x, y) => ((x.charCodeAt(0) + idx) % 5) - ((y.charCodeAt(0) + idx) % 5)
      );
      return { numberInSurah: a.numberInSurah, masked, answer, options };
    });
  }, [loop.pageContent]);

  const currentQ = challengeItems[qIdx % Math.max(1, challengeItems.length)];

  const handleTasbihTap = () => {
    setTasbihCount((c) => c + 1);
    try {
      if (navigator.vibrate) navigator.vibrate(25);
    } catch {}
  };

  const bgMain = dark
    ? 'bg-gradient-to-b from-[#061812] via-[#071f17] to-[#040f0b] text-amber-50'
    : 'bg-gradient-to-b from-amber-50 via-stone-50 to-emerald-50/40 text-stone-900';

  const cardBg = dark
    ? 'border-amber-500/25 bg-emerald-950/60 text-amber-50'
    : 'border-amber-600/25 bg-white/90 text-stone-900';

  const ayahs = loop.pageContent?.ayahs || [];

  return (
    <div dir="rtl" className={'flex min-h-screen flex-col justify-between font-sans ' + bgMain}>
      {/* Top Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-amber-500/20 bg-emerald-950/85 px-4 py-3 text-amber-50 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-500/15 text-amber-300">
            <Lamp className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-wide text-amber-300">حوليّة</h1>
            <p className="flex items-center gap-1 text-[10px] text-emerald-200/80">
              <WifiOff className="h-3 w-3 text-amber-400" /> حفظ تلقائي للعمل بدون إنترنت
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={loop.surahId}
            onChange={(e) => loop.setSurahId(Number(e.target.value))}
            className="rounded-xl border border-amber-400/40 bg-emerald-900/90 px-2.5 py-1.5 text-xs font-bold text-amber-100 outline-none"
          >
            {SURAHS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.id}. سورة {s.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setDark(!dark)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/30 bg-emerald-900/70 text-amber-300"
            title="تبديل المظهر"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-lg flex-1 space-y-4 px-3 pb-28 pt-3">
        {/* TAB 1: HALAQA */}
        {tab === 'halaqa' && (
          <>
            {/* Ring + Glowing Lamp */}
            <div className={'relative mx-auto flex h-72 w-72 items-center justify-center rounded-full border shadow-2xl ' + cardBg}>
              <div className="absolute inset-4 rounded-full border border-dashed border-amber-400/30" />
              <Campfire />

              {CIRCLE.map((p, idx) => {
                const angle = (idx / CIRCLE.length) * 2 * Math.PI - Math.PI / 2;
                const r = 112;
                const x = Math.cos(angle) * r;
                const y = Math.sin(angle) * r;
                const active =
                  (loop.state === 'reciting' || loop.state === 'user-turn') && loop.turnIndex === idx;
                const chosen = selectedSheikh === idx;

                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setSelectedSheikh(idx);
                      loop.start(idx);
                    }}
                    style={{ transform: 'translate(' + x + 'px, ' + y + 'px)' }}
                    className={
                      'absolute flex flex-col items-center justify-center rounded-full border px-2 py-1 text-[10px] font-bold transition-all ' +
                      (active
                        ? 'scale-115 border-amber-300 bg-amber-500 text-stone-950 shadow-[0_0_20px_#fbbf24]'
                        : chosen
                        ? 'border-amber-400 bg-emerald-800 text-amber-200'
                        : 'border-amber-500/30 bg-emerald-950/90 text-amber-100/90')
                    }
                  >
                    <span className="max-w-[54px] truncate">{p.short}</span>
                  </button>
                );
              })}
            </div>

            {/* Music-style Audio Player Bar */}
            <div className={'rounded-2xl border p-3.5 shadow-xl ' + cardBg}>
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-bold text-amber-400">
                  <Volume2 className="h-4 w-4" />
                  {loop.currentParticipant?.name || 'اختر قارئاً'}
                </span>
                <span className="text-[11px] opacity-80">
                  آية {Math.min(loop.ayahIndex + 1, Math.max(1, ayahs.length))} من {ayahs.length || '...'}
                </span>
              </div>

              {/* Interactive Progress Slider */}
              <div className="mb-2 flex items-center gap-2 text-[10px] opacity-80">
                <span>{fmtTime(loop.progress.current)}</span>
                <input
                  type="range"
                  min={0}
                  max={Math.max(1, loop.progress.duration || 1)}
                  step={0.1}
                  value={loop.progress.current}
                  onChange={(e) => loop.seekTo(Number(e.target.value))}
                  className="h-1.5 flex-1 cursor-pointer accent-amber-400"
                />
                <span>{fmtTime(loop.progress.duration)}</span>
              </div>

              {/* Player Buttons */}
              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => loop.jumpToAyah(loop.ayahIndex - 1)}
                  className="rounded-full border border-amber-500/30 bg-emerald-900/60 p-2 text-amber-200"
                  title="الآية السابقة"
                >
                  <SkipForward className="h-4 w-4" />
                </button>

                {loop.state === 'reciting' ? (
                  <button
                    type="button"
                    onClick={() => loop.pause()}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-400 text-stone-950 shadow-lg"
                    title="إيقاف مؤقت"
                  >
                    <Pause className="h-5 w-5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => (loop.state === 'paused' ? loop.resume() : loop.start(selectedSheikh))}