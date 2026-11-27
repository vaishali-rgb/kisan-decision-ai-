'use client';

import React, { useState, useEffect, useRef } from 'react';
import { A2UISurfaceState, ConversationPhase } from '@/lib/agent-state';
import { VoiceController } from '@/lib/speech';
import { AgentSurface } from '@/components/AgentSurface';
import { Sprout } from 'lucide-react';

export default function Home() {
  const [speechLang, setSpeechLang] = useState<'gu-IN' | 'hi-IN' | 'en-IN'>('hi-IN');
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

  // Initialize Speech Controller on mount
  useEffect(() => {
    voiceControllerRef.current = new VoiceController();
    return () => {
      voiceControllerRef.current?.stopListening();
      voiceControllerRef.current?.stopSpeaking();
    };
  }, []);

  // Process text prompt through the Agent Decision Pipeline
  const processTranscript = async (text: string) => {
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

        // Automatically narrate agent recommendation
        if (voiceControllerRef.current) {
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

  // Toggle Mic
  const handleToggleMic = () => {
    const vc = voiceControllerRef.current;
    if (!vc) return;

    if (surfaceState.isListening) {
      vc.stopListening();
      setSurfaceState((prev) => ({ ...prev, isListening: false }));
      const currentText = activeTranscriptRef.current || surfaceState.transcript;
      if (currentText) {
        processTranscript(currentText);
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
            processTranscript(transcriptText);
          }
        },
        onError: (err) => {
          console.warn('Voice recognition error:', err);
          setSurfaceState((prev) => ({ ...prev, isListening: false }));
        },
        onEnd: () => {
          setSurfaceState((prev) => ({ ...prev, isListening: false }));
          if (activeTranscriptRef.current && surfaceState.phase === 'LISTENING') {
            processTranscript(activeTranscriptRef.current);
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
      processTranscript(currentText);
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
  };

  return (
    <main className="min-h-screen flex flex-col justify-between max-w-2xl mx-auto px-4 py-4 md:py-6 relative">
      {/* Top Brand Bar */}
      <header className="flex items-center justify-between border-b border-emerald-500/20 pb-3.5 mb-5 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 via-emerald-500 to-lime-400 text-slate-950 flex items-center justify-center shadow-lg shadow-emerald-500/25 ring-2 ring-lime-400/40">
            <Sprout className="w-5 h-5 text-slate-950 stroke-[2.5]" />
          </div>
          <div className="text-left">
            <div className="flex items-center gap-2">
              <h1 className="font-black text-white text-base md:text-lg tracking-tight leading-none">
                Kisan Decision AI
              </h1>
              <span className="inline-flex items-center gap-1 bg-lime-400/10 text-lime-400 text-[10px] font-black px-2 py-0.5 rounded-full border border-lime-400/30">
                <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse"></span>
                A2UI ENGINE
              </span>
            </div>
            <p className="text-[11px] text-emerald-400/90 font-semibold mt-0.5">
              Voice-First Decision Intelligence for Bharat
            </p>
          </div>
        </div>

        {/* 3-Way Multilingual Selector (Gujarati, Hindi, English) */}
        <div className="flex items-center bg-[#0d1712] p-1 rounded-full border border-emerald-500/30 shadow-inner gap-0.5">
          <button
            onClick={() => {
              setSpeechLang('gu-IN');
              setSurfaceState((p) => ({
                ...p,
                activeLanguage: 'gu',
                ...(p.phase === 'WELCOME'
                  ? {
                      agentSpeechText:
                        'નમસ્તે ખેડૂત મિત્ર! તમારી પાક વિશે બોલીને જણાવો—જેમ કે તમારી પાસે કેટલો માલ છે અને સ્થાનિક વેપારી શું ભાવ આપે છે?',
                    }
                  : {}),
              }));
            }}
            className={`text-xs font-bold px-3 py-1.2 rounded-full transition-all active:scale-95 ${
              speechLang === 'gu-IN'
                ? 'bg-gradient-to-r from-emerald-500 to-lime-400 text-slate-950 font-black shadow-md shadow-lime-400/20'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            ગુજરાતી
          </button>
          <button
            onClick={() => {
              setSpeechLang('hi-IN');
              setSurfaceState((p) => ({
                ...p,
                activeLanguage: 'hi',
                ...(p.phase === 'WELCOME'
                  ? {
                      agentSpeechText:
                        'नमस्ते किसान भाई! अपनी फसल के बारे में बोलकर बताएं—जैसे आपके पास कितनी फसल है और लोकल व्यापारी क्या भाव दे रहा है?',
                    }
                  : {}),
              }));
            }}
            className={`text-xs font-bold px-3 py-1.2 rounded-full transition-all active:scale-95 ${
              speechLang === 'hi-IN'
                ? 'bg-gradient-to-r from-emerald-500 to-lime-400 text-slate-950 font-black shadow-md shadow-lime-400/20'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            हिंदी
          </button>
          <button
            onClick={() => {
              setSpeechLang('en-IN');
              setSurfaceState((p) => ({
                ...p,
                activeLanguage: 'en',
                ...(p.phase === 'WELCOME'
                  ? {
                      agentSpeechText:
                        'Namaste Kisan brother! Speak and tell us about your harvest—such as which crop you have and what price your local trader is offering.',
                    }
                  : {}),
              }));
            }}
            className={`text-xs font-bold px-3 py-1.2 rounded-full transition-all active:scale-95 ${
              speechLang === 'en-IN'
                ? 'bg-gradient-to-r from-emerald-500 to-lime-400 text-slate-950 font-black shadow-md shadow-lime-400/20'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            English
          </button>
        </div>
      </header>

      {/* Reactive Agent Surface (A2UI Canvas) */}
      <AgentSurface
        surfaceState={surfaceState}
        onToggleMic={handleToggleMic}
        onStopListening={handleStopListening}
        onSelectPrompt={(prompt) => processTranscript(prompt)}
        onReplaySpeech={handleReplaySpeech}
        onReset={handleReset}
      />
    </main>
  );
}
