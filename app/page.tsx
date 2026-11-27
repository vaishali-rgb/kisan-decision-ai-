'use client';

import React, { useState, useEffect, useRef } from 'react';
import { A2UISurfaceState, FarmerHarvestState } from '@/lib/agent-state';
import { VoiceController } from '@/lib/speech';
import { AgentSurface } from '@/components/AgentSurface';
import { EditHarvestModal } from '@/components/EditHarvestModal';
import { Sprout } from 'lucide-react';

export default function Home() {
  const [speechLang, setSpeechLang] = useState<'gu-IN' | 'hi-IN' | 'en-IN'>('hi-IN');
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);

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

        // Always show Confirmation screen (Page 1 Stage 2) first
        setIsConfirmed(false);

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

        // Spoken confirmation prompt to guide farmer
        const confirmPrompt =
          currentLangCode === 'gu'
            ? 'ખેડૂત મિત્ર, અમે તમારા પાકની વિગતો નોંધી લીધી છે. આગળ બજારોની સરખામણી જોવા માટે નીચે પુષ્ટિ કરો.'
            : currentLangCode === 'en'
            ? 'Harvest parameters recognized. Please review and confirm below to compare markets.'
            : 'किसान भाई, हमने आपकी फसल का विवरण पहचान लिया है। आगे मंडियों की तुलना देखने के लिए नीचे पुष्टि करें।';

        if (voiceControllerRef.current) {
          voiceControllerRef.current.speak(
            confirmPrompt,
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

  // Farmer confirms details on Page 1 -> Transition to Page 2 (Smart Market Decision Dashboard)
  const handleConfirmHarvest = () => {
    setIsConfirmed(true);
    // Auto-narrate recommendation on Page 2
    if (voiceControllerRef.current && surfaceState.agentSpeechText) {
      voiceControllerRef.current.speak(
        surfaceState.agentSpeechText,
        speechLang,
        () => setSurfaceState((prev) => ({ ...prev, isSpeaking: true })),
        () => setSurfaceState((prev) => ({ ...prev, isSpeaking: false }))
      );
    }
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
    setIsConfirmed(false);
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
  };

  const activeLangCode = speechLang === 'gu-IN' ? 'gu' : speechLang === 'en-IN' ? 'en' : 'hi';

  return (
    <main className="min-h-screen w-full max-w-4xl mx-auto px-3 sm:px-6 py-4 md:py-6 flex flex-col items-center relative">
      {/* Top Header Navigation (Section 3.A) */}
      <header className="w-full flex items-center justify-between pb-4 mb-4 border-b border-[#D9D5C5]">
        {/* Brand identity */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#145A3A] text-white flex items-center justify-center shadow-md border border-[#299B62]/30 ring-2 ring-[#299B62]/20">
            <Sprout className="w-5 h-5 text-white stroke-[2.5]" />
          </div>
          <div className="text-left">
            <div className="flex items-center gap-2">
              <h1 className="font-black text-[#172338] text-base md:text-lg tracking-tight leading-none">
                Kisan Decision AI
              </h1>
              <span className="inline-flex items-center gap-1 bg-[#299B62]/10 text-[#145A3A] text-[10px] font-black px-2 py-0.5 rounded-full border border-[#299B62]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#299B62] animate-pulse"></span>
                A2UI ENGINE
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-semibold mt-0.5">
              {activeLangCode === 'gu'
                ? 'કિસાન નિર્ણય AI · સ્માર્ટ વેચાણ ગુપ્તચર'
                : activeLangCode === 'en'
                ? 'Voice-First Agricultural Selling Intelligence'
                : 'किसान निर्णय AI · स्मार्ट बिक्री सलाहकार'}
            </p>
          </div>
        </div>

        {/* 3-Way Multilingual Selector (Gujarati, Hindi, English) */}
        <div className="flex items-center bg-[#F1EFE5] p-1 rounded-full border border-[#D9D5C5] shadow-xs gap-0.5">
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
                ? 'bg-[#145A3A] text-white font-black shadow-xs'
                : 'text-slate-700 hover:text-[#172338] hover:bg-[#E2DFD2]'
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
                ? 'bg-[#145A3A] text-white font-black shadow-xs'
                : 'text-slate-700 hover:text-[#172338] hover:bg-[#E2DFD2]'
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
                ? 'bg-[#145A3A] text-white font-black shadow-xs'
                : 'text-slate-700 hover:text-[#172338] hover:bg-[#E2DFD2]'
            }`}
          >
            English
          </button>
        </div>
      </header>

      {/* Reactive Agent Surface (A2UI Canvas managing Page 1 & Page 2) */}
      <AgentSurface
        surfaceState={surfaceState}
        isConfirmed={isConfirmed}
        onConfirmHarvest={handleConfirmHarvest}
        onEditHarvest={() => setIsEditModalOpen(true)}
        onBackToEdit={() => setIsConfirmed(false)}
        onToggleMic={handleToggleMic}
        onStopListening={handleStopListening}
        onSelectPrompt={(prompt) => processTranscript(prompt)}
        onReplaySpeech={handleReplaySpeech}
        onReset={handleReset}
      />

      {/* Edit Harvest Modal Overlay */}
      {isEditModalOpen && surfaceState.farmerState && (
        <EditHarvestModal
          initialState={surfaceState.farmerState}
          onSave={handleSaveHarvest}
          onClose={() => setIsEditModalOpen(false)}
          activeLanguage={activeLangCode}
        />
      )}
    </main>
  );
}
