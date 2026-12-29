import type { AyahOnPage, PageContent } from '../types';

const API_BASE = 'https://' + 'api.alquran.cloud/v1';
const AUDIO_CDN = 'https://' + 'cdn.islamic.network/quran/audio/128';
const ALZAIN_CDN = 'https://' + 'https://everyayah.com';

const surahCache = new Map<number, PageContent>();

const pad3 = (n: number) => String(n).padStart(3, '0');

export function audioUrl(
  edition: string,
  globalAyahNumber: number,
  surahId?: number,
  ayahInSurah?: number
): string {
  if (edition === 'alzain' && surahId && ayahInSurah) {
    return ALZAIN_CDN + '/' + pad3(surahId) + pad3(ayahInSurah) + '.mp3';
  }
  return AUDIO_CDN + '/' + edition + '/' + globalAyahNumber + '.mp3';
}

export async function fetchPage(
  surahId: number,
  _startPage?: number,
  _offset?: number
): Promise<PageContent> {
  if (surahCache.has(surahId)) {
    return surahCache.get(surahId)!;
  }

  const storageKey = 'hawliya_surah_v1_' + surahId;
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      const parsed = JSON.parse(saved) as PageContent;
      if (parsed?.ayahs?.length) {
        surahCache.set(surahId, parsed);
        return parsed;
      }
    }
  } catch {}

  const res = await fetch(API_BASE + '/surah/' + surahId + '/quran-uthmani');
  if (!res.ok) throw new Error('تعذر تحميل السورة');
  const json = await res.json();
  const data = json.data;

  const ayahs: AyahOnPage[] = (data.ayahs || []).map((a: any) => ({
    number: a.number,
    text: a.text,
    numberInSurah: a.numberInSurah,
    page: a.page || 1,
  }));

  const content: PageContent = {
    pageNumber: 1,
    surahNumber: surahId,
    surahName: data.name,
    ayahs,
  };

  surahCache.set(surahId, content);
  try {
    localStorage.setItem(storageKey, JSON.stringify(content));
  } catch {}

  return content;
}

export function preloadAudio(url: string): void {
  if (!url || typeof window === 'undefined') return;
  try {
    const a = new Audio();
    a.preload = 'auto';
    a.src = url;
  } catch {}
}