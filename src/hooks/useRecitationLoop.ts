import { useCallback, useEffect, useRef, useState } from 'react';
import { CIRCLE, SURAHS } from '../data/halaga';
import { audioUrl, fetchPage, preloadAudio } from '../lib/quranApi';
import type { PageContent, Participant } from '../types';

export type SessionState = 'idle' | 'loading' | 'reciting' | 'user-turn' | 'paused' | 'finished';

export function useRecitationLoop() {
  const [state, setState] = useState<SessionState>('idle');
  const [surahId, setSurahId] = useState<number>(() => SURAHS[0].id);
  const [hafizMode, setHafizMode] = useState<boolean>(false);
  const [turnIndex, setTurnIndex] = useState<number>(0);
  const [pageContent, setPageContent] = useState<PageContent | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ayahIndex, setAyahIndex] = useState<number>(0);
  const [progress, setProgress] = useState<{ current: number; duration: number }>({ current: 0, duration: 0 });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cancelledRef = useRef<boolean>(false);

  const surah = SURAHS.find((s) => s.id === surahId) ?? SURAHS[0];
  const currentParticipant: Participant = CIRCLE[turnIndex] ?? CIRCLE[0];

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = '';
      audioRef.current = null;
    }
    setProgress({ current: 0, duration: 0 });
  }, []);

  const playFrom = useCallback(async (startSheikhIdx: number, startAyah = 0) => {
    cancelledRef.current = false;
    stopAudio();
    setError(null);
    setState('loading');
    setTurnIndex(startSheikhIdx);

    try {
      const content = await fetchPage(surah.id);
      if (cancelledRef.current) return;
      setPageContent(content);

      const ayahs = content.ayahs || [];
      if (!ayahs.length) {
        setState('finished');
        return;
      }

      const safeStart = Math.max(0, Math.min(startAyah, ayahs.length - 1));
      let tIdx = startSheikhIdx;

      for (let i = safeStart; i < ayahs.length; i++) {
        if (cancelledRef.current) return;
        setAyahIndex(i);
        const participant = CIRCLE[tIdx] ?? CIRCLE[0];
        setTurnIndex(tIdx);

        if (participant.isUser) {
          setState('user-turn');
          await new Promise<void>((resolve) => {
            (window as any).__hawliyaNextTurn = () => resolve();
          });
          if (cancelledRef.current) return;
        } else {
          setState('reciting');
          const url = audioUrl(participant.edition, ayahs[i].number, surah.id, ayahs[i].numberInSurah);
          if (i + 1 < ayahs.length) {
            const nextP = CIRCLE[(tIdx + 1) % CIRCLE.length];
            if (!nextP.isUser) {
              preloadAudio(audioUrl(nextP.edition, ayahs[i + 1].number, surah.id, ayahs[i + 1].numberInSurah));
            }
          }
          await new Promise<void>((resolve) => {
            const audio = new Audio(url);
            audioRef.current = audio;
            audio.ontimeupdate = () => {
              setProgress({ current: audio.currentTime || 0, duration: audio.duration || 0 });
            };
            audio.onended = () => resolve();
            audio.onerror = () => resolve();
            audio.play().catch(() => resolve());
          });
          if (cancelledRef.current) return;
        }
        tIdx = (tIdx + 1) % CIRCLE.length;
      }

      if (!cancelledRef.current) {
        setState('finished');
      }
    } catch (e: any) {
      if (!cancelledRef.current) {
        setError(e?.message || 'تعذر تحميل الآيات');
        setState('idle');
      }
    }
  }, [surah, stopAudio]);

  const start = useCallback((sheikhIdx = 0) => {
    playFrom(sheikhIdx, ayahIndex);
  }, [playFrom, ayahIndex]);

  const stop = useCallback(() => {
    cancelledRef.current = true;
    stopAudio();
    setState('idle');
    setAyahIndex(0);
  }, [stopAudio]);

  const pause = useCallback(() => {
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      setState('paused');
    }
  }, []);

  const resume = useCallback(() => {
    if (audioRef.current && audioRef.current.paused) {
      audioRef.current.play().catch(() => {});
      setState('reciting');
    }
  }, []);

  const seekTo = useCallback((sec: number) => {
    if (audioRef.current && Number.isFinite(sec)) {
      audioRef.current.currentTime = Math.max(0, Math.min(sec, audioRef.current.duration || 0));
      setProgress((p) => ({ ...p, current: audioRef.current?.currentTime || 0 }));
    }
  }, []);

  const jumpToAyah = useCallback((idx: number) => {
    const total = pageContent?.ayahs?.length || 1;
    const clamped = Math.max(0, Math.min(idx, total - 1));
    setAyahIndex(clamped);
    if (state === 'reciting' || state === 'paused' || state === 'user-turn') {
      playFrom(turnIndex, clamped);
    }
  }, [pageContent, state, turnIndex, playFrom]);

  const completeUserTurn = useCallback(() => {
    if (typeof (window as any).__hawliyaNextTurn === 'function') {
      (window as any).__hawliyaNextTurn();
      (window as any).__hawliyaNextTurn = null;
    }
  }, []);

  const changeSurah = useCallback((newId: number) => {
    cancelledRef.current = true;
    stopAudio();
    const s = SURAHS.find((x) => x.id === newId) ?? SURAHS[0];
    setSurahId(s.id);
    setAyahIndex(0);
    setState('idle');
    fetchPage(s.id).then((c) => setPageContent(c)).catch(() => {});
  }, [stopAudio]);

  useEffect(() => {
    fetchPage(surahId).then((c) => setPageContent(c)).catch(() => {});
  }, [surahId]);

  useEffect(() => () => {
    cancelledRef.current = true;
    stopAudio();
  }, [stopAudio]);

  return {
    state,
    surah,
    surahId,
    setSurahId: changeSurah,
    hafizMode,
    setHafizMode,
    turnIndex,
    page: 1,
    setPage: (_p: number) => {},
    pageContent,
    ayahIndex,
    jumpToAyah,
    progress,
    seekTo,
    currentParticipant,
    error,
    start,
    stop,
    pause,
    resume,
    completeUserTurn,
  };
}