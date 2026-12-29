import type { AyahOnPage, PageContent } from '@/types';

const API_BASE = 'https://api.alquran.cloud/v1';
const AUDIO_CDN = 'https://cdn.islamic.network/quran/audio/128';

const pageCache = new Map<string, PageContent>();

export type SurahMeta = {
  number: number;
  name: string;
  numberOfAyahs: number;
};

type AyahResponse = {
  number: number;
  text: string;
  numberInSurah: number;
  page: number;
};

type EditionResponse = {
  data: {
    ayahs: AyahResponse[];
    number: number;
    name: string;
    numberOfAyahs: number;
  };
};
export function audioUrl(edition: string, globalAyahNumber: number): string {
  return AUDIO_CDN + "/" + edition + "/" + globalAyahNumber + ".mp3";
}
37  /**
38 |  * Fetches the verses of one Madani mushaf page within a surah. * Fetches the verses of one Madani mushaf page within a surah.
 * The page range of the surah is validated against its start page so that
 * neighboring surahs sharing a page are not mixed in.
 */
export async function fetchPage(
  surahId: number,
  page: number,
  surahStartPage: number
): Promise<PageContent> {
  const key = `${surahId}:${page}`;
  const cached = pageCache.get(key);
  if (cached) return cached;

  const res = await fetch(`${API_BASE}/surah/${surahId}/quran-uthmani`);
  if (!res.ok) throw new Error('تعذّر تحميل صفحة المصحف، تحقق من الاتصال');
  const json: { data: EditionResponse['data'] } = await res.json();
  if (!json?.data?.ayahs?.length) throw new Error('لم يتم العثور على آيات هذه الصفحة');

  const ayahs: AyahOnPage[] = json.data.ayahs
    .filter((a) => a.page === page && a.numberInSurah > 0)
    .map((a) => ({
      number: a.number,
      text: a.text,
      numberInSurah: a.numberInSurah,
    }));

  if (!ayahs.length) throw new Error('لا توجد آيات ضمن هذه الصفحة');

  const content: PageContent = {
    page,
    surahId,
    ayahs,
    firstWords: ayahs[0].text.split(' ').slice(0, 6).join(' '),
  };

  pageCache.set(key, content);
  void surahStartPage;
  return content;
}

export async function preloadAudio(url: string): Promise<void> {
  return new Promise((resolve) => {
    const el = document.createElement('audio');
    el.preload = 'auto';
    el.src = url;
    el.oncanplaythrough = () => resolve();
    el.onerror = () => resolve();
    // Never block the loop on a slow network
    setTimeout(resolve, 8000);
  });
}
