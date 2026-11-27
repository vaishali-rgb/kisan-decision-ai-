'use client';

import React, { useState, useEffect, useRef } from 'react';
import { A2UISurfaceState, FarmerHarvestState } from '@/lib/agent-state';
import { VoiceController } from '@/lib/speech';
import { AgentSurface } from '@/components/AgentSurface';
import { EditHarvestModal } from '@/components/EditHarvestModal';
import MeadowRiseFooter from '@/components/ui/meadow-rise-footer';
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

  // Initialize Speech Controller and pre-load Okra Primary Demo Case on mount
  useEffect(() => {
    voiceControllerRef.current = new VoiceController();
    // Pre-populate with Okra primary demo scenario on initial load
    // so the entire single-page dashboard is immediately live and visible!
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

        setIsConfirmed(true);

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

  // Farmer confirms details -> smooth scroll to decision section & narrate advice
  const handleConfirmHarvest = () => {
    setIsConfirmed(true);
    document.getElementById('market-decision-section')?.scrollIntoView({ behavior: 'smooth' });
    if (voiceControllerRef.current && surfaceState.agentSpeechText) {
      voiceControllerRef.current.speak(
        surfaceState.agentSpeechText,
        speechLang,
        () => setSurfaceState((prev) => ({ ...prev, isSpeaking: true })),
        () => setSurfaceState((prev) => ({ ...prev, isSpeaking: false }))
      );
    }
  };

  // Handle multilingual switch with seamless recalculation across single page
  const handleLanguageChange = (newLang: 'gu-IN' | 'hi-IN' | 'en-IN') => {
    setSpeechLang(newLang);
    const newLangCode = newLang === 'gu-IN' ? 'gu' : newLang === 'en-IN' ? 'en' : 'hi';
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
    <div className="min-h-screen w-full flex flex-col justify-between overflow-x-hidden">
      <main className="w-full max-w-4xl mx-auto px-3 sm:px-6 py-4 md:py-6 flex flex-col items-center relative flex-1">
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
              onClick={() => handleLanguageChange('gu-IN')}
              className={`text-xs font-bold px-3 py-1.2 rounded-full transition-all active:scale-95 ${
                speechLang === 'gu-IN'
                  ? 'bg-[#145A3A] text-white font-black shadow-xs'
                  : 'text-slate-700 hover:text-[#172338] hover:bg-[#E2DFD2]'
              }`}
            >
              ગુજરાતી
            </button>
            <button
              onClick={() => handleLanguageChange('hi-IN')}
              className={`text-xs font-bold px-3 py-1.2 rounded-full transition-all active:scale-95 ${
                speechLang === 'hi-IN'
                  ? 'bg-[#145A3A] text-white font-black shadow-xs'
                  : 'text-slate-700 hover:text-[#172338] hover:bg-[#E2DFD2]'
              }`}
            >
              हिंदी
            </button>
            <button
              onClick={() => handleLanguageChange('en-IN')}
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

        {/* Reactive Agent Surface (A2UI Single-Page Canvas) */}
        <AgentSurface
          surfaceState={surfaceState}
          isConfirmed={isConfirmed}
          onConfirmHarvest={handleConfirmHarvest}
          onEditHarvest={() => setIsEditModalOpen(true)}
          onBackToEdit={() => {
            document.getElementById('harvest-summary-section')?.scrollIntoView({ behavior: 'smooth' });
          }}
          onToggleMic={handleToggleMic}
          onStopListening={handleStopListening}
          onSelectPrompt={(prompt) => processTranscript(prompt, true)}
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

      {/* Meadow Rise Footer — Pastoral Rolling Green Hills Closing Section */}
      <div className="w-full relative z-10">
        <MeadowRiseFooter
          name="Kisan Decision AI"
          heading={
            activeLangCode === 'gu'
              ? 'તમારા પાક માટે\n*સર્વશ્રેષ્ઠ વેચાણ નિર્ણય* લો.'
              : activeLangCode === 'en'
              ? 'Make the *best decision*\nfor your harvest today.'
              : 'अपनी फसल के लिए\n*सर्वश्रेष्ठ बिक्री निर्णय* लें।'
          }
          subheading={
            activeLangCode === 'gu'
              ? 'ખેડૂતો માટે અવાજ-આધારિત બજાર ગુપ્તચર · ખેતરે વેચાણ, મંડી અને એફપીઓ સામૂહિક વાહનની પારદર્શક સરખામણી'
              : activeLangCode === 'en'
              ? 'Voice-first agricultural selling intelligence for Bharat · Comparing farmgate, APMC mandi, and FPO logistics.'
              : 'भारतीय किसानों के लिए वॉइस-फर्स्ट निर्णय प्रणाली · खेत, मंडी और एफपीओ सामूहिक गाड़ी की सटीक तुलना'
          }
          cta={{
            label:
              activeLangCode === 'gu'
                ? 'બોલો (માઇક શરૂ કરો)'
                : activeLangCode === 'en'
                ? 'Start Voice Consultation'
                : 'बोलकर शुरू करें',
            href: '#main-voice-hero',
          }}
          tagline={
            activeLangCode === 'gu'
              ? 'કિસાન નિર્ણય AI · સ્કેલર × વિસ્પર બિલ્ડ ફોર ભારત હેકાથોન'
              : activeLangCode === 'en'
              ? 'Kisan Decision AI · Scaler × Wispr Build for Bharat'
              : 'किसान निर्णय AI · स्केलर × विस्पर बिल्ड फॉर भारत'
          }
          columns={[
            {
              title: activeLangCode === 'gu' ? 'વેચાણ વિકલ્પો' : activeLangCode === 'en' ? 'Selling Channels' : 'बिक्री विकल्प',
              links: [
                { label: activeLangCode === 'gu' ? 'સ્થાનિક ખેતર ભાવ' : activeLangCode === 'en' ? 'Farmgate Cash Baseline' : 'खेत पर नकद भाव' },
                { label: activeLangCode === 'gu' ? 'એપીએમસી મંડી સીધું વેચાણ' : activeLangCode === 'en' ? 'APMC Direct Mandi' : 'एपीएमसी मंडी सीधी बिक्री' },
                { label: activeLangCode === 'gu' ? 'એફપીઓ સામૂહિક પરિવહન' : activeLangCode === 'en' ? 'FPO Pooled Transport' : 'एफपीओ सामूहिक गाड़ी' },
                { label: activeLangCode === 'gu' ? 'ડબલ્યુડીઆરએ ગોદામ કેલ્ક્યુલેટર' : activeLangCode === 'en' ? 'WDRA Storage Calculator' : 'गोदाम भंडारण कैलकुलेटर' },
              ],
            },
            {
              title: activeLangCode === 'gu' ? 'ભાષાઓ' : activeLangCode === 'en' ? 'Languages' : 'भाषाएं',
              links: [
                { label: 'ગુજરાતી (gu-IN)' },
                { label: 'हिंदी (hi-IN)' },
                { label: 'English (en-IN)' },
              ],
            },
            {
              title: activeLangCode === 'gu' ? 'વિશ્વસનીય સ્રોત' : activeLangCode === 'en' ? 'Data Provenance' : 'डेटा स्रोत',
              links: [
                { label: 'Agmarknet APMC Modal' },
                { label: 'Deterministic Engine' },
                { label: 'Google A2UI Protocol' },
              ],
            },
          ]}
          copyright="© 2026 Kisan Decision AI. Scaler × Wispr Build for Bharat."
        />
      </div>
    </div>
  );
}
