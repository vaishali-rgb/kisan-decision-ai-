'use client';

import React, { useState, useEffect, useRef } from 'react';
import { KisanDecisionDashboardRedesign } from '@/components/farmer/KisanDecisionDashboardRedesign';
import { EditHarvestModal } from '@/components/EditHarvestModal';
import { LanguageSelectorModal } from '@/components/LanguageSelectorModal';
import { A2UISurfaceState, FarmerHarvestState } from '@/lib/agent-state';
import { VoiceController } from '@/lib/speech';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();
  const [speechLang, setSpeechLang] = useState<string>('hi-IN');
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);

  const [surfaceState, setSurfaceState] = useState<A2UISurfaceState>({
    surfaceId: 'kisan-dashboard-surface',
    phase: 'RESULTS',
    activeLanguage: 'hi',
    isListening: false,
    isSpeaking: false,
    transcript: 'मेरे पास 6 क्विंटल भिंडी है लोकल व्यापारी 2550 दे रहा है पैसा आज ही चाहिए',
    agentSpeechText:
      'किसान भाई, हमने हिसाब लगा लिया है। आपके लिए सबसे अच्छा विकल्प नवसारी सब्जी मंडी (खुद की गाड़ी) है। गाड़ी भाड़ा और सारे मंडी खर्च काटने के बाद भी आपको खेत पर बेचने से कुल 742 रुपये ज्यादा मिलेंगे, और पैसा आपके समय पर सुरक्षित मिलेगा। ध्यान रहे, सूरत एपीएमसी मंडी (खुद की गाड़ी) में भाव थोड़ा अधिक है, लेकिन वहां भुगतान में देरी होगी, इसलिए हमने उसे मना किया है।',
    farmerState: {
      cropKey: 'okra',
      cropName: 'Okra (Bhindi)',
      cropNameHi: 'भिंडी (Okra)',
      cropNameGu: 'ભીંડા (Okra)',
      quantityQuintals: 6,
      localOfferPerQuintal: 2550,
      cashDeadlineDays: 0,
      cashDeadlineLabel: 'Today (Immediate Cash)',
      cashDeadlineLabelHi: 'आज ही (अति आवश्यक)',
      cashDeadlineLabelGu: 'આજે જ (તાત્કાલિક રોકડ)',
      district: 'Navsari',
      rawTranscript: 'मेरे पास 6 क्विंटल भिंडी है लोकल व्यापारी 2550 दे रहा है पैसा आज ही चाहिए',
    },
    channelResults: null,
    storageBreakEven: null,
    components: [],
    sttStatus: {
      state: 'idle',
      message: '',
    },
  });

  const voiceControllerRef = useRef<VoiceController | null>(null);

  // Initialize speech and load saved or default agent decision
  useEffect(() => {
    voiceControllerRef.current = new VoiceController();

    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('kisan_farmer_state');
        const savedTranscript = localStorage.getItem('kisan_transcript');
        const autoSpeak = localStorage.getItem('kisan_auto_speak') === 'true';
        if (autoSpeak) {
          localStorage.removeItem('kisan_auto_speak');
        }
        if (saved) {
          const parsed = JSON.parse(saved);
          processTranscript(
            savedTranscript || `मेरे पास ${parsed.quantityQuintals || 6} क्विंटल ${parsed.cropNameHi || 'भिंडी'} है लोकल व्यापारी ${parsed.localOfferPerQuintal || 2550} दे रहा है`,
            autoSpeak
          );
          return;
        }
      } catch (e) {
        console.warn('Error reading localStorage in dashboard:', e);
      }
    }

    processTranscript('मेरे पास 6 क्विंटल भिंडी है लोकल व्यापारी 2550 दे रहा है पैसा आज ही चाहिए', false);

    return () => {
      voiceControllerRef.current?.stopListening();
      voiceControllerRef.current?.stopSpeaking();
    };
  }, []);

  const processTranscript = async (
    text: string,
    autoSpeak: boolean = false,
    langCodeOverride?: 'hi' | 'en' | 'gu',
    speechLangOverride?: string
  ) => {
    const queryText = text?.trim();
    if (!queryText) return;

    const currentLangCode =
      langCodeOverride ||
      (speechLang === 'gu-IN' ? 'gu' : speechLang === 'en-IN' ? 'en' : 'hi');
    const currentSpeechLang = speechLangOverride || speechLang;

    try {
      const res = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript: queryText,
          previousState: surfaceState.farmerState,
          lang: currentLangCode,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSurfaceState((prev) => ({
          ...prev,
          phase: 'RESULTS',
          activeLanguage: currentLangCode,
          transcript: queryText,
          farmerState: {
            ...data.farmerState,
            rawTranscript: queryText,
          },
          channelResults: data.channelResults,
          storageBreakEven: data.storageBreakEven,
          agentSpeechText: data.voiceNarration,
        }));

        if (autoSpeak && voiceControllerRef.current && data.voiceNarration) {
          voiceControllerRef.current.speak(data.voiceNarration, currentSpeechLang);
        }
      }
    } catch (err) {
      console.warn('Agent decision pipeline error:', err);
    }
  };

  const handleLanguageChange = (newLang: string) => {
    setSpeechLang(newLang);
    const newLangCode = newLang.startsWith('gu') ? 'gu' : newLang.startsWith('en') ? 'en' : 'hi';
    setSurfaceState((p) => ({
      ...p,
      activeLanguage: newLangCode,
    }));
    processTranscript(
      surfaceState.transcript || 'मेरे पास 6 क्विंटल भिंडी है लोकल व्यापारी 2550 दे रहा है पैसा आज ही चाहिए',
      false,
      newLangCode,
      newLang
    );
  };

  const handleNavigateTab = (tab: string) => {
    if (tab === 'dashboard') {
      return; // Already on dashboard
    }
    if (tab === 'home' || tab === 'landing') {
      router.push('/');
      return;
    }
    router.push('/');
  };

  const activeLangCode = speechLang.startsWith('gu') ? 'gu' : speechLang.startsWith('en') ? 'en' : 'hi';

  return (
    <div className="min-h-screen bg-[#FBFBFA] text-[#222222] flex flex-col font-sans">
      <KisanDecisionDashboardRedesign
        surfaceState={surfaceState}
        farmerState={surfaceState.farmerState}
        onNavigateTab={handleNavigateTab}
        onEditHarvest={() => setIsEditModalOpen(true)}
        activeLanguage={speechLang}
        onOpenLanguageModal={() => setIsLanguageModalOpen(true)}
        activeTab="dashboard"
      />

      {/* Edit Harvest Details Modal */}
      {isEditModalOpen && surfaceState.farmerState && (
        <EditHarvestModal
          initialState={surfaceState.farmerState}
          onSave={(updated) => {
            setSurfaceState((p) => ({ ...p, farmerState: updated }));
            processTranscript(
              `मेरे पास ${updated.quantityQuintals} क्विंटल ${updated.cropName} है लोकल व्यापारी ${updated.localOfferPerQuintal} दे रहा है`,
              false
            );
            setIsEditModalOpen(false);
          }}
          onClose={() => setIsEditModalOpen(false)}
          activeLanguage={activeLangCode}
        />
      )}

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
    </div>
  );
}
