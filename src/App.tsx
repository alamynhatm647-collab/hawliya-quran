import { useState, useEffect, useMemo, useRef } from 'react';
import { AboutCard } from './AboutCard';
import { Campfire } from './Campfire';
import { NightSky } from './NightSky';
import { Rug } from './Rug';
import { Sun, Moon, Flame, Trophy, Play, Pause, SkipForward, SkipBack, Download, CheckCircle2, Eye, EyeOff, Square, RotateCcw, Search, X } from 'lucide-react';

type Tab = 'halaga' | 'challenge' | 'adhkar' | 'prayer' | 'tasbih' | 'about';

const CIRCLE = [
  { id: 'alafasy', name: 'مشاري راشد العفاسي', short: 'العفاسي', folder: 'Alafasy_128kbps', cdn: 'ar.alafasy' },
  { id: 'dosari', name: 'ياسر الدوسري', short: 'الدوسري', folder: 'Yasser_Ad-Dussary_128kbps', cdn: 'ar.yasseraldossari' },
  { id: 'husary', name: 'محمود خليل الحصري', short: 'الحصري', folder: 'Husary_128kbps', cdn: 'ar.husary' },
  { id: 'maher', name: 'ماهر المعيقلي', short: 'المعيقلي', folder: 'MaherAlMuaiqly128kbps', cdn: 'ar.mahermuaiqly' },
];

const SURAH_NAMES = [
  'الفاتحة','البقرة','آل عمران','النساء','المائدة','الأنعام','الأعراف','الأنفال','التوبة','يونس',
  'هود','يوسف','الرعد','إبراهيم','الحجر','النحل','الإسراء','الكهف','مريم','طه',
  'الأنبياء','الحج','المؤمنون','النور','الفرقان','الشعراء','النمل','القصص','العنكبوت','الروم',
  'لقمان','السجدة','الأحزاب','سبأ','فاطر','يس','الصافات','ص','الزمر','غافر',
  'فصلت','الشورى','الزخرف','الدخان','الجاثية','الأحقاف','محمد','الفتح','الحجرات','ق',
  'الذاريات','الطور','النجم','القمر','الرحمن','الواقعة','الحديد','المجادلة','الحشر','الممتحنة',
  'الصف','الجمعة','المنافقون','التغابن','الطلاق','التحريم','الملك','القلم','الحاقة','المعارج',
  'نوح','الجن','المزمل','المدثر','القيامة','الإنسان','المرسلات','النبأ','النازعات','عبس',
  'التكوير','الانفطار','المطففين','الانشقاق','البروج','الطارق','الأعلى','الغاشية','الفجر','البلد',
  'الشمس','الليل','الضحى','الشرح','التين','العلق','القدر','البينة','الزلزلة','العاديات',
  'القارعة','التكاثر','العصر','الهمزة','الفيل','قريش','الماعون','الكوثر','الكافرون','النصر',
  'المسد','الإخلاص','الفلق','الناس'
];

const AYAH_COUNTS = [
  7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,
  34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,
  14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,
  15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6
];

const SURAHS = SURAH_NAMES.map((name, i) => ({ id: i + 1, name, count: AYAH_COUNTS[i] }));

