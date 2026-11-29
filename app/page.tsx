'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { KisanDecisionLandingOption1 } from '@/components/landing/KisanDecisionLandingOption1';
import { LanguageSelectorModal } from '@/components/LanguageSelectorModal';
import { CitySelectorModal } from '@/components/farmer/CitySelectorModal';
import { useKisanAssistant } from '@/lib/hooks/use-kisan-assistant';
import { useFarmerLocation } from '@/lib/hooks/use-farmer-location';

export default function Home() {
  const router = useRouter();
  const location = useFarmerLocation('Navsari');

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
  } = useKisanAssistant({
    onNavigate: (path) => router.push(path),
  });

  const handleNavigateTab = (tab: string) => {
    if (tab === 'dashboard') {
      router.push('/dashboard');
    }
  };

  const handleSelectPrompt = (prompt: string) => {
    processTranscript(prompt, true, undefined, undefined, true);
  };

  const activeLangCode = (speechLang.startsWith('gu') ? 'gu' : speechLang.startsWith('en') ? 'en' : 'hi') as 'hi' | 'gu' | 'en';

  // Ensure district is updated with detected or selected city
  const mergedSurfaceState = {
    ...surfaceState,
    farmerState: surfaceState.farmerState
      ? { ...surfaceState.farmerState, district: location.city || surfaceState.farmerState.district }
      : surfaceState.farmerState,
  };

  return (
    <>
      <KisanDecisionLandingOption1
        surfaceState={mergedSurfaceState}
        onToggleMic={handleToggleMic}
        onSelectPrompt={handleSelectPrompt}
        onReplaySpeech={handleReplaySpeech}
        onPauseSpeech={handlePauseSpeaking}
        onResumeSpeech={handleResumeSpeaking}
        isAudioPaused={isAudioPaused}
        onOpenLanguageModal={() => setIsLanguageModalOpen(true)}
        onNavigateTab={handleNavigateTab}
        activeLanguage={speechLang}
        onChangeLocation={() => location.setIsModalOpen(true)}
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

      {/* City Selector Modal */}
      {location.isModalOpen && (
        <CitySelectorModal
          currentCity={location.city}
          currentState={location.stateName}
          status={location.status}
          errorMessage={location.errorMessage}
          onSelectCity={(newCity, newState) => {
            location.setManualLocation(newCity, newState);
            location.setIsModalOpen(false);
            processTranscript(
              surfaceState.transcript || 'मेरे पास 6 क्विंटल भिंडी है',
              false,
              undefined,
              undefined,
              false,
              newCity
            );
          }}
          onRequestGps={location.requestBrowserLocation}
          onClose={() => location.setIsModalOpen(false)}
          langCode={activeLangCode}
        />
      )}
    </>
  );
}
