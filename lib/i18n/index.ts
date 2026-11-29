import { TranslationDictionary } from './types';
import { coreTranslations } from './core-dictionaries';
import { southTranslations } from './south-dictionaries';
import { northTranslations } from './north-dictionaries';
import { eastTranslations } from './east-dictionaries';

export * from './types';

// Merged registry of all 22 scheduled Indian languages + English
export const allTranslations: Record<string, TranslationDictionary> = {
  ...coreTranslations,
  ...southTranslations,
  ...northTranslations,
  ...eastTranslations,
};

/**
 * Normalizes input language code to base 2/3 letter code.
 * e.g., 'hi-IN' -> 'hi', 'gu' -> 'gu', 'ur-PK' -> 'ur'
 */
export function normalizeLangCode(langCode?: string | null): string {
  if (!langCode) return 'hi';
  const clean = langCode.trim().toLowerCase();
  const base = clean.split(/[-_]/)[0];
  if (allTranslations[base]) return base;
  if (allTranslations[clean]) return clean;
  return 'hi';
}

/**
 * Returns complete translation dictionary for any supported language.
 * Falls back gracefully to Hindi ('hi') if code not found.
 */
export function getTranslations(langCode?: string | null): TranslationDictionary {
  const norm = normalizeLangCode(langCode);
  return allTranslations[norm] || allTranslations['hi'];
}

/**
 * Returns text direction ('ltr' or 'rtl') for a language code.
 */
export function getLangDirection(langCode?: string | null): 'ltr' | 'rtl' {
  const t = getTranslations(langCode);
  return t.direction || 'ltr';
}

/**
 * Checks if a language requires Right-To-Left layout.
 */
export function isRTL(langCode?: string | null): boolean {
  return getLangDirection(langCode) === 'rtl';
}
