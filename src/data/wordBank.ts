import type { CategoryId, Language } from './i18n';
import { WORDS_FA_RAW } from './wordsFa';
import { WORDS_AR_RAW } from './wordsAr';

export const CATEGORY_ORDER: CategoryId[] = [
  'places',
  'humor',
  'food',
  'jobs',
  'animals',
  'objects',
  'sports',
  'movies',
  'tech',
  'nature',
];

const STORAGE_KEY_PREFIX = 'spyfall_used_words_v1_';

function parseWords(raw: string): string[] {
  return raw
    .split('|')
    .map((w) => w.trim())
    .filter(Boolean);
}

export const WORD_BANK: Record<Language, Record<CategoryId, string[]>> = {
  fa: {
    places: parseWords(WORDS_FA_RAW.places),
    humor: parseWords(WORDS_FA_RAW.humor),
    food: parseWords(WORDS_FA_RAW.food),
    jobs: parseWords(WORDS_FA_RAW.jobs),
    animals: parseWords(WORDS_FA_RAW.animals),
    objects: parseWords(WORDS_FA_RAW.objects),
    sports: parseWords(WORDS_FA_RAW.sports),
    movies: parseWords(WORDS_FA_RAW.movies),
    tech: parseWords(WORDS_FA_RAW.tech),
    nature: parseWords(WORDS_FA_RAW.nature),
  },
  ar: {
    places: parseWords(WORDS_AR_RAW.places),
    humor: parseWords(WORDS_AR_RAW.humor),
    food: parseWords(WORDS_AR_RAW.food),
    jobs: parseWords(WORDS_AR_RAW.jobs),
    animals: parseWords(WORDS_AR_RAW.animals),
    objects: parseWords(WORDS_AR_RAW.objects),
    sports: parseWords(WORDS_AR_RAW.sports),
    movies: parseWords(WORDS_AR_RAW.movies),
    tech: parseWords(WORDS_AR_RAW.tech),
    nature: parseWords(WORDS_AR_RAW.nature),
  },
};

export interface UsedWordsMap {
  [categoryId: string]: string[];
}

export function getUsedWordsMap(lang: Language): UsedWordsMap {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY_PREFIX}${lang}`);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

function saveUsedWordsMap(lang: Language, map: UsedWordsMap): void {
  try {
    localStorage.setItem(`${STORAGE_KEY_PREFIX}${lang}`, JSON.stringify(map));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function getRemainingCount(lang: Language, category: CategoryId, usedMap: UsedWordsMap): number {
  const total = WORD_BANK[lang][category].length;
  const usedSet = new Set(usedMap[category] ?? []);
  return Math.max(0, total - usedSet.size);
}

export function getTotalUsedCount(usedMap: UsedWordsMap): number {
  return Object.values(usedMap).reduce((sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0), 0);
}

export function resetUsedWordsHistory(lang: Language): void {
  try {
    localStorage.removeItem(`${STORAGE_KEY_PREFIX}${lang}`);
  } catch {
    // Ignore safely
  }
}

export interface PickedWordResult {
  category: CategoryId;
  word: string;
  exhaustedAndReset: boolean;
}

export function pickRandomWord(lang: Language, selectedCategories: CategoryId[]): PickedWordResult {
  const usedMap = getUsedWordsMap(lang);
  const candidates: { category: CategoryId; word: string }[] = [];

  for (const cat of selectedCategories) {
    const usedSet = new Set(usedMap[cat] ?? []);
    const words = WORD_BANK[lang][cat];
    for (const w of words) {
      if (!usedSet.has(w)) {
        candidates.push({ category: cat, word: w });
      }
    }
  }

  let exhaustedAndReset = false;

  if (candidates.length === 0) {
    exhaustedAndReset = true;
    for (const cat of selectedCategories) {
      usedMap[cat] = [];
      for (const w of WORD_BANK[lang][cat]) {
        candidates.push({ category: cat, word: w });
      }
    }
  }

  const chosen = candidates[Math.floor(Math.random() * candidates.length)];

  const prevUsed = Array.isArray(usedMap[chosen.category]) ? usedMap[chosen.category] : [];
  if (!prevUsed.includes(chosen.word)) {
    usedMap[chosen.category] = [...prevUsed, chosen.word];
  }
  saveUsedWordsMap(lang, usedMap);

  return {
    category: chosen.category,
    word: chosen.word,
    exhaustedAndReset,
  };
}
