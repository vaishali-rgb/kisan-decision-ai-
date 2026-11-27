'use client';

import React, { useState, useEffect, useRef } from 'react';
import { A2UISurfaceState, ConversationPhase } from '@/lib/agent-state';
import { VoiceController } from '@/lib/speech';
import { AgentSurface } from '@/components/AgentSurface';
import { Sprout } from 'lucide-react';

export default function Home() {
  const [speechLang, setSpeechLang] = useState<'hi-IN' | 'en-IN'>('hi-IN');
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

    try {
      const res = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript: queryText,
          previousState: surfaceState.farmerState,
          lang: speechLang === 'en-IN' ? 'en' : 'hi',
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSurfaceState((prev) => ({
          ...prev,
          phase: 'RESULTS',
          transcript: queryText,
          farmerState: {
            ...data.farmerState,
            rawTranscript: queryText,
          },
          channelResults: data.channelResults,
          storageBreakEven: data.storageBreakEven,
          agentSpeechText: data.voiceNarration,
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
      setSurfaceState((prev) => ({
        ...prev,
        phase: 'WELCOME',
        agentSpeechText: 'क्षमा करें, आवाज़ समझने में समस्या हुई। कृपया दोबारा बोलें।',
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
    setSurfaceState({
      surfaceId: 'kisan-main-surface',
      phase: 'WELCOME',
      activeLanguage: speechLang === 'hi-IN' ? 'hi' : 'en',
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
  };

  return (
    <main className="min-h-screen flex flex-col justify-between max-w-2xl mx-auto px-4 py-4 md:py-6 relative">
      {/* Top Brand Bar */}
      <header className="flex items-center justify-between border-b border-slate-200/80 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-700 text-white flex items-center justify-center shadow-sm">
            <Sprout className="w-5 h-5" />
          </div>
          <div className="text-left">
            <h1 className="font-black text-slate-900 text-sm md:text-base leading-tight">
              Kisan Decision AI
            </h1>
            <p className="text-[11px] text-emerald-800 font-semibold">
              Voice-First A2UI Platform for Bharat
            </p>
          </div>
        </div>

        {/* Language Selection Toggle */}
        <div className="flex items-center bg-slate-100 p-1 rounded-full border border-slate-200">
          <button
            onClick={() => {
              setSpeechLang('hi-IN');
              if (surfaceState.phase === 'WELCOME') {
                setSurfaceState((p) => ({
                  ...p,
                  activeLanguage: 'hi',
                  agentSpeechText:
                    'नमस्ते किसान भाई! अपनी फसल के बारे में बोलकर बताएं—जैसे आपके पास कितनी फसल है और लोकल व्यापारी क्या भाव दे रहा है?',
                }));
              }
            }}
            className={`text-xs font-bold px-3 py-1 rounded-full transition-all ${
              speechLang === 'hi-IN'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            हिंदी
          </button>
          <button
            onClick={() => {
              setSpeechLang('en-IN');
              if (surfaceState.phase === 'WELCOME') {
                setSurfaceState((p) => ({
                  ...p,
                  activeLanguage: 'en',
                  agentSpeechText:
                    'Namaste Kisan brother! Speak and tell us about your harvest—such as which crop you have and what price your local trader is offering.',
                }));
              }
            }}
            className={`text-xs font-bold px-3 py-1 rounded-full transition-all ${
              speechLang === 'en-IN'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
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
