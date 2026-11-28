'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { KisanDecisionLandingOption1 } from '@/components/landing/KisanDecisionLandingOption1';
import { LanguageSelectorModal } from '@/components/LanguageSelectorModal';
import { useKisanAssistant } from '@/lib/hooks/use-kisan-assistant';

export default function Home() {
  const router = useRouter();
  const {
    speechLang,
    surfaceState,
    isLanguageModalOpen,
    setIsLanguageModalOpen,
    isAudioPaused,
    processTranscript,
    handleToggleMic,
    handleReplaySpeech,
    handlePauseSpeaking,
    handleResumeSpeaking,
    handleLanguageChange,
  } = useKisanAssistant();

  const handleNavigateTab = (tab: string) => {
    if (tab === 'dashboard') {
      router.push('/dashboard');
    }
  };

  return (
    <>
      <KisanDecisionLandingOption1
        surfaceState={surfaceState}
        onToggleMic={handleToggleMic}
        onSelectPrompt={(prompt) => processTranscript(prompt, true)}
        onReplaySpeech={handleReplaySpeech}
        onPauseSpeech={handlePauseSpeaking}
        onResumeSpeech={handleResumeSpeaking}
        isAudioPaused={isAudioPaused}
        onOpenLanguageModal={() => setIsLanguageModalOpen(true)}
        onNavigateTab={handleNavigateTab}
        activeLanguage={speechLang}
      />

      {/* Language Selector Modal */}
      {isLanguageModalOpen && (
        <LanguageSelectorModal
          currentLanguageCode={speechLang}
          onSelectLanguage={(langMeta) => {
            handleLanguageChange(langMeta.code);
            setIsLanguageModalOpen(false);
          }}
          onClose={() => setIsLanguageModalOpen(false)}
        />
      )}
    </>
  );
}
