'use client';

import { useState, useEffect, useRef } from 'react';
import { A2UISurfaceState } from '@/lib/agent-state';
import { VoiceController } from '@/lib/speech';
import { normalizeLangCode, getTranslations } from '@/lib/i18n';
import { initialLandingSurfaceState, persistLocalData } from './kisan-assistant-helpers';

interface UseKisanAssistantOptions {
  onNavigate?: (path: string) => void;
}

export function useKisanAssistant(options: UseKisanAssistantOptions = {}) {
  const { onNavigate } = options;
  const [speechLang, setSpeechLang] = useState<string>(() => {
    if (typeof window !== 'undefined') return localStorage.getItem('kisan_speech_lang') || 'hi-IN';
    return 'hi-IN';
  });
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState<boolean>(false);
  const [isAudioPaused, setIsAudioPaused] = useState<boolean>(false);
  const [surfaceState, setSurfaceState] = useState<A2UISurfaceState>(initialLandingSurfaceState);

  const voiceControllerRef = useRef<VoiceController | null>(null);
  const activeTranscriptRef = useRef<string>('');
  const silenceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const maxSilenceTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    voiceControllerRef.current = new VoiceController();
    const savedLang = typeof window !== 'undefined' ? localStorage.getItem('kisan_speech_lang') : null;
    const curLang = savedLang || 'hi-IN';
    if (savedLang) setSpeechLang(savedLang);
    const curCode = normalizeLangCode(curLang);
    const curT = getTranslations(curCode);

    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('kisan_farmer_state');
        const savedTranscript = localStorage.getItem('kisan_transcript');
        if (saved) {
          processTranscript(savedTranscript || curT.defaultFarmerQuery, false, curCode, curLang, false);
          return;
        }
      } catch (e) {
        console.warn('Failed to parse localStorage farmer state:', e);
      }
    }
    processTranscript(curT.defaultFarmerQuery, false, curCode, curLang, false);

    return () => {
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      if (maxSilenceTimeoutRef.current) clearTimeout(maxSilenceTimeoutRef.current);
      voiceControllerRef.current?.stopListening();
      voiceControllerRef.current?.stopSpeaking();
    };
  }, []);

  const processTranscript = async (
    text: string,
    autoSpeak: boolean = true,
    langCodeOverride?: string,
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

    const currentLangCode = langCodeOverride || normalizeLangCode(speechLang);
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

        persistLocalData(data, queryText, autoSpeak, currentSpeechLang);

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
      const fallbackMsg = getTranslations(currentLangCode).defaultAgentAdvice;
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
      setSurfaceState((prev) => ({ ...prev, isListening: false }));
      if (activeTranscriptRef.current?.trim()) {
        processTranscript(activeTranscriptRef.current.trim(), true, undefined, undefined, true);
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

      maxSilenceTimeoutRef.current = setTimeout(() => {
        if (!activeTranscriptRef.current?.trim()) {
          vc.stopListening();
          setSurfaceState((prev) => ({ ...prev, isListening: false }));
        }
      }, 12000);

      vc.startListening({
        lang: speechLang,
        onStatusChange: (status, message, provider) => {
          setSurfaceState((prev) => ({
            ...prev,
            sttStatus: { state: status, message: message || '', provider },
          }));
        },
        onResult: (transcriptText) => {
          if (!transcriptText?.trim()) return;
          activeTranscriptRef.current = transcriptText.trim();
          setSurfaceState((prev) => ({ ...prev, transcript: transcriptText.trim() }));

          if (maxSilenceTimeoutRef.current) {
            clearTimeout(maxSilenceTimeoutRef.current);
            maxSilenceTimeoutRef.current = null;
          }

          if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
          silenceTimerRef.current = setTimeout(() => {
            if (activeTranscriptRef.current?.trim()) {
              vc.stopListening();
              setSurfaceState((prev) => ({ ...prev, isListening: false }));
              processTranscript(activeTranscriptRef.current.trim(), true, undefined, undefined, true);
            }
          }, 2800);
        },
        onError: (err) => {
          console.warn('Voice recognition error:', err);
          setSurfaceState((prev) => ({ ...prev, isListening: false }));
        },
        onEnd: () => {
          setSurfaceState((prev) => ({ ...prev, isListening: false }));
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
    if (typeof window !== 'undefined') localStorage.setItem('kisan_speech_lang', newLang);

    const newLangCode = normalizeLangCode(newLang);
    const t = getTranslations(newLangCode);
    setSurfaceState((p) => ({ ...p, activeLanguage: newLangCode, isSpeaking: false }));
    processTranscript(t.defaultFarmerQuery, false, newLangCode, newLang, false);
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
