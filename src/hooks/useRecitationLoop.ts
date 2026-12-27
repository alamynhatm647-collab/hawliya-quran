import { useCallback, useEffect, useRef, useState } from 'react';
import { CIRCLE, SHEIKHS, SURAHS, surahEndPage } from '@/data/halaqa';
import { audioUrl, fetchPage, preloadAudio } from '@/lib/quranApi';
import type { PageContent, Participant } from '@/types';

export type SessionState = 'idle' | 'loading' | 'reciting' | 'user-turn' | 'paused' | 'finished';

export function useRecitationLoop() {
  const [state, setState] = useState<SessionState>('idle');
  const [surahId, setSurahId] = useState<number>(() => SURAHS[0].id);
  const [hafizMode, setHafizMode] = useState<boolean>(false);
  const [turnIndex, setTurnIndex] = useState(0); // 0..6 sheikhs, 7 = user
  const [page, setPage] = useState(1);
  const [pageContent, setPageContent] = useState<PageContent | null>(null);
  const [error, setError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cancelledRef = useRef(false);

  const surah = SURAHS.find((s) => s.id === surahId) ?? SURAHS[0];
  const currentPage = Math.min(Math.max(page, surah.startPage), surahEndPage(surah));
  const currentParticipant: Participant = CIRCLE[turnIndex];

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = '';
      audioRef.current = null;
    }
  }, []);

  const beginPage = useCallback(
    async (pageIndex: number, startIdx?: number) => {
      cancelledRef.current = false;
      setState('loading');
      setError(null);
      setPageContent(null);
      stopAudio();

      try {
const content = await fetchPage(surah.id, surah.startPage, pageIndex);        if (cancelledRef.current) return;
        const target = startIdx ?? 0;
        setPageContent(content);
        setTurnIndex(target);
        setState('reciting');
        void playSheikh(target, content);
      } catch {
        if (!cancelledRef.current) {
          setError('تعذّر تحميل صفحة المصحف. تحقق من اتصالك بالإنترنت ثم أعد المحاولة.');
          setState('paused');
        }
      }
    },
    // playSheikh defined below; referenced via ref to keep this stable
    [stopAudio, surah.id, surah.startPage]
  );

  const playSheikhRef = useRef<(index: number, content: PageContent) => Promise<void>>(async () => {});

  const playSheikh = useCallback(
    async (index: number, content: PageContent) => {
      const sheikh = SHEIKHS[index];
      if (!sheikh) return;

      stopAudio();
      const audio = new Audio();
      audioRef.current = audio;

      const playSequentially = async (i: number) => {
        if (cancelledRef.current || i >= content.ayahs.length) return;
        const ayah = content.ayahs[i];
audio.src = audioUrl(sheikh.edition, ayah.number);        audio.onended = () => {
          if (cancelledRef.current) return;
          if (i + 1 < content.ayahs.length) {
            void playSequentially(i + 1);
          } else {
            advanceTurnRef.current();
          }
        };
        audio.onerror = () => {
          if (cancelledRef.current) return;
          setError('حدث خلل أثناء تشغيل التلاوة. أعد المحاولة من فضلك.');
          setState('paused');
        };
        try {
          await audio.play();
        } catch {
          if (!cancelledRef.current) {
            setError('تعذّر تشغيل الصوت. اضغط متابعة للمحاولة مجددًا.');
            setState('paused');
          }
        }
      };

      void playSequentially(0);

      // Preload the first ayah of the next sheikh's turn for a seamless handoff
      const nextSheikh = SHEIKHS[(index + 1) % SHEIKHS.length];
      if (nextSheikh && content.ayahs[0]) {
        void preloadAudio(audioUrl(nextSheikh.edition, content.ayahs[0].number));
      }
    },
    [stopAudio]
  );

  useEffect(() => {
    playSheikhRef.current = playSheikh;
  }, [playSheikh]);

  const advanceTurn = useCallback(() => {
    setTurnIndex((prev) => {
      if (prev + 1 < SHEIKHS.length) {
        const content = pageContent;
        if (content) void playSheikhRef.current(prev + 1, content);
        return prev + 1;
      }
      return prev + 1; // user's turn (index 7)
    });
    setTurnIndex((prev) => {
      if (prev >= SHEIKHS.length) {
        setState('user-turn');
        stopAudio();
      }
      return prev;
    });
  }, [pageContent, stopAudio]);

  const advanceTurnRef = useRef(advanceTurn);
  useEffect(() => {
    advanceTurnRef.current = advanceTurn;
  }, [advanceTurn]);

  const startSession = useCallback(
(sId: number, startIdx?: number) => {       const s = SURAHS.find((x) => x.id === sId) ?? SURAHS[0];
      setSurahId(s.id);
      setPage(s.startPage);
void beginPage(s.startPage, startIdx);       },
    [beginPage]
  );

  const pause = useCallback(() => {
    audioRef.current?.pause();
    setState('paused');
  }, []);

  const resume = useCallback(() => {
    if (error) {
      setError(null);
      void beginPage(currentPage);
      return;
    }
    setState('reciting');
    void audioRef.current?.play().catch(() => {
      setError('تعذّر تشغيل الصوت. أعد المحاولة من فضلك.');
      setState('paused');
    });
  }, [beginPage, currentPage, error]);

  const finishUserTurn = useCallback(() => {
    const nextPage = currentPage + 1;
    if (nextPage > surahEndPage(surah)) {
      setState('finished');
      return;
    }
    setPage(nextPage);
    void beginPage(nextPage);
  }, [beginPage, currentPage, surah]);

  const restart = useCallback(() => {
    cancelledRef.current = true;
    stopAudio();
    setState('idle');
    setTurnIndex(0);
    setPageContent(null);
    setError(null);
  }, [stopAudio]);

  const changeSurah = useCallback(
    (id: number) => {
      cancelledRef.current = true;
      stopAudio();
      setSurahId(id);
      setState('idle');
      setTurnIndex(0);
      setPageContent(null);
      setError(null);
    },
    [stopAudio]
  );

  useEffect(() => () => {
    cancelledRef.current = true;
    stopAudio();
  }, [stopAudio]);
const selectParticipant = useCallback((idx: number) => {
    stopAudio();
    setTurnIndex(idx);
    setState('idle');
    setTimeout(() => {
      startSession(surahId, idx);
    }, 50);
  }, [stopAudio, startSession, surahId]);
  return {
    state,
    surah,
    surahId,
    hafizMode,selectParticipant,
    turnIndex,
    currentParticipant,
    currentPage,
    pageInSurah: currentPage - surah.startPage + 1,
    pageContent,
    error,
    setHafizMode,
    startSession,
    pause,
    resume,
    finishUserTurn,
    restart,
    changeSurah,
  };
}
