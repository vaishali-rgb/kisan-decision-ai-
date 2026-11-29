'use client';

import React, { useState, useEffect, useRef } from 'react';
import { KisanDecisionDashboardRedesign } from '@/components/farmer/KisanDecisionDashboardRedesign';
import { DashboardModals } from '@/components/farmer/dashboard/DashboardModals';
import { useFarmerLocation } from '@/lib/hooks/use-farmer-location';
import { VoiceController } from '@/lib/speech';
import { useRouter } from 'next/navigation';
import { initialDashboardSurfaceState } from './dashboard-state';
import { normalizeLangCode, getTranslations } from '@/lib/i18n';

export default function DashboardPage() {
  const router = useRouter();
  const [speechLang, setSpeechLang] = useState<string>('hi-IN');
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);

  const location = useFarmerLocation('');
  const [surfaceState, setSurfaceState] = useState(initialDashboardSurfaceState);

  const voiceControllerRef = useRef<VoiceController | null>(null);
  const activeTranscriptRef = useRef<string>('');

  useEffect(() => {
    voiceControllerRef.current = new VoiceController();

    const savedLang = typeof window !== 'undefined' ? localStorage.getItem('kisan_speech_lang') : null;
    const curLang = savedLang || 'hi-IN';
    if (savedLang) setSpeechLang(savedLang);
    const curCode = normalizeLangCode(curLang);
    const curT = getTranslations(curCode);
    const savedCity = typeof window !== 'undefined' ? localStorage.getItem('kisan_farmer_city') : null;

    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('kisan_farmer_state');
        const savedTranscript = localStorage.getItem('kisan_transcript');
        const autoSpeak = localStorage.getItem('kisan_auto_speak') === 'true';
        if (autoSpeak) localStorage.removeItem('kisan_auto_speak');
        if (saved) {
          const parsed = JSON.parse(saved);
          const initialCity = savedCity || parsed?.district || 'Navsari';
          processTranscript(savedTranscript || curT.defaultFarmerQuery, autoSpeak, curCode, curLang, initialCity);
          return;
        }
      } catch (e) {
        console.warn('Error reading localStorage:', e);
      }
    }

    processTranscript(curT.defaultFarmerQuery, false, curCode, curLang, savedCity || 'Navsari');

    return () => {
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
        setSurfaceState((prev) => ({
          ...prev,
          phase: 'RESULTS',
          activeLanguage: currentLangCode,
          transcript: queryText,
          farmerState: { ...data.farmerState, rawTranscript: queryText, district: activeCity },
          channelResults: data.channelResults,
          storageBreakEven: data.storageBreakEven,
          agentSpeechText: data.voiceNarration,
        }));

        if (typeof window !== 'undefined' && data.farmerState) {
          localStorage.setItem('kisan_farmer_state', JSON.stringify({ ...data.farmerState, district: activeCity }));
          localStorage.setItem('kisan_transcript', queryText);
        }

        if (autoSpeak && voiceControllerRef.current && data.voiceNarration) {
          voiceControllerRef.current.speak(
            data.voiceNarration,
            currentSpeechLang,
            () => setSurfaceState((prev) => ({ ...prev, isSpeaking: true })),
            () => setSurfaceState((prev) => ({ ...prev, isSpeaking: false }))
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

    if (surfaceState.isListening) {
      vc.stopListening();
      setSurfaceState((prev) => ({ ...prev, isListening: false }));
      if (activeTranscriptRef.current?.trim()) {
        processTranscript(activeTranscriptRef.current.trim(), true);
      }
    } else {
      vc.stopSpeaking();
      activeTranscriptRef.current = '';
      setSurfaceState((prev) => ({
        ...prev,
        isListening: true,
        isSpeaking: false,
        sttStatus: { state: 'recording', message: 'Listening...' },
      }));

      vc.startListening({
        lang: speechLang,
        onStatusChange: (status, message, provider) => {
          setSurfaceState((prev) => ({
            ...prev,
            sttStatus: { state: status, message: message || '', provider },
          }));
        },
        onResult: (transcriptText, isFinal) => {
          activeTranscriptRef.current = transcriptText;
          setSurfaceState((prev) => ({ ...prev, transcript: transcriptText }));
          if (isFinal) {
            vc.stopListening();
            processTranscript(transcriptText, true);
          }
        },
        onError: (err) => {
          console.warn('Dashboard voice error:', err);
          setSurfaceState((p) => ({ ...p, isListening: false }));
        },
        onEnd: () => {
          setSurfaceState((p) => ({ ...p, isListening: false }));
          if (activeTranscriptRef.current?.trim()) {
            processTranscript(activeTranscriptRef.current.trim(), true);
          }
        },
      });
    }
  };

  const handleReplaySpeech = () => {
    const vc = voiceControllerRef.current;
    if (!surfaceState.agentSpeechText || !vc) return;
    if (surfaceState.isSpeaking) {
      vc.stopSpeaking();
      setSurfaceState((prev) => ({ ...prev, isSpeaking: false }));
      return;
    }
    vc.speak(surfaceState.agentSpeechText, speechLang,
      () => setSurfaceState((prev) => ({ ...prev, isSpeaking: true })),
      () => setSurfaceState((prev) => ({ ...prev, isSpeaking: false }))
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
