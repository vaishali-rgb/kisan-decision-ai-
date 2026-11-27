'use client';

import React, { useState, useEffect, useRef } from 'react';
import { A2UISurfaceState, FarmerHarvestState } from '@/lib/agent-state';
import { VoiceController } from '@/lib/speech';
import { MeadowLandingView } from '@/components/MeadowLandingView';
import { MarketDecisionDashboard } from '@/components/MarketDecisionDashboard';
import { EditHarvestModal } from '@/components/EditHarvestModal';
import { LanguageSelectorModal } from '@/components/LanguageSelectorModal';
import { getLanguageByCode } from '@/lib/languages';

export default function Home() {
  const [speechLang, setSpeechLang] = useState<string>('hi-IN');
  const [activeView, setActiveView] = useState<'landing' | 'dashboard'>('landing');
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState<boolean>(false);

  const [surfaceState, setSurfaceState] = useState<A2UISurfaceState>({
    surfaceId: 'kisan-main-surface',
    phase: 'WELCOME',
    activeLanguage: 'hi',
    isListening: false,
    isSpeaking: false,
    transcript: '',
    agentSpeechText:
      'नमस्ते किसान भाई! अपनी फसल के बारे में बोलकर बताएं—जैसे आपके पास कितनी फसल है और लोकल व्यापारी क्या भाव दे रहा है?',
    farmerState: null,
    channelResults: null,
    storageBreakEven: null,
    components: [],
  });

  const voiceControllerRef = useRef<VoiceController | null>(null);
  const activeTranscriptRef = useRef<string>('');

  // Initialize Speech Controller and pre-load Okra Primary Demo Case on mount
  useEffect(() => {
    voiceControllerRef.current = new VoiceController();
    // Pre-populate with Okra primary demo scenario on initial load
    processTranscript('मेरे पास 6 क्विंटल भिंडी है लोकल व्यापारी 2550 दे रहा है पैसा आज ही चाहिए', false);
    return () => {
      voiceControllerRef.current?.stopListening();
      voiceControllerRef.current?.stopSpeaking();
    };
  }, []);

  // Process text prompt through the Agent Decision Pipeline
  const processTranscript = async (text: string, autoSpeak: boolean = true) => {
    const queryText = text?.trim() || activeTranscriptRef.current?.trim();
    if (!queryText) return;

    // Transition to thinking phase
    setSurfaceState((prev) => ({
      ...prev,
      phase: 'THINKING',
      isListening: false,
      transcript: queryText,
    }));

    const currentLangCode = speechLang === 'gu-IN' ? 'gu' : speechLang === 'en-IN' ? 'en' : 'hi';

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
        // Extract declarative A2UI Component Nodes from the agent's A2UI protocol message stream
        const updateComponentsMsg = data.a2uiMessages?.find((m: any) => 'updateComponents' in m);
        const a2uiNodes = updateComponentsMsg?.updateComponents?.components || [];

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
          components: a2uiNodes,
        }));

        if (autoSpeak && voiceControllerRef.current && data.voiceNarration) {
          voiceControllerRef.current.speak(
            data.voiceNarration,
            speechLang,
            () => setSurfaceState((prev) => ({ ...prev, isSpeaking: true })),
            () => setSurfaceState((prev) => ({ ...prev, isSpeaking: false }))
          );
        }
      } else {
        throw new Error(data.error);
      }
    } catch (err: any) {
      console.error('Error contacting agent:', err);
      const fallbackMsg =
        currentLangCode === 'gu'
          ? 'ક્ષમા કરશો, અવાજ સમજવામાં સમસ્યા આવી. કૃપા કરીને ફરીથી બોલો.'
          : currentLangCode === 'en'
          ? 'Sorry, could not understand your voice. Please speak again.'
          : 'क्षमा करें, आवाज़ समझने में समस्या हुई। कृपया दोबारा बोलें।';
      setSurfaceState((prev) => ({
        ...prev,
        phase: 'WELCOME',
        agentSpeechText: fallbackMsg,
      }));
    }
  };

  // Farmer transitions from Landing Page to Dashboard Page
  const handleViewDashboard = () => {
    setActiveView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (voiceControllerRef.current && surfaceState.agentSpeechText) {
      voiceControllerRef.current.speak(
        surfaceState.agentSpeechText,
        speechLang,
        () => setSurfaceState((prev) => ({ ...prev, isSpeaking: true })),
        () => setSurfaceState((prev) => ({ ...prev, isSpeaking: false }))
      );
    }
  };

  // Farmer transitions from Dashboard Page back to Landing Page
  const handleBackToLanding = () => {
    setActiveView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle multilingual switch with seamless recalculation across all 22 languages
  const handleLanguageChange = (newLang: string) => {
    setSpeechLang(newLang);
    const meta = getLanguageByCode(newLang);
    const newLangCode: 'hi' | 'en' | 'gu' = meta.shortCode === 'gu' ? 'gu' : meta.shortCode === 'en' ? 'en' : 'hi';
    setSurfaceState((p) => ({ ...p, activeLanguage: newLangCode }));

    const currentQuery =
      surfaceState.transcript ||
      (newLangCode === 'gu'
        ? 'મારી પાસે 6 ક્વિન્ટલ ભીંડા છે, સ્થાનિક વેપારી 2550 આપે છે, આજે જ પૈસા જોઈએ'
        : newLangCode === 'en'
        ? 'I have 6 quintals of okra, local offer is 2550, need cash today'
        : 'मेरे पास 6 क्विंटल भिंडी है, लोकल व्यापारी 2550 दे रहा है, पैसा आज ही चाहिए');

    fetch('/api/agent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        transcript: currentQuery,
        previousState: surfaceState.farmerState,
        lang: newLangCode,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          const updateComponentsMsg = data.a2uiMessages?.find((m: any) => 'updateComponents' in m);
          const a2uiNodes = updateComponentsMsg?.updateComponents?.components || [];
          setSurfaceState((prev) => ({
            ...prev,
            activeLanguage: newLangCode,
            farmerState: {
              ...data.farmerState,
              rawTranscript: currentQuery,
            },
            channelResults: data.channelResults,
            storageBreakEven: data.storageBreakEven,
            agentSpeechText: data.voiceNarration,
            components: a2uiNodes,
          }));
        }
      })
      .catch((err) => console.warn('Language switch refresh error:', err));
  };

  // Farmer edits details via modal
  const handleSaveHarvest = async (updatedState: FarmerHarvestState) => {
    setIsEditModalOpen(false);
    setSurfaceState((prev) => ({
      ...prev,
      farmerState: updatedState,
      phase: 'THINKING',
    }));

    const currentLangCode = speechLang === 'gu-IN' ? 'gu' : speechLang === 'en-IN' ? 'en' : 'hi';
    try {
      const res = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript: `${updatedState.cropName} ${updatedState.quantityQuintals} quintal local offer ${updatedState.localOfferPerQuintal}`,
          previousState: updatedState,
          lang: currentLangCode,
        }),
      });

      const data = await res.json();
      if (data.success) {
        const updateComponentsMsg = data.a2uiMessages?.find((m: any) => 'updateComponents' in m);
        const a2uiNodes = updateComponentsMsg?.updateComponents?.components || [];

        setSurfaceState((prev) => ({
          ...prev,
          phase: 'RESULTS',
          farmerState: {
            ...data.farmerState,
            rawTranscript: updatedState.rawTranscript || prev.transcript,
          },
          channelResults: data.channelResults,
          storageBreakEven: data.storageBreakEven,
          agentSpeechText: data.voiceNarration,
          components: a2uiNodes,
        }));
      }
    } catch (e) {
      console.error('Error recalculating updated harvest:', e);
    }
  };

  // Toggle Mic
  const handleToggleMic = () => {
    const vc = voiceControllerRef.current;
    if (!vc) return;

    if (surfaceState.isListening) {
      vc.stopListening();
      setSurfaceState((prev) => ({ ...prev, isListening: false }));
      const currentText = activeTranscriptRef.current || surfaceState.transcript;
      if (currentText) {
        processTranscript(currentText, true);
      }
    } else {
      vc.stopSpeaking();
      activeTranscriptRef.current = '';
      setSurfaceState((prev) => ({
        ...prev,
        isListening: true,
        transcript: '',
      }));

      vc.startListening({
        lang: speechLang,
        onResult: (transcriptText, isFinal) => {
          activeTranscriptRef.current = transcriptText;
          setSurfaceState((prev) => ({
            ...prev,
            transcript: transcriptText,
          }));
          if (isFinal) {
            vc.stopListening();
            processTranscript(transcriptText, true);
          }
        },
        onError: (err) => {
          console.warn('Voice recognition error:', err);
          setSurfaceState((prev) => ({ ...prev, isListening: false }));
        },
        onEnd: () => {
          setSurfaceState((prev) => ({ ...prev, isListening: false }));
          if (activeTranscriptRef.current && surfaceState.phase === 'LISTENING') {
            processTranscript(activeTranscriptRef.current, true);
          }
        },
      });
    }
  };

  const handleStopListening = () => {
    voiceControllerRef.current?.stopListening();
    setSurfaceState((prev) => ({ ...prev, isListening: false }));
    const currentText = activeTranscriptRef.current || surfaceState.transcript;
    if (currentText) {
      processTranscript(currentText, true);
    }
  };

  const handleReplaySpeech = () => {
    if (!surfaceState.agentSpeechText || !voiceControllerRef.current) return;
    voiceControllerRef.current.speak(
      surfaceState.agentSpeechText,
      speechLang,
      () => setSurfaceState((prev) => ({ ...prev, isSpeaking: true })),
      () => setSurfaceState((prev) => ({ ...prev, isSpeaking: false }))
    );
  };

  const handleReset = () => {
    voiceControllerRef.current?.stopSpeaking();
    voiceControllerRef.current?.stopListening();
    activeTranscriptRef.current = '';
    setIsEditModalOpen(false);

    const resetLangCode = speechLang === 'gu-IN' ? 'gu' : speechLang === 'en-IN' ? 'en' : 'hi';
    const defaultGreeting =
      resetLangCode === 'gu'
        ? 'નમસ્તે ખેડૂત મિત્ર! તમારી પાક વિશે બોલીને જણાવો—જેમ કે તમારી પાસે કેટલો માલ છે અને સ્થાનિક વેપારી શું ભાવ આપે છે?'
        : resetLangCode === 'en'
        ? 'Namaste Kisan brother! Speak and tell us about your harvest—such as which crop you have and what price your local trader is offering.'
        : 'नमस्ते किसान भाई! अपनी फसल के बारे में बोलकर बताएं—जैसे आपके पास कितनी फसल है और लोकल व्यापारी क्या भाव दे रहा है?';

    setSurfaceState({
      surfaceId: 'kisan-main-surface',
      phase: 'WELCOME',
      activeLanguage: resetLangCode,
      isListening: false,
      isSpeaking: false,
      transcript: '',
      agentSpeechText: defaultGreeting,
      farmerState: null,
      channelResults: null,
      storageBreakEven: null,
      components: [],
    });

    setActiveView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeLangCode = speechLang === 'gu-IN' ? 'gu' : speechLang === 'en-IN' ? 'en' : 'hi';

  return (
    <div className="min-h-screen w-full flex flex-col justify-between overflow-x-hidden">
      {/* PAGE 1: MEADOW LANDING PAGE (Aesthetic from Reference Photo) */}
      {activeView === 'landing' && (
        <MeadowLandingView
          surfaceState={surfaceState}
          onToggleMic={handleToggleMic}
          onStopListening={handleStopListening}
          onSelectPrompt={(prompt) => processTranscript(prompt, true)}
          onReplaySpeech={handleReplaySpeech}
          onReset={handleReset}
          onEditHarvest={() => setIsEditModalOpen(true)}
          onViewDashboard={handleViewDashboard}
          speechLang={speechLang}
          onLanguageChange={handleLanguageChange}
          onOpenAllLanguages={() => setIsLanguageModalOpen(true)}
        />
      )}

      {/* PAGE 2: SMART MARKET DECISION DASHBOARD (Dedicated Page as Earlier) */}
      {activeView === 'dashboard' && surfaceState.farmerState && surfaceState.channelResults && (
        <MarketDecisionDashboard
          surfaceState={surfaceState}
          onBackToLanding={handleBackToLanding}
          onEditHarvest={() => setIsEditModalOpen(true)}
          onToggleMic={handleToggleMic}
          onReplaySpeech={handleReplaySpeech}
          onReset={handleReset}
          speechLang={speechLang}
          onLanguageChange={handleLanguageChange}
          onOpenAllLanguages={() => setIsLanguageModalOpen(true)}
        />
      )}

      {/* Edit Harvest Modal Overlay (Available across both pages) */}
      {isEditModalOpen && surfaceState.farmerState && (
        <EditHarvestModal
          initialState={surfaceState.farmerState}
          onSave={handleSaveHarvest}
          onClose={() => setIsEditModalOpen(false)}
          activeLanguage={activeLangCode}
        />
      )}

      {/* 22 Indian Official Languages Selector Modal */}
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