const ADHKAR = [
  { id: 1, cat: 'الصباح', text: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.', count: 1 },
  { id: 2, cat: 'الصباح', text: 'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ.', count: 1 },
  { id: 3, cat: 'المساء', text: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.', count: 1 },
  { id: 4, cat: 'المساء', text: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.', count: 3 },
  { id: 5, cat: 'عامة', text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ.', count: 33 },
  { id: 6, cat: 'عامة', text: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ.', count: 10 },
  { id: 7, cat: 'النوم', text: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.', count: 1 },
];

const PRAYERS = [
  { name: 'الفجر', time: '04:55 ص', next: false },
  { name: 'الشروق', time: '06:14 ص', next: false },
  { name: 'الظهر', time: '12:12 م', next: true },
  { name: 'العصر', time: '03:32 م', next: false },
  { name: 'المغرب', time: '06:08 م', next: false },
  { name: 'العشاء', time: '07:20 م', next: false },
];

const TASBIH_PHRASES = ['سُبْحَانَ اللَّهِ', 'الْحَمْدُ لِلَّهِ', 'لَا إِلَهَ إِلَّا اللَّهُ', 'اللَّهُ أَكْبَرُ', 'أَسْتَغْفِرُ اللَّهَ', 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ'];

function fmtTime(sec: number) {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return m + ':' + (s < 10 ? '0' : '') + s;
}

function SheikhAvatar() {
  return (
    <svg viewBox="0 0 36 36" className="h-6 w-6">
      <circle cx="18" cy="15" r="7" fill="#d9a066" />
      <path d="M11 13 C11 8, 25 8, 25 13 Z" fill="#ffffff" />
      <rect x="11" y="12" width="14" height="2" rx="1" fill="#f59e0b" />
      <path d="M8 33 C8 25, 28 25, 28 33 Z" fill="#065f46" />
    </svg>
  );
}
export default function App() {
  const [tab, setTab] = useState<Tab>('halaga');
  const [light, setLight] = useState<boolean>(false);
  const [counts, setCounts] = useState<Record<number, number>>({});
  const [tasbihIdx, setTasbihIdx] = useState<number>(0);
  const [tasbihCount, setTasbihCount] = useState<number>(0);
  const [offlineSaved, setOfflineSaved] = useState<boolean>(false);
  const [downloadingOffline, setDownloadingOffline] = useState<boolean>(false);
  const [activeSheikhIdx, setActiveSheikhIdx] = useState<number>(0);
  const [wheelSteps, setWheelSteps] = useState<number>(0);
  const [surahModalOpen, setSurahModalOpen] = useState<boolean>(false);
  const [surahQuery, setSurahQuery] = useState<string>('');
  const [qIdx, setQIdx] = useState<number>(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [score, setScore] = useState<number>(0);

  const [state, setState] = useState<'idle' | 'loading' | 'reciting' | 'paused'>('idle');
  const [surahId, setSurahIdState] = useState<number>(1);
  const [hafizMode, setHafizMode] = useState<boolean>(false);
  const [ayahs, setAyahs] = useState<{ number: number; numberInSurah: number; text: string; juz: number; page: number }[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [ayahIndex, setAyahIndex] = useState<number>(0);
  const [progress, setProgress] = useState<{ current: number; duration: number }>({ current: 0, duration: 0 });
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const runIdRef = useRef<number>(0);
  const dragStartXRef = useRef<number | null>(null);

  const surah = SURAHS.find((s) => s.id === surahId) ?? SURAHS[0];
  const currentParticipant = CIRCLE[activeSheikhIdx] ?? CIRCLE[0];

  const stopAudio = () => {
    runIdRef.current += 1;
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.ontimeupdate = null;
      audioRef.current.pause();
      audioRef.current.src = '';
      audioRef.current = null;
    }
    setProgress({ current: 0, duration: 0 });
  };

  const getPrimaryAudio = (folder: string, sId: number, aInSurah: number) =>
    'https://everyayah.' + 'com/data/' + folder + '/' + String(sId).padStart(3, '0') + String(aInSurah).padStart(3, '0') + '.mp3';

  const getFallbackAudio = (cdn: string, globalAyah: number) =>
    'https://cdn.islamic.' + 'network/quran/audio/128/' + cdn + '/' + globalAyah + '.mp3';

  const loadSurah = async (id: number) => {
    try {
      const c = localStorage.getItem('hawliya_surah_v8_' + id);
      if (c) { const p = JSON.parse(c); if (p?.ayahs?.length) { setAyahs(p.ayahs); return p.ayahs; } }
    } catch {}
    const res = await fetch('https://cdn.jsdelivr.' + 'net/npm/quran-json@3.1.2/dist/chapters/' + id + '.json');
    const json = await res.json();
    const rawVerses = json?.verses || [];
    let globalOffset = 0;
    for (let s = 1; s < id; s++) { globalOffset += AYAH_COUNTS[s - 1] || 0; }
    const list = rawVerses.map((v: any) => ({
      number: globalOffset + v.id,
      numberInSurah: v.id,
      text: v.text,
      juz: Math.min(30, Math.floor((globalOffset + v.id) / 208) + 1),
      page: Math.min(604, Math.floor((globalOffset + v.id) / 10.3) + 1),
    }));
    setAyahs(list);
    try { localStorage.setItem('hawliya_surah_v8_' + id, JSON.stringify({ ayahs: list })); } catch {}
    return list;
  };

  useEffect(() => {
    setError(null);
    loadSurah(surahId).catch(() => setError('تعذر تحميل السورة — تحقق من الاتصال'));
    try { setOfflineSaved(Boolean(localStorage.getItem('hawliya_audio_saved_v8_' + surahId))); } catch { setOfflineSaved(false); }
    setQIdx(0); setSelectedChoice(null);
  }, [surahId]);

  const handleSaveOffline = async () => {
    if (!ayahs.length || downloadingOffline) return;
    setDownloadingOffline(true);
    try {
      localStorage.setItem('hawliya_surah_v8_' + surahId, JSON.stringify({ ayahs }));
      if ('caches' in window) {
        const cache = await caches.open('hawliya-offline-v8');
        const part = CIRCLE[activeSheikhIdx] ?? CIRCLE[0];
        await Promise.all(ayahs.slice(0, 60).map((a) => cache.add(getPrimaryAudio(part.folder, surahId, a.numberInSurah)).catch(() => cache.add(getFallbackAudio(part.cdn, a.number)).catch(() => {}))));
      }
      localStorage.setItem('hawliya_audio_saved_v8_' + surahId, '1');
      setOfflineSaved(true);
    } catch {}
    setDownloadingOffline(false);
  };

  const playSurahSolo = async (shIdx: number, startA = 0, sIdOverride?: number) => {
    stopAudio();
    const myRunId = runIdRef.current;
    const targetSurahId = sIdOverride ?? surahId;
    setError(null);
    setState('loading');
    const part = CIRCLE[shIdx] ?? CIRCLE[0];
    try {
      const list = (!sIdOverride && ayahs.length) ? ayahs : await loadSurah(targetSurahId);
      if (runIdRef.current !== myRunId || !list.length) { if (runIdRef.current === myRunId) setState('idle'); return; }
      const startIdx = Math.max(0, Math.min(startA, list.length - 1));
      for (let i = startIdx; i < list.length; i++) {
        if (runIdRef.current !== myRunId) return;
        setAyahIndex(i);
        setState('reciting');
        const primaryUrl = getPrimaryAudio(part.folder, targetSurahId, list[i].numberInSurah);
        const fallbackUrl = getFallbackAudio(part.cdn, list[i].number);
        await new Promise<void>((r) => {
          const a = new Audio(primaryUrl);
          audioRef.current = a;
          let triedFallback = false;
          a.ontimeupdate = () => { if (runIdRef.current === myRunId) setProgress({ current: a.currentTime || 0, duration: a.duration || 0 }); };
          a.onended = () => r();
          a.onerror = () => {
            if (runIdRef.current !== myRunId) { r(); return; }
            if (!triedFallback) { triedFallback = true; a.src = fallbackUrl; a.play().catch(() => r()); }
            else { r(); }
          };
          a.play().catch(() => {
            if (runIdRef.current !== myRunId) { r(); return; }
            if (!triedFallback) { triedFallback = true; a.src = fallbackUrl; a.play().catch(() => r()); }
            else { r(); }
          });
        });
        if (runIdRef.current !== myRunId) return;
      }
      if (runIdRef.current === myRunId) {
        setState('idle');
        setAyahIndex(0);
      }
    } catch {
      if (runIdRef.current === myRunId) { setError('تعذر تشغيل التلاوة'); setState('idle'); }
    }
  };

  const selectSheikhToBottom = (targetIdx: number, autoPlay = true) => {
    const n = CIRCLE.length;
    const currentMod = ((wheelSteps % n) + n) % n;
    let diff = targetIdx - currentMod;
    if (diff > n / 2) diff -= n;
    if (diff < -n / 2) diff += n;
    setWheelSteps((prev) => prev + diff);
    setActiveSheikhIdx(targetIdx);
    if (autoPlay) playSurahSolo(targetIdx, 0);
  };

  const rotateWheelBy = (delta: number) => {
    const n = CIRCLE.length;
    const nextSteps = wheelSteps + delta;
    const nextIdx = ((nextSteps % n) + n) % n;
    setWheelSteps(nextSteps);
    setActiveSheikhIdx(nextIdx);
    if (state !== 'idle') playSurahSolo(nextIdx, ayahIndex);
  };

  const loop = {
    state, surah, surahId, hafizMode, setHafizMode, ayahIndex, progress, currentParticipant, error,
    setSurahId: (id: number) => { stopAudio(); setSurahIdState(id); setAyahIndex(0); setState('idle'); },
    start: () => playSurahSolo(activeSheikhIdx, ayahIndex),
    stop: () => { stopAudio(); setState('idle'); setAyahIndex(0); },
    pause: () => { if (audioRef.current && !audioRef.current.paused) { audioRef.current.pause(); setState('paused'); } },
    resume: () => { if (audioRef.current && audioRef.current.paused) { audioRef.current.play().catch(() => {}); setState('reciting'); } },
    seekTo: (s: number) => { if (audioRef.current && Number.isFinite(s)) { audioRef.current.currentTime = Math.max(0, Math.min(s, audioRef.current.duration || 0)); } },
    jumpToAyah: (i: number) => { const c = Math.max(0, Math.min(i, Math.max(0, ayahs.length - 1))); setAyahIndex(c); if (state !== 'idle') playSurahSolo(activeSheikhIdx, c); },
  };

  const challengeQuestions = useMemo(() => {
    const valid = ayahs.map((a) => ({ ayah: a, words: a.text.trim().split(/\s+/).filter((w) => w.length >= 3) })).filter((x) => x.words.length >= 3);
    const pool = ['الْعَالَمِينَ', 'الرَّحِيمِ', 'الْمُسْتَقِيمَ', 'الْحَكِيمُ', 'الْعَلِيمُ', 'الْغَفُورُ', 'النَّاسِ', 'الْأَرْضِ', 'السَّمَاوَاتِ', 'الْمُؤْمِنِينَ', 'الصَّالِحَاتِ', 'الْغَيْبِ'];
    if (valid.length === 0) return [{ ayahNum: 1, maskedText: 'الْحَمْدُ لِلَّهِ رَبِّ [ ...... ]', answer: 'الْعَالَمِينَ', options: ['الْعَالَمِينَ', 'الْمُفْلِحِينَ', 'الصَّابِرِينَ'] }];
    return valid.map((item, idx) => {
      const pos = Math.min(item.words.length - 1, (idx % (item.words.length - 1)) + 1);
      const answer = item.words[pos];
      const masked = [...item.words]; masked[pos] = '[ ...... ]';
      const dist = pool.filter((d) => d !== answer);
      const options = [answer, dist[idx % dist.length], dist[(idx + 4) % dist.length]].sort((a, b) => a.localeCompare(b, 'ar'));
      return { ayahNum: item.ayah.numberInSurah, maskedText: masked.join(' '), answer, options };
    });
  }, [ayahs]);

  const currentQuestion = challengeQuestions[qIdx % Math.max(1, challengeQuestions.length)];
  const filteredSurahs = useMemo(() => SURAHS.filter((s) => s.name.includes(surahQuery.trim()) || String(s.id) === surahQuery.trim()), [surahQuery]);
  const isPlaying = loop.state === 'reciting';
  const isPaused = loop.state === 'paused';
  const isActive = isPlaying || isPaused || loop.state === 'loading';
  const card = light ? 'border-amber-300 bg-white/95' : 'border-amber-500/30 bg-emerald-900/75';
return (
    <div dir="rtl" className={'relative flex min-h-screen flex-col overflow-hidden transition-colors duration-500 ' + (light ? 'bg-amber-50 text-stone-900' : 'bg-emerald-950 text-amber-50')}>
      {!light && <NightSky />}
      <header className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-b border-amber-500/20 px-3 py-2.5 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <Flame className="h-5 w-5 text-amber-400" />
          <span className="font-quran text-lg font-bold text-amber-400">حوليّة</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button type="button" onClick={() => { setSurahQuery(''); setSurahModalOpen(true); }} className="flex items-center gap-1.5 rounded-xl border border-amber-400/50 bg-amber-400/15 px-3 py-1.5 text-xs font-bold text-amber-300 shadow-sm">
            <span>{loop.surah.id}. سورة {loop.surah.name}</span>
            <span className="text-[10px] opacity-80">▼</span>
          </button>
          <button type="button" onClick={handleSaveOffline} className={'flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-medium ' + (offlineSaved ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300' : 'border-amber-500/30 bg-amber-500/10 text-amber-300')}>
            {offlineSaved ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Download className="h-3.5 w-3.5" />}
            <span>{downloadingOffline ? 'جارٍ الحفظ...' : offlineSaved ? 'محفوظة' : 'بدون نت'}</span>
          </button>
          <button type="button" onClick={() => loop.setHafizMode(!loop.hafizMode)} className={'flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-medium ' + (loop.hafizMode ? 'border-amber-400 bg-amber-400 text-stone-950' : 'border-amber-500/30 bg-emerald-900/60 text-amber-200')}>
            {loop.hafizMode ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            <span>{loop.hafizMode ? 'مفعّل' : 'الحفظ'}</span>
          </button>
          <button type="button" onClick={() => setLight(!light)} className="rounded-xl border border-amber-500/30 bg-emerald-900/60 p-1.5 text-amber-300">
            {light ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 flex-col overflow-y-auto pb-24">
        {tab === 'halaga' && (
          <div className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-3 px-3 pt-3">
            <div className={'relative flex flex-col items-center rounded-2xl border py-4 ' + card}>
              <div
                onPointerDown={(e) => { dragStartXRef.current = e.clientX; }}
                onPointerUp={(e) => {
                  if (dragStartXRef.current !== null) {
                    const dx = e.clientX - dragStartXRef.current;
                    if (Math.abs(dx) > 28) rotateWheelBy(dx > 0 ? 1 : -1);
                    dragStartXRef.current = null;
                  }
                }}
                className="relative flex h-64 w-64 touch-pan-y select-none items-center justify-center"
              >
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center"><Rug /></div>
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center"><Campfire /></div>
                {CIRCLE.map((p, idx) => {
                  const baseAngleDeg = 90 + (idx - wheelSteps) * (360 / CIRCLE.length);
                  const rad = (baseAngleDeg * Math.PI) / 180;
                  const x = Math.cos(rad) * 102;
                  const y = Math.sin(rad) * 102;
                  const isBottom = activeSheikhIdx === idx;
                  const cls = isBottom ? 'scale-110 border-amber-300 bg-amber-400 text-stone-950 shadow-xl ring-4 ring-amber-400/40' : 'border-amber-500/40 bg-emerald-950/90 text-amber-100 opacity-85';
                  return (
                    <button key={p.id} type="button" onClick={() => selectSheikhToBottom(idx, true)} style={{ transform: 'translate(' + x.toFixed(1) + 'px, ' + y.toFixed(1) + 'px)' }} className={'absolute flex h-16 w-16 flex-col items-center justify-center rounded-full border text-[10px] font-bold shadow-md transition-all duration-500 ' + cls}>
                      <SheikhAvatar />
                      <span className="mt-0.5 leading-none">{p.short}</span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-2 flex items-center gap-3 text-xs">
                <button type="button" onClick={() => rotateWheelBy(-1)} className="rounded-lg border border-amber-500/30 bg-emerald-950/60 px-2.5 py-1 text-amber-300">تدوير ⟳</button>
                <span className="font-bold text-amber-300">القارئ المختار: {currentParticipant.name}</span>
                <button type="button" onClick={() => rotateWheelBy(1)} className="rounded-lg border border-amber-500/30 bg-emerald-950/60 px-2.5 py-1 text-amber-300">⟲ تدوير</button>
              </div>
            </div>

            <div className={'w-full rounded-2xl border p-3 shadow-lg backdrop-blur-md ' + card}>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-bold text-amber-400">{isActive ? 'يتلو الآن: ' + loop.currentParticipant.name : 'سورة ' + loop.surah.name + ' (' + loop.currentParticipant.short + ')'}</span>
                <span className="opacity-75">آية {Math.min(loop.ayahIndex + 1, Math.max(1, ayahs.length))} من {ayahs.length || loop.surah.count}</span>
              </div>
              <div className="mb-2 flex items-center gap-2 text-[10px] opacity-80">
                <span>{fmtTime(loop.progress.current)}</span>
                <input type="range" min={0} max={Math.max(1, loop.progress.duration || 1)} step={0.1} value={loop.progress.current} onChange={(e) => loop.seekTo(Number(e.target.value))} className="h-1.5 flex-1 cursor-pointer accent-amber-400" />
                <span>{fmtTime(loop.progress.duration)}</span>
              </div>
              <div className="flex items-center justify-center gap-4">
                <button type="button" onClick={() => loop.jumpToAyah(loop.ayahIndex - 1)} className="rounded-full border border-amber-500/30 bg-emerald-950/60 p-2 text-amber-300"><SkipForward className="h-4 w-4" /></button>
                {isPlaying ? (
                  <button type="button" onClick={() => loop.pause()} className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-400 text-stone-950 shadow-md"><Pause className="h-5 w-5" /></button>
                ) : (
                  <button type="button" onClick={() => (isPaused ? loop.resume() : loop.start())} className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-400 text-stone-950 shadow-md"><Play className="h-5 w-5" /></button>
                )}
                <button type="button" onClick={() => loop.jumpToAyah(loop.ayahIndex + 1)} className="rounded-full border border-amber-500/30 bg-emerald-950/60 p-2 text-amber-300"><SkipBack className="h-4 w-4" /></button>
                {isActive && (<button type="button" onClick={() => loop.stop()} className="rounded-full border border-red-400/40 bg-red-950/40 p-2 text-red-300"><Square className="h-4 w-4" /></button>)}
              </div>
            </div>

            <div className={'w-full rounded-3xl border-4 border-double border-amber-500/70 p-4 shadow-2xl ' + (light ? 'bg-amber-50/95 text-stone-900' : 'bg-emerald-950/90 text-amber-50')}>
              <div className="mb-3 flex items-center justify-between rounded-2xl border border-amber-500/40 bg-gradient-to-l from-amber-500/15 via-amber-400/10 to-amber-500/15 px-3 py-2.5 text-xs">
                <span className="font-bold text-amber-400">الجزء {ayahs[loop.ayahIndex]?.juz || ayahs[0]?.juz || 1}</span>
                <span className="font-quran text-lg font-bold text-amber-400">سورة {loop.surah.name}</span>
                <span className="font-bold text-amber-400">صفحة {ayahs[loop.ayahIndex]?.page || ayahs[0]?.page || 1}</span>
              </div>
              {loop.surahId !== 1 && loop.surahId !== 9 && (<p className="font-quran mb-3 text-center text-lg font-bold text-amber-300">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>)}
              {loop.error && <p className="py-2 text-center text-xs text-red-400">{loop.error}</p>}
              {loop.hafizMode ? (
                <div className="py-8 text-center text-sm opacity-80">وضع الحفظ مفعّل — استمع واختبر حفظك، أو اضغط «الحفظ» بالأعلى لإظهار المصحف.</div>
              ) : (
                <p className="font-quran text-justify text-xl leading-[2.45]">
                  {ayahs.map((a, i) => (
                    <span key={a.number} onClick={() => loop.jumpToAyah(i)} className={'cursor-pointer rounded-lg px-1 transition ' + (i === loop.ayahIndex && isActive ? 'bg-amber-400/25 text-amber-300 font-bold' : '')}>
                      {a.text} <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-amber-400/50 text-xs text-amber-400">{a.numberInSurah}</span>{' '}
                    </span>
                  ))}
                </p>
              )}
            </div>
          </div>
        )}

       {tab === 'challenge' && (
          <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-4 pt-4">
            <div className={'rounded-3xl border p-5 shadow-xl ' + card}>
              <div className="mb-4 flex items-center justify-between">
                <span className="flex items-center gap-2 font-bold text-amber-400"><Trophy className="h-5 w-5" /> تحدي سورة {loop.surah.name}</span>
                <span className="rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-300">النقاط: {score}</span>
              </div>
              <p className="mb-2 text-xs opacity-75">اختر الكلمة الصحيحة لإكمال الآية ({currentQuestion.ayahNum}):</p>
              <div className="font-quran mb-5 rounded-2xl border border-amber-500/25 bg-emerald-950/50 p-4 text-center text-xl leading-loose text-amber-100">{currentQuestion.maskedText}</div>
              <div className="flex flex-col gap-2.5">
                {currentQuestion.options.map((opt, idx) => {
                  const ok = opt === currentQuestion.answer;
                  const picked = selectedChoice === opt;
                  const cls = selectedChoice === null ? 'border-amber-500/30 bg-emerald-950/50 text-amber-100' : ok ? 'border-emerald-400 bg-emerald-500/30 text-emerald-200 font-bold' : picked ? 'border-red-400 bg-red-500/30 text-red-200' : 'border-amber-500/20 opacity-60';
                  return (
                    <button key={idx} type="button" onClick={() => { if (selectedChoice === null) { setSelectedChoice(opt); if (opt === currentQuestion.answer) setScore((s) => s + 1); } }} className={'font-quran w-full rounded-2xl border px-4 py-3 text-lg transition ' + cls}>{opt}</button>
                  );
                })}
              </div>
              {selectedChoice !== null && (
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-300">{selectedChoice === currentQuestion.answer ? 'أحسنت! إجابة صحيحة' : 'الصحيح: ' + currentQuestion.answer}</span>
                  <button type="button" onClick={() => { setSelectedChoice(null); setQIdx((p) => (p + 1) % challengeQuestions.length); }} className="rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-stone-950">السؤال التالي</button>
                </div>
              )}
            </div>
          </div>
        )}

        {tab === 'adhkar' && (
          <div className="mx-auto w-full max-w-lg space-y-3 px-4 pt-4">
            <h2 className="font-quran text-center text-2xl font-bold text-amber-400">أذكار الصباح والمساء</h2>
            {ADHKAR.map((d) => {
              const c = counts[d.id] ?? 0;
              return (
                <div key={d.id} onClick={() => setCounts((p) => ({ ...p, [d.id]: c + 1 }))} className={'cursor-pointer rounded-2xl border p-4 ' + (c >= d.count ? 'border-emerald-400/60 bg-emerald-800/40' : card)}>
                  <div className="mb-1 flex justify-between text-xs text-amber-400"><span>{d.cat}</span><span>{c} / {d.count}</span></div>
                  <p className="font-quran text-lg leading-relaxed">{d.text}</p>
                </div>
              );
            })}
          </div>
        )}

        {tab === 'prayer' && (
          <div className="mx-auto w-full max-w-lg space-y-2.5 px-4 pt-4">
            <h2 className="font-quran text-center text-2xl font-bold text-amber-400">مواقيت الصلاة</h2>
            {PRAYERS.map((pr) => (
              <div key={pr.name} className={'flex items-center justify-between rounded-2xl border px-4 py-3.5 ' + (pr.next ? 'border-amber-400 bg-amber-400/20 font-bold' : card)}>
                <span>{pr.name}</span><span className="font-semibold text-amber-400">{pr.time}</span>
              </div>
            ))}
          </div>
        )}

        {tab === 'tasbih' && (
          <div className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center px-4">
            <button type="button" onClick={() => { setTasbihIdx((p) => (p + 1) % TASBIH_PHRASES.length); setTasbihCount(0); }} className="font-quran mb-6 rounded-full border border-amber-400/50 bg-amber-500/15 px-5 py-2 text-lg text-amber-300">{TASBIH_PHRASES[tasbihIdx]}</button>
            <div className="relative flex h-64 w-64 items-center justify-center">
              {Array.from({ length: 33 }).map((_, i) => {
                const angle = (i / 33) * 2 * Math.PI - Math.PI / 2;
                const lit = i < tasbihCount % 33 || (tasbihCount > 0 && tasbihCount % 33 === 0);
                return (<span key={i} style={{ transform: 'translate(' + Math.cos(angle) * 112 + 'px, ' + Math.sin(angle) * 112 + 'px)' }} className={'absolute h-3 w-3 rounded-full transition-all ' + (lit ? 'scale-125 bg-amber-400 shadow-md' : 'border border-amber-500/30 bg-emerald-700/70')} />);
              })}
              <button type="button" onClick={() => setTasbihCount((c) => c + 1)} className="flex h-40 w-40 flex-col items-center justify-center rounded-full border-4 border-amber-400 bg-gradient-to-b from-emerald-800 to-emerald-950 shadow-xl active:scale-95">
                <span className="text-4xl font-bold text-amber-300">{tasbihCount}</span>
                <span className="mt-1 text-xs opacity-75">اضغط للتسبيح</span>
              </button>
            </div>
            <button type="button" onClick={() => setTasbihCount(0)} className="mt-6 flex items-center gap-1.5 text-xs text-amber-400/80"><RotateCcw className="h-3.5 w-3.5" /><span>تصفير العداد</span></button>
          </div>
        )}

        {tab === 'about' && <AboutCard lightMode={light} />}
      </main>

      {surahModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="flex max-h-[82vh] w-full max-w-md flex-col rounded-3xl border-2 border-amber-400/60 bg-emerald-950 p-4 text-amber-50 shadow-2xl">
            <div className="mb-3 flex items-center justify-between border-b border-amber-500/25 pb-2.5">
              <span className="font-quran text-xl font-bold text-amber-400">اختر سورة ليقرأها {currentParticipant.short} كاملة</span>
              <button type="button" onClick={() => setSurahModalOpen(false)} className="rounded-full bg-amber-500/15 p-1.5 text-amber-300"><X className="h-4 w-4" /></button>
            </div>
            <div className="relative mb-3">
              <Search className="absolute right-3 top-2.5 h-4 w-4 text-amber-400/70" />
              <input type="text" value={surahQuery} onChange={(e) => setSurahQuery(e.target.value)} placeholder="ابحث باسم السورة أو رقمها..." className="w-full rounded-xl border border-amber-500/30 bg-emerald-900/70 py-2 pr-9 pl-3 text-sm text-amber-100 outline-none focus:border-amber-400" />
            </div>
            <div className="grid grid-cols-2 gap-2 overflow-y-auto pl-1">
              {filteredSurahs.map((s) => (
                <button key={s.id} type="button" onClick={() => { loop.setSurahId(s.id); setSurahModalOpen(false); playSurahSolo(activeSheikhIdx, 0, s.id); }} className={'flex items-center justify-between rounded-2xl border px-3 py-2.5 text-right transition ' + (s.id === loop.surahId ? 'border-amber-400 bg-amber-400/20 font-bold text-amber-300' : 'border-amber-500/20 bg-emerald-900/40 hover:border-amber-400/50')}>
                  <div>
                    <div className="font-quran text-base">{s.id}. {s.name}</div>
                    <div className="text-[10px] opacity-70">{s.count} آية</div>
                  </div>
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/60" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <nav className={'fixed inset-x-0 bottom-0 z-30 border-t backdrop-blur-lg ' + (light ? 'border-amber-300 bg-white/95' : 'border-amber-500/25 bg-emerald-950/95')}>
        <div className="mx-auto flex max-w-lg justify-around py-2 text-[11px] font-bold">
          <button type="button" onClick={() => setTab('halaga')} className={tab === 'halaga' ? 'text-amber-400' : 'opacity-65'}>الحوليّة</button>
          <button type="button" onClick={() => setTab('challenge')} className={tab === 'challenge' ? 'text-amber-400' : 'opacity-65'}>التحدي</button>
          <button type="button" onClick={() => setTab('adhkar')} className={tab === 'adhkar' ? 'text-amber-400' : 'opacity-65'}>الأذكار</button>
          <button type="button" onClick={() => setTab('prayer')} className={tab === 'prayer' ? 'text-amber-400' : 'opacity-65'}>الصلاة</button>
          <button type="button" onClick={() => setTab('tasbih')} className={tab === 'tasbih' ? 'text-amber-400' : 'opacity-65'}>المسبحة</button>
          <button type="button" onClick={() => setTab('about')} className={tab === 'about' ? 'text-amber-400' : 'opacity-65'}>عن التطبيق</button>
        </div>
      </nav>
    </div>
  );
}
