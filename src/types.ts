export type Participant = {
  id: string;
  name: string;
  short: string;
  isUser: boolean;
  // AlQuran Cloud edition identifier for this reciter's audio
  edition: string;
  hue: string;
};

export type SurahInfo = {
  id: number;
  name: string;
  englishName: string;
  // First Mushaf page of the surah (standard Madani mushaf, 604 pages)
  startPage: number;
  ayahCount: number;
};

export type AyahOnPage = {
  number: number;
  text: string;
  numberInSurah: number;
};

export type PageContent = {
  page: number;
  surahId: number;
  ayahs: AyahOnPage[];
  firstWords: string;
};
