const STORAGE_KEY = 'hawliya:prefs';

export type Prefs = {
  surahId: number;
  hafizMode: boolean;
};

export function loadPrefs(): Partial<Prefs> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<Prefs>;
  } catch {
    return {};
  }
}

export function savePrefs(prefs: Prefs): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // storage unavailable (private mode) — ignore
  }
}
