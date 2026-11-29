/**
 * Unified Multilingual Translations for Kisan Decision Dashboard
 * Supports all 22 Eighth Schedule Indian languages + English
 */

import { getTranslations } from '@/lib/i18n';

export function getDashboardTranslations(langCode: string) {
  const t = getTranslations(langCode);

  return {
    ...t,
    suratMandi: t.code.startsWith('gu') ? 'સુરત એપીએમસી મંડી' : 'Surat APMC Mandi',
    navsariMandi: t.code.startsWith('gu') ? 'નવસારી એપીએમસી મંડી' : 'Navsari APMC Mandi',
    disclaimer: t.code.startsWith('gu')
      ? 'ભાવો માત્ર સંદર્ભ માટે છે. કૃપા કરીને વેચતા પહેલા મંડી સાથે ચકાસો.'
      : t.code.startsWith('en')
      ? 'Prices are for reference only. Please verify with the mandi before selling.'
      : 'भाव केवल संदर्भ के लिए हैं। कृपया बेचने से पहले मंडी से पुष्टि करें।',
  };
}
