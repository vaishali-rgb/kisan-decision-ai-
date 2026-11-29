import { getTranslations } from '@/lib/i18n';

export function getLandingTranslations(langCode: string, isListening: boolean) {
  const t = getTranslations(langCode);

  return {
    ...t,
    subtitle: t.heroSubtitle,
    tapToSpeak: isListening ? t.listeningPrompt : t.tapToSpeak,
    languagesText: '22 Indian Languages + English',
    inputPlaceholder: t.searchPlaceholder,
    modalTitle: t.agentAdviceLabel,
    viewInDashboard: `${t.viewBreakdown} →`,
  };
}
