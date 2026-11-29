'use client';

import React, { useState, useEffect, useRef } from 'react';
import { KisanDecisionDashboardRedesign } from '@/components/farmer/KisanDecisionDashboardRedesign';
import { DashboardModals } from '@/components/farmer/dashboard/DashboardModals';
import { useFarmerLocation } from '@/lib/hooks/use-farmer-location';
import { VoiceController } from '@/lib/speech';
import { useRouter } from 'next/navigation';
import { getInitialDashboardSurfaceState, persistDashboardStorage, initDashboardOnMount } from './dashboard-state';
import { normalizeLangCode, getTranslations } from '@/lib/i18n';

export default function DashboardPage() {
  const router = useRouter();
  const [speechLang, setSpeechLang] = useState<string>(() => (typeof window !== 'undefined' ? localStorage.getItem('kisan_speech_lang') || 'hi-IN' : 'hi-IN'));
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const location = useFarmerLocation('');
  const [surfaceState, setSurfaceState] = useState(getInitialDashboardSurfaceState);

  const voiceControllerRef = useRef<VoiceController | null>(null);
  const activeTranscriptRef = useRef('');
  const silenceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const maxSilenceTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    voiceControllerRef.current = new VoiceController();
    initDashboardOnMount(
      voiceControllerRef.current,
      setSpeechLang,
      setSurfaceState,
      (text, auto, code, lang, city) => processTranscript(text, auto, code, lang, city)
    );

    return () => {
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      if (maxSilenceTimeoutRef.current) clearTimeout(maxSilenceTimeoutRef.current);
      voiceControllerRef.current?.stopListening();
      voiceControllerRef.current?.stopSpeaking();
    };
  }, []);

  const processTranscript = async (
    text: string,
    autoSpeak: boolean = false,
    langCodeOverride?: string,
    speechLangOverride?: string,
    cityOverride?: string
  ) => {
    const queryText = text?.trim() || activeTranscriptRef.current?.trim();
    if (!queryText) return;

    const currentLangCode = langCodeOverride || normalizeLangCode(speechLang);
    const currentSpeechLang = speechLangOverride || speechLang;
    const activeCity = cityOverride || location.city || (typeof window !== 'undefined' ? localStorage.getItem('kisan_farmer_city') : null) || surfaceState.farmerState?.district || 'Navsari';

    try {
      const res = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript: queryText,
          previousState: surfaceState.farmerState,
          lang: currentLangCode,
          city: activeCity,
        }),
      });

      const data = await res.json();
      if (data.success) {
        const resolvedDistrict = data.farmerState?.district || activeCity;
        setSurfaceState((p) => ({
          ...p,
          phase: 'RESULTS',
          activeLanguage: currentLangCode,
          transcript: queryText,
          farmerState: { ...data.farmerState, rawTranscript: queryText, district: resolvedDistrict },
          channelResults: data.channelResults,
          storageBreakEven: data.storageBreakEven,
          agentSpeechText: data.voiceNarration,
        }));

        persistDashboardStorage(data, queryText, currentSpeechLang, resolvedDistrict);

        if (autoSpeak && voiceControllerRef.current && data.voiceNarration) {
          voiceControllerRef.current.speak(
            data.voiceNarration,
            currentSpeechLang,
            () => setSurfaceState((p) => ({ ...p, isSpeaking: true })),
            () => setSurfaceState((p) => ({ ...p, isSpeaking: false }))
          );
        }
      }
    } catch (err) {
      console.warn('Agent decision pipeline error:', err);
    }
  };

  const handleToggleMic = () => {
    const vc = voiceControllerRef.current;
    if (!vc) return;

    if (silenceTimerRef.current) {
      clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    if (maxSilenceTimeoutRef.current) {
      clearTimeout(maxSilenceTimeoutRef.current);
      maxSilenceTimeoutRef.current = null;
    }

    if (surfaceState.isListening) {
      vc.stopListening();
      setSurfaceState((p) => ({ ...p, isListening: false }));
      if (activeTranscriptRef.current?.trim()) {
        processTranscript(activeTranscriptRef.current.trim(), true);
      }
    } else {
      vc.stopSpeaking();
      activeTranscriptRef.current = '';
      setSurfaceState((p) => ({
        ...p,
        isListening: true,
        isSpeaking: false,
        sttStatus: { state: 'recording', message: 'Listening...' },
      }));

      maxSilenceTimeoutRef.current = setTimeout(() => {
        if (!activeTranscriptRef.current?.trim()) {
          vc.stopListening();
          setSurfaceState((p) => ({ ...p, isListening: false }));
        }
      }, 12000);

      vc.startListening({
        lang: speechLang,
        onStatusChange: (status, message, provider) => {
          setSurfaceState((p) => ({ ...p, sttStatus: { state: status, message: message || '', provider } }));
        },
        onResult: (transcriptText) => {
          if (!transcriptText?.trim()) return;
          activeTranscriptRef.current = transcriptText.trim();
          setSurfaceState((p) => ({ ...p, transcript: transcriptText.trim() }));

          if (maxSilenceTimeoutRef.current) {
            clearTimeout(maxSilenceTimeoutRef.current);
            maxSilenceTimeoutRef.current = null;
          }

          if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
          silenceTimerRef.current = setTimeout(() => {
            if (activeTranscriptRef.current?.trim()) {
              vc.stopListening();
              setSurfaceState((p) => ({ ...p, isListening: false }));
              processTranscript(activeTranscriptRef.current.trim(), true);
            }
          }, 2800);
        },
        onError: (err) => {
          console.warn('Dashboard voice error:', err);
          setSurfaceState((p) => ({ ...p, isListening: false }));
        },
        onEnd: () => {
          setSurfaceState((p) => ({ ...p, isListening: false }));
        },
      });
    }
  };

  const handleReplaySpeech = () => {
    const vc = voiceControllerRef.current;
    if (!surfaceState.agentSpeechText || !vc) return;
    if (surfaceState.isSpeaking) {
      vc.stopSpeaking();
      setSurfaceState((p) => ({ ...p, isSpeaking: false }));
      return;
    }
    vc.speak(surfaceState.agentSpeechText, speechLang,
      () => setSurfaceState((p) => ({ ...p, isSpeaking: true })),
      () => setSurfaceState((p) => ({ ...p, isSpeaking: false }))
    );
  };

  const handleLanguageChange = (newLang: string) => {
    setSpeechLang(newLang);
    if (typeof window !== 'undefined') localStorage.setItem('kisan_speech_lang', newLang);
    const newLangCode = normalizeLangCode(newLang);
    const t = getTranslations(newLangCode);
    setSurfaceState((p) => ({ ...p, activeLanguage: newLangCode, transcript: t.defaultFarmerQuery }));
    processTranscript(t.defaultFarmerQuery, false, newLangCode, newLang);
  };

  const activeLangCode = normalizeLangCode(speechLang);

  return (
    <div className="min-h-screen bg-[#FBFBFA] text-[#222222] flex flex-col font-sans">
      <KisanDecisionDashboardRedesign
        surfaceState={surfaceState}
        farmerState={surfaceState.farmerState}
        onNavigateTab={(t) => (t === 'dashboard' ? null : router.push('/'))}
        onEditHarvest={() => setIsEditModalOpen(true)}
        activeLanguage={speechLang}
        onOpenLanguageModal={() => setIsLanguageModalOpen(true)}
        activeTab="dashboard"
        isListening={surfaceState.isListening}
        isSpeaking={surfaceState.isSpeaking}
        onToggleMic={handleToggleMic}
        onReplaySpeech={handleReplaySpeech}
        farmerCity={location.city}
        farmerStateName={location.stateName}
        onOpenCityModal={() => location.setIsModalOpen(true)}
      />

      <DashboardModals
        isEditModalOpen={isEditModalOpen}
        farmerState={surfaceState.farmerState}
        onSaveHarvest={(updated) => {
          setSurfaceState((p) => ({ ...p, farmerState: updated }));
          if (updated.district) location.setManualLocation(updated.district);
          processTranscript(`मेरे पास ${updated.quantityQuintals} क्विंटल ${updated.cropName} है लोकल व्यापारी ${updated.localOfferPerQuintal} दे रहा है`, false, undefined, undefined, updated.district);
          setIsEditModalOpen(false);
        }}
        onCloseEditModal={() => setIsEditModalOpen(false)}
        activeLangCode={activeLangCode}
        isLanguageModalOpen={isLanguageModalOpen}
        speechLang={speechLang}
        onSelectLanguage={(code) => {
          handleLanguageChange(code);
          setIsLanguageModalOpen(false);
        }}
        onCloseLanguageModal={() => setIsLanguageModalOpen(false)}
        isCityModalOpen={location.isModalOpen}
        currentCity={location.city}
        currentState={location.stateName}
        locationStatus={location.status}
        locationError={location.errorMessage}
        onSelectCity={(newCity, newState) => {
          location.setManualLocation(newCity, newState);
          location.setIsModalOpen(false);
          processTranscript(surfaceState.transcript || 'मेरे पास 6 क्विंटल भिंडी है', false, undefined, undefined, newCity);
        }}
        onRequestGps={location.requestBrowserLocation}
        onCloseCityModal={() => location.setIsModalOpen(false)}
      />
    </div>
  );
}
