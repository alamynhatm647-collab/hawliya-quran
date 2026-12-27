import { BookOpen, Clock, Flame, Heart, Moon, Pause, Play, Sparkles, Square, Sun, User } from "lucide-react";
import { AboutCard } from "@/components/AboutCard";
import { AvatarSeat } from "@/components/AvatarSeat";
import { Campfire } from "@/components/Campfire";
import { NightSky } from "@/components/NightSky";
import { Rug } from "@/components/Rug";
import { TopControls } from "@/components/TopControls";
import { UserTurnSheet } from "@/components/UserTurnSheet";
import { useRecitationLoop } from "@/hooks/useRecitationLoop";
import { CIRCLE, totalPages } from "@/data/halaqa";
import { loadPrefs, savePrefs } from "@/lib/prefs";
import { useEffect, useState } from "react";

type TabKey = "halaqa" | "adhkar" | "prayer" | "tasbih" | "about";

const ADHKAR = [
  { id: 1, cat: "أذكار الصباح", text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ.", n: 1 },
  { id: 2, cat: "الصبح والمساء", text: "بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الأَرْضِ وَلاَ فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", n: 3 },
  { id: 3, cat: "بعد الصلاة", text: "أَسْتَغْفِرُ اللَّهَ (ثَلاَثًا) اللَّهُمَّ أَنْتَ السَّلاَمُ وَمِنْكَ السَّلاَمُ، تَبَارَكْتَ يَا ذَا الْجَلاَلِ وَالإِكْرَامِ.", n: 1 },
];

const PRAYERS = [
  { name: "الفجر (الصباح)", time: "05:14 ص", on: false },
  { name: "الشروق", time: "06:30 ص", on: false },
  { name: "الظهر", time: "12:18 م", on: false },
  { name: "العصر", time: "03:32 م", on: false },
  { name: "المغرب", time: "05:56 م", on: false },
  { name: "العشاء", time: "07:10 م", on: true },
];

const TASBIH = ["سُبْحَانَ اللَّهِ", "الْحَمْدُ لِلَّهِ", "لَا إِلَهَ إِلَّا اللَّهُ", "اللَّهُ أَكْبَرُ"];

export default function App() {
  const [tab, setTab] = useState<TabKey>("halaqa");
  const [light, setLight] = useState(false);
  const loop = useRecitationLoop();
  const [surahId, setSurahId] = useState(() => loadPrefs().surahId ?? 67);
  const [hafiz, setHafiz] = useState(() => loadPrefs().hafizMode ?? false);
  const [counts, setCounts] = useState<Record<number, number>>({});
  const [tasbih, setTasbih] = useState(0);
  const [tIdx, setTIdx] = useState(0);

  useEffect(() => { savePrefs({ surahId, hafizMode: hafiz }); }, [surahId, hafiz]);
  const { setHafizMode } = loop;
  useEffect(() => { setHafizMode(hafiz); }, [hafiz, setHafizMode]);

  const isUser = loop.state === "user-turn";
  const active = loop.state === "reciting" || loop.state === "loading" || loop.state === "paused";
  const pickSheikh = (i: number) => { loop.selectParticipant(i); if (loop.state === "idle") loop.startSession(surahId); };

  return (
    <div dir="rtl" className={"relative flex min-h-screen flex-col overflow-hidden pb-20 transition-colors " + (light ? "bg-amber-50 text-stone-900" : "bg-stone-950 text-amber-50")}>
      {!light && <NightSky />}
      <div className="relative z-30 flex items-center justify-between px-4 pt-2">
        <span className={"font-quran text-lg font-bold " + (light ? "text-amber-800" : "text-amber-300")}>حوليّة</span>
        <button onClick={() => setLight(!light)} className={"flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold shadow " + (light ? "border-amber-400 bg-white text-stone-800" : "border-amber-500/30 bg-stone-900/90 text-amber-200")}>
          {light ? <Moon className="h-3.5 w-3.5 text-amber-600" /> : <Sun className="h-3.5 w-3.5 text-amber-400" />}
          <span>{light ? "مظهر داكن" : "مظهر أبيض"}</span>
        </button>
      </div>

      {tab === "halaqa" && (
        <>
          <TopControls surahId={surahId} onSurahChange={(id) => { setSurahId(id); loop.changeSurah(id); }} hafizMode={hafiz} onHafizToggle={setHafiz} />
          <div className="relative z-20 mt-2 flex flex-col items-center gap-1 px-4">
            {active ? (
              <div className={"flex items-center gap-2 rounded-full border px-4 py-1 " + (light ? "border-amber-300 bg-white text-stone-900 shadow" : "border-amber-400/30 bg-stone-900/80 text-amber-100")}>
                <Sparkles className="h-4 w-4 text-amber-500" />
                <span className="text-sm font-semibold">{loop.state === "loading" ? "جارٍ التجهيز..." : `القارئ: ${loop.currentParticipant.short}`}</span>
                <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-xs font-bold text-amber-600">صفحة {loop.pageInSurah}/{totalPages(loop.surah)}</span>
              </div>
            ) : (
              <button onClick={() => loop.startSession(surahId)} className="rounded-full bg-gradient-to-b from-amber-400 to-amber-600 px-8 py-2 text-base font-bold text-stone-950 shadow-lg">ابدأ الحلقة</button>
            )}
            <span className="text-[11px] opacity-70">اضغط على أي شيخ للبدء من عنده</span>
          </div>
          <main className="relative z-10 my-1 flex flex-1 items-center justify-center">
            <div className="relative flex h-[350px] w-[350px] items-center justify-center">
              <Rug />
              {CIRCLE.map((p, i) => <AvatarSeat key={p.id} participant={p} index={i} total={CIRCLE.length} active={active && loop.currentParticipant.id === p.id} isNextUser={loop.state === "idle" && p.isUser} onSelect={() => pickSheikh(i)} />)}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center"><Campfire /></div>
            </div>
          </main>
          <footer className="relative z-20 flex items-center justify-center gap-3 pb-1">
            {loop.state === "reciting" && <button onClick={loop.pause} className="flex items-center gap-1 rounded-full border border-amber-500/40 bg-stone-900/90 px-4 py-1.5 text-xs font-bold text-amber-300"><Pause className="h-4 w-4" /> إيقاف مؤقت</button>}
            {loop.state === "paused" && <button onClick={loop.resume} className="flex items-center gap-1 rounded-full bg-amber-500 px-4 py-1.5 text-xs font-bold text-stone-950"><Play className="h-4 w-4" /> استئناف</button>}
            {loop.state !== "idle" && <button onClick={loop.restart} className="flex items-center gap-1 rounded-full border border-red-400/40 bg-red-950/80 px-4 py-1.5 text-xs font-bold text-red-200"><Square className="h-3.5 w-3.5" /> إيقاف الحلقة</button>}
          </footer>
          {loop.pageContent && loop.state !== "idle" && !isUser && (
<div className="relative z-20 mx-auto mt-1 max-h-36 w-[92%] max-w-lg overflow-y-auto rounded-2xl border border-amber-500/30 bg-stone-900/90 p-3 text-center text-amber-50 shadow-lg">
<div className="mb-1 flex justify-between text-[11px] font-bold text-amber-500"><span>سورة {loop.surah.name}</span><span>صفحة {loop.pageInSurah}</span></div>              <div className="mb-1 flex justify-between text-[11px] font-bold text-amber-500"><span>سورة {loop.surah.name}</span><span>صفحة {loop.pageInSurah}</span></div>
<p className="font-quran text-base leading-loose">{loop.pageContent.ayahs.map((a) => a.text + " (" + a.numberInSurah + ") ").join("")}</p>            </div>
          )}
        </>
      )}

      {tab === "adhkar" && (
        <div className="relative z-10 mx-auto w-full max-w-lg flex-1 overflow-y-auto px-4 pt-4 space-y-3">
          <h2 className="font-quran text-2xl font-bold text-amber-500 text-center">أذكار الصباح والمساء</h2>
          {ADHKAR.map((d) => {
            const c = counts[d.id] ?? 0; const ok = c >= d.n;
            return (
              <div key={d.id} onClick={() => !ok && setCounts((p) => ({ ...p, [d.id]: c + 1 }))} className={"cursor-pointer rounded-2xl border p-4 " + (ok ? "border-emerald-500/40 opacity-70" : light ? "border-amber-300 bg-white shadow" : "border-amber-500/30 bg-stone-900/85")}>
                <div className="flex justify-between text-xs text-amber-500 mb-2"><span>{d.cat}</span><span>{ok ? "تم ✓" : `${c}/${d.n}`}</span></div>
                <p className="font-quran text-lg leading-relaxed">{d.text}</p>
              </div>
            );
          })}
        </div>
      )}

      {tab === "prayer" && (
        <div className="relative z-10 mx-auto w-full max-w-md flex-1 overflow-y-auto px-4 pt-4 space-y-2.5">
          <h2 className="font-quran text-2xl font-bold text-amber-500 text-center">مواقيت الصلاة (الضعين)</h2>
          {PRAYERS.map((pr) => (
            <div key={pr.name} className={"flex justify-between rounded-2xl border px-5 py-3.5 " + (pr.on ? "border-amber-500 bg-amber-500/15" : light ? "border-amber-200 bg-white" : "border-amber-500/20 bg-stone-900/80")}>
              <span className="font-bold">{pr.name}</span><span className="text-amber-500 font-semibold">{pr.time}</span>
            </div>
          ))}
        </div>
      )}

      {tab === "tasbih" && (
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4">
          <button onClick={() => { setTIdx((p) => (p + 1) % TASBIH.length); setTasbih(0); }} className="mb-8 rounded-full border border-amber-500/40 px-5 py-2 font-quran text-amber-500">{TASBIH[tIdx]} ↻</button>
          <button onClick={() => setTasbih((c) => c + 1)} className="flex h-44 w-44 flex-col items-center justify-center rounded-full border-4 border-amber-500/60 bg-amber-500/20 shadow-xl">
            <span className="text-5xl font-bold text-amber-500">{tasbih}</span><span className="mt-2 text-xs">اضغط للتسبيح</span>
          </button>
          <button onClick={() => setTasbih(0)} className="mt-6 text-sm text-amber-500">تصفير العداد</button>
        </div>
      )}

      {tab === "about" && <AboutCard lightMode={light} />}

      <nav className={"fixed inset-x-0 bottom-0 z-30 border-t py-2 backdrop-blur-lg " + (light ? "border-amber-200 bg-white/95" : "border-amber-500/25 bg-stone-950/95")}>
        <div className="mx-auto flex max-w-md justify-around">
          <button onClick={() => setTab("halaqa")} className={"flex flex-col items-center gap-1 text-[11px] font-bold " + (tab === "halaqa" ? "text-amber-500" : "opacity-60")}><Flame className="h-5 w-5" /><span>الحوليّة</span></button>
          <button onClick={() => setTab("adhkar")} className={"flex flex-col items-center gap-1 text-[11px] font-bold " + (tab === "adhkar" ? "text-amber-500" : "opacity-60")}><BookOpen className="h-5 w-5" /><span>الأذكار</span></button>
          <button onClick={() => setTab("prayer")} className={"flex flex-col items-center gap-1 text-[11px] font-bold " + (tab === "prayer" ? "text-amber-500" : "opacity-60")}><Clock className="h-5 w-5" /><span>الصلاة</span></button>
          <button onClick={() => setTab("tasbih")} className={"flex flex-col items-center gap-1 text-[11px] font-bold " + (tab === "tasbih" ? "text-amber-500" : "opacity-60")}><Heart className="h-5 w-5" /><span>السبحة</span></button>
          <button onClick={() => setTab("about")} className={"flex flex-col items-center gap-1 text-[11px] font-bold " + (tab === "about" ? "text-amber-500" : "opacity-60")}><User className="h-5 w-5" /><span>المطوّر</span></button>
        </div>
      </nav>
      {isUser && loop.pageContent && <UserTurnSheet pageContent={loop.pageContent} surahName={loop.surah.name} pageInSurah={loop.pageInSurah} hafizMode={hafiz} onFinish={loop.finishUserTurn} />}
      {loop.state === "finished" && <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/85 px-6 text-center backdrop-blur-md"><Sparkles className="h-14 w-14 animate-bounce text-amber-400" /><h2 className="mt-4 font-quran text-3xl font-bold text-amber-300">تقبل الله تلاوتكم</h2><button onClick={loop.restart} className="mt-6 rounded-full bg-amber-500 px-6 py-3 font-bold text-stone-950">ابدأ من جديد</button></div>}
    </div>
  );
}