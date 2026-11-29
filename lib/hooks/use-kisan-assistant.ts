'use client';

import { useState, useEffect, useRef } from 'react';
import { A2UISurfaceState, FarmerHarvestState } from '@/lib/agent-state';
import { VoiceController } from '@/lib/speech';
import { getLanguageByCode } from '@/lib/languages';

const initialFarmerState: FarmerHarvestState = {
  cropKey: 'okra', cropName: 'Okra (Bhindi)', cropNameHi: 'भिंडी (Okra)', cropNameGu: 'ભીંડા (Okra)',
  quantityQuintals: 6, localOfferPerQuintal: 2550, cashDeadlineDays: 0,
  cashDeadlineLabel: 'Today (Immediate Cash)', cashDeadlineLabelHi: 'आज ही (अति आवश्यक)',
  cashDeadlineLabelGu: 'આજે જ (તાત્કાલિક રોકડ)', district: 'Navsari',
  rawTranscript: 'मेरे पास 6 क्विंटल भिंडी है लोकल व्यापारी 2550 दे रहा है पैसा आज ही चाहिए',
};

interface UseKisanAssistantOptions {
  onNavigate?: (path: string) => void;
}

export function useKisanAssistant(options: UseKisanAssistantOptions = {}) {
  const { onNavigate } = options;
  const [speechLang, setSpeechLang] = useState<string>('hi-IN');
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState<boolean>(false);
  const [isAudioPaused, setIsAudioPaused] = useState<boolean>(false);

  const [surfaceState, setSurfaceState] = useState<A2UISurfaceState>({
    surfaceId: 'kisan-landing-surface', phase: 'WELCOME', activeLanguage: 'hi',
    isListening: false, isSpeaking: false, transcript: '',
    agentSpeechText: 'नमस्ते किसान भाई! अपनी फसल के बारे में बोलकर बताएं—जैसे आपके पास कितनी फसल है और लोकल व्यापारी क्या भाव दे रहा है?',
    farmerState: initialFarmerState, channelResults: null, storageBreakEven: null, components: [],
    sttStatus: { state: 'idle', message: '' },
  });

  const voiceControllerRef = useRef<VoiceController | null>(null);
  const activeTranscriptRef = useRef<string>('');

  useEffect(() => {
    voiceControllerRef.current = new VoiceController();
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('kisan_farmer_state');
        const savedTranscript = localStorage.getItem('kisan_transcript');
        if (saved) {
          const parsed = JSON.parse(saved);
          processTranscript(
            savedTranscript || `मेरे पास ${parsed.quantityQuintals || 6} क्विंटल ${parsed.cropNameHi || 'भिंडी'} है`,
            false
          );
          return;
        }
      } catch (e) {
        console.warn('Failed to parse localStorage farmer state:', e);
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
    autoSpeak: boolean = true,
    langCodeOverride?: 'hi' | 'en' | 'gu',
    speechLangOverride?: string,
    shouldNavigate: boolean = false,
    cityOverride?: string
  ) => {
    const queryText = text?.trim() || activeTranscriptRef.current?.trim();
    if (!queryText) return;

    setSurfaceState((prev) => ({
      ...prev,
      phase: 'THINKING',
      isListening: false,
      transcript: queryText,
    }));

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
          city: cityOverride || (typeof window !== 'undefined' ? localStorage.getItem('kisan_farmer_city') : null) || surfaceState.farmerState?.district || 'Navsari',
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSurfaceState((prev) => ({
          ...prev,
          phase: 'RESULTS',
          activeLanguage: currentLangCode,
          transcript: queryText,
          farmerState: { ...data.farmerState, rawTranscript: queryText },
          channelResults: data.channelResults,
          storageBreakEven: data.storageBreakEven,
          agentSpeechText: data.voiceNarration,
        }));

        if (typeof window !== 'undefined' && data.farmerState) {
          localStorage.setItem('kisan_farmer_state', JSON.stringify(data.farmerState));
          localStorage.setItem('kisan_transcript', queryText);
          localStorage.setItem('kisan_auto_speak', autoSpeak ? 'true' : 'false');
        }

        if (shouldNavigate && onNavigate) {
          onNavigate('/dashboard');
        } else if (autoSpeak && voiceControllerRef.current && data.voiceNarration) {
          voiceControllerRef.current.speak(
            data.voiceNarration,
            currentSpeechLang,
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

  const handleToggleMic = () => {
    const vc = voiceControllerRef.current;
    if (!vc) return;

    if (surfaceState.isListening) {
      vc.stopListening();
      setSurfaceState((prev) => ({ ...prev, isListening: false }));
      const currentText = activeTranscriptRef.current || surfaceState.transcript;
      if (currentText) {
        processTranscript(currentText, true, undefined, undefined, true);
      }
    } else {
      vc.stopSpeaking();
      activeTranscriptRef.current = '';
      setSurfaceState((prev) => ({
        ...prev,
        isListening: true,
        transcript: '',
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
            processTranscript(transcriptText, true, undefined, undefined, true);
          }
        },
        onError: (err) => {
          console.warn('Voice recognition error:', err);
          setSurfaceState((prev) => ({ ...prev, isListening: false }));
        },
        onEnd: () => {
          setSurfaceState((prev) => ({ ...prev, isListening: false }));
          if (activeTranscriptRef.current && surfaceState.phase === 'LISTENING') {
            processTranscript(activeTranscriptRef.current, true, undefined, undefined, true);
          }
        },
      });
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

  const handlePauseSpeaking = () => {
    voiceControllerRef.current?.pauseSpeaking();
    setIsAudioPaused(true);
  };

  const handleResumeSpeaking = () => {
    voiceControllerRef.current?.resumeSpeaking();
    setIsAudioPaused(false);
  };

  const handleLanguageChange = (newLang: string) => {
    voiceControllerRef.current?.stopSpeaking();
    setIsAudioPaused(false);
    setSpeechLang(newLang);

    const meta = getLanguageByCode(newLang);
    const newLangCode: 'hi' | 'en' | 'gu' = meta.shortCode === 'gu' ? 'gu' : meta.shortCode === 'en' ? 'en' : 'hi';
    const prevText = surfaceState.transcript || 'मेरे पास 6 क्विंटल भिंडी है लोकल व्यापारी 2550 दे रहा है';

    setSurfaceState((p) => ({ ...p, activeLanguage: newLangCode, isSpeaking: false }));
    processTranscript(prevText, false, newLangCode, newLang, false);
  };

  return {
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
  };
}
