'use client';

import React from 'react';
import { A2UISurfaceState, FarmerHarvestState } from '@/lib/agent-state';
import MeadowRiseFooter from '@/components/ui/meadow-rise-footer';
import { HarvestSummaryCard } from './agent-ui/HarvestSummaryCard';
import { VoicePulseIndicator } from './agent-ui/VoicePulseIndicator';
import { ThinkingProgress } from './agent-ui/ThinkingProgress';
import { Sprout, Mic, Volume2, Sparkles, ArrowRight, ArrowUpRight, Globe } from 'lucide-react';
import { getLanguageByCode } from '@/lib/languages';

interface MeadowLandingViewProps {
  surfaceState: A2UISurfaceState;
  onToggleMic: () => void;
  onStopListening: () => void;
  onSelectPrompt: (promptText: string) => void;
  onReplaySpeech: () => void;
  onReset: () => void;
  onEditHarvest: () => void;
  onViewDashboard: () => void;
  speechLang: string;
  onLanguageChange: (lang: string) => void;
  onOpenAllLanguages: () => void;
}

interface DemoScenario {
  id: string;
  isPrimary?: boolean;
  cropEmoji: string;
  name: { gu: string; hi: string; en: string };
  badge: { gu: string; hi: string; en: string };
  metrics: { gu: string; hi: string; en: string };
  promptText: { gu: string; hi: string; en: string };
}

export const MeadowLandingView: React.FC<MeadowLandingViewProps> = ({
  surfaceState,
  onToggleMic,
  onStopListening,
  onSelectPrompt,
  onReplaySpeech,
  onReset,
  onEditHarvest,
  onViewDashboard,
  speechLang,
  onLanguageChange,
  onOpenAllLanguages,
}) => {
  const currentLangMeta = getLanguageByCode(speechLang);
  const {
    phase,
    activeLanguage = 'hi',
    isListening,
    transcript,
    farmerState,
    channelResults,
  } = surfaceState;

  const scenarios: DemoScenario[] = [
    {
      id: 'okra',
      isPrimary: true,
      cropEmoji: '🌿',
      name: { gu: 'ભીંડા (Okra)', hi: 'भिंडी (Okra)', en: 'Okra (Ladyfinger)' },
      badge: {
        gu: 'મુખ્ય કેસ સ્ટડી',
        hi: 'मुख्य केस स्टडी',
        en: 'Primary Demo Case',
      },
      metrics: {
        gu: '6 ક્વિન્ટલ · ₹2,550 સ્થાનિક ભાવ · તાત્કાલિક રોકડ',
        hi: '6 क्विंटल · ₹2,550 लोकल भाव · आज ही नकद',
        en: '6 Quintals · ₹2,550 Local Offer · Immediate Cash',
      },
      promptText: {
        gu: 'મારી પાસે 6 ક્વિન્ટલ ભીંડા છે, સ્થાનિક વેપારી 2550 આપે છે, આજે જ પૈસા જોઈએ',
        hi: 'मेरे पास 6 क्विंटल भिंडी है, लोकल व्यापारी 2550 दे रहा है, पैसा आज ही चाहिए',
        en: 'I have 6 quintals of okra, local offer is 2550, need cash today',
      },
    },
    {
      id: 'wheat',
      cropEmoji: '🌾',
      name: { gu: 'ઘઉં (Wheat)', hi: 'गेहूं (Wheat)', en: 'Wheat (Sharbati)' },
      badge: {
        gu: 'બારડોલી મંડી',
        hi: 'बारडोली मंडी',
        en: 'Bardoli Mandi',
      },
      metrics: {
        gu: '10 ક્વિન્ટલ · ₹2,500 ગામનો ભાવ · સામાન્ય સમય',
        hi: '10 क्विंटल · ₹2,500 गांव का भाव · लचीला समय',
        en: '10 Quintals · ₹2,500 Village Price · Flexible',
      },
      promptText: {
        gu: '10 ક્વિન્ટલ ઘઉં વેચવા છે, ગામમાં 2500 નો ભાવ મળે છે',
        hi: '10 क्विंटल गेहूं बेचना है, गांव में 2500 का भाव मिल रहा है',
        en: 'I want to sell 10 quintals of wheat, village price is 2500',
      },
    },
    {
      id: 'banana',
      cropEmoji: '🍌',
      name: { gu: 'કેળા (Banana)', hi: 'केला (Banana)', en: 'Banana' },
      badge: {
        gu: 'સુરત એપીએમસી',
        hi: 'सूरत एपीएमसी',
        en: 'Surat APMC',
      },
      metrics: {
        gu: '20 ક્વિન્ટલ · ₹1,400 સ્થાનિક ભાવ',
        hi: '20 क्विंटल · ₹1,400 लोकल भाव',
        en: '20 Quintals · ₹1,400 Local Offer',
      },
      promptText: {
        gu: 'મારી પાસે 20 ક્વિન્ટલ કેળા છે, સ્થાનિક વેપારી 1400 આપે છે',
        hi: 'मेरे पास 20 क्विंटल केला है, लोकल व्यापारी 1400 दे रहा है',
        en: 'I have 20 quintals of banana, local trader is offering 1400',
      },
    },
    {
      id: 'strawberry',
      cropEmoji: '🍓',
      name: { gu: 'સ્ટ્રોબેરી (Strawberry)', hi: 'स्ट्रॉबेरी (Strawberry)', en: 'Strawberry' },
      badge: {
        gu: 'બાગાયતી ફળ',
        hi: 'हाई-वैल्यू फल',
        en: 'High-Value Fruit',
      },
      metrics: {
        gu: '20 ક્વિન્ટલ · સર્વશ્રેષ્ઠ બજાર શોધ',
        hi: '20 क्विंटल · अधिकतम मुनाफा खोज',
        en: '20 Quintals · Premium Realization',
      },
      promptText: {
        gu: 'મારી પાસે 20 ક્વિન્ટલ સ્ટ્રોબેરી છે, ક્યાં વેચવાથી વધુ નફો થશે?',
        hi: 'मेरे पास 20 क्विंटल स्ट्रॉबेरी है, कहां बेचने से सबसे ज्यादा फायदा होगा?',
        en: 'I have 20 quintals of strawberry, where should I sell?',
      },
    },
  ];

  // Top Header Slot rendered above the rolling hills
  const headerSlot = (
    <header className="w-full flex items-center justify-between pb-3 mb-2 border-b border-[#D9D5C5]/60">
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
          <p className="text-[11px] text-slate-600 font-semibold mt-0.5">
            {activeLanguage === 'gu'
              ? 'કિસાન નિર્ણય AI · સ્માર્ટ વેચાણ ગુપ્તચર'
              : activeLanguage === 'en'
              ? 'Voice-First Agricultural Selling Intelligence'
              : 'किसान निर्णय AI · स्मार्ट बिक्री सलाहकार'}
          </p>
        </div>
      </div>

      {/* Multilingual Selector: 3 Quick Access + All 22 Languages Modal Trigger */}
      <div className="flex items-center bg-[#FAF9F4]/90 backdrop-blur-sm p-1 rounded-full border border-[#D9D5C5] shadow-xs gap-0.5">
        <button
          onClick={() => onLanguageChange('gu-IN')}
          className={`text-xs font-bold px-2.5 sm:px-3 py-1.2 rounded-full transition-all active:scale-95 ${
            speechLang === 'gu-IN'
              ? 'bg-[#145A3A] text-white font-black shadow-xs'
              : 'text-slate-700 hover:text-[#172338] hover:bg-[#E2DFD2]'
          }`}
        >
          ગુજરાતી
        </button>
        <button
          onClick={() => onLanguageChange('hi-IN')}
          className={`text-xs font-bold px-2.5 sm:px-3 py-1.2 rounded-full transition-all active:scale-95 ${
            speechLang === 'hi-IN'
              ? 'bg-[#145A3A] text-white font-black shadow-xs'
              : 'text-slate-700 hover:text-[#172338] hover:bg-[#E2DFD2]'
          }`}
        >
          हिंदी
        </button>
        <button
          onClick={() => onLanguageChange('en-IN')}
          className={`text-xs font-bold px-2.5 sm:px-3 py-1.2 rounded-full transition-all active:scale-95 ${
            speechLang === 'en-IN'
              ? 'bg-[#145A3A] text-white font-black shadow-xs'
              : 'text-slate-700 hover:text-[#172338] hover:bg-[#E2DFD2]'
          }`}
        >
          English
        </button>

        {/* 22 Languages Modal Trigger Button */}
        <button
          type="button"
          onClick={onOpenAllLanguages}
          className={`text-xs font-bold px-2.5 sm:px-3 py-1.2 rounded-full transition-all active:scale-95 flex items-center gap-1.5 border ${
            !['gu-IN', 'hi-IN', 'en-IN'].includes(speechLang)
              ? 'bg-[#145A3A] text-white font-black shadow-xs border-[#145A3A]'
              : 'bg-white text-[#145A3A] hover:bg-[#E2DFD2] border-[#D9D5C5] font-extrabold'
          }`}
          title="All 22 Official Indian Languages"
        >
          <Globe className="w-3.5 h-3.5 stroke-[2.2]" />
          <span>
            {!['gu-IN', 'hi-IN', 'en-IN'].includes(speechLang)
              ? currentLangMeta.nativeName
              : '+19 भाषाएं'}
          </span>
        </button>
      </div>
    </header>
  );

  return (
    <div className="w-full min-h-screen relative flex flex-col justify-between overflow-x-hidden">
      {/* Meadow Rise Landing Page (The exact aesthetic from reference photo) */}
      <MeadowRiseFooter
        name="Kisan Decision AI"
        headerSlot={headerSlot}
        heading={
          activeLanguage === 'gu'
            ? 'તમારા પાક માટે\n*સર્વશ્રેષ્ઠ વેચાણ નિર્ણય* લો.'
            : activeLanguage === 'en'
            ? 'Make the *best decision*\nfor your harvest today.'
            : 'अपनी फसल के लिए\n*सर्वश्रेष्ठ बिक्री निर्णय* लें।'
        }
        subheading={
          activeLanguage === 'gu'
            ? 'ભારતીય ખેડૂતો માટે અવાજ-આધારિત નિર્ણય પ્રણાલી · ખેતર, મંડી અને એફપીઓ સામૂહિક વાહનની સચોટ સરખામણી'
            : activeLanguage === 'en'
            ? 'Voice-first agricultural selling intelligence for Bharat · Comparing farmgate, APMC mandi, and FPO logistics.'
            : 'भारतीय किसानों के लिए वॉइस-फर्स्ट निर्णय प्रणाली · खेत, मंडी और एफपीओ सामूहिक गाड़ी की सटीक तुलना'
        }
        cta={{
          label: isListening
            ? activeLanguage === 'gu'
              ? 'સાંભળી રહ્યા છીએ...'
              : activeLanguage === 'en'
              ? 'Listening...'
              : 'सुन रहे हैं...'
            : activeLanguage === 'gu'
            ? 'બોલવાનું શરૂ કરો'
            : activeLanguage === 'en'
            ? 'Start Voice Consultation'
            : 'बोलकर शुरू करें',
        }}
        onCtaClick={onToggleMic}
        showBrand={false}
        newsletter={false}
        socials={[]}
        columns={[
          {
            title: activeLanguage === 'gu' ? 'વેચાણ વિકલ્પો' : activeLanguage === 'en' ? 'Selling Channels' : 'बिक्री विकल्प',
            links: [
              { label: activeLanguage === 'gu' ? 'સ્થાનિક ખેતર ભાવ' : activeLanguage === 'en' ? 'Farmgate Cash Baseline' : 'खेत पर नकद भाव' },
              { label: activeLanguage === 'gu' ? 'એપીએમસી મંડી સીધું વેચાણ' : activeLanguage === 'en' ? 'APMC Direct Mandi' : 'एपीएमसी मंडी सीधी बिक्री' },
              { label: activeLanguage === 'gu' ? 'એફપીઓ સામૂહિક પરિવહન' : activeLanguage === 'en' ? 'FPO Pooled Transport' : 'एफपीओ सामूहिक गाड़ी' },
              { label: activeLanguage === 'gu' ? 'ડબલ્યુડીઆરએ ગોદામ કેલ્ક્યુલેટર' : activeLanguage === 'en' ? 'WDRA Storage Calculator' : 'गोदाम भंडारण कैलकुलेटर' },
            ],
          },
          {
            title: activeLanguage === 'gu' ? 'ભાષાઓ' : activeLanguage === 'en' ? 'Languages' : 'भाषाएं',
            links: [
              { label: 'ગુજરાતી (gu-IN)' },
              { label: 'हिंदी (hi-IN)' },
              { label: 'English (en-IN)' },
            ],
          },
          {
            title: activeLanguage === 'gu' ? 'વિશ્વસનીય સ્રોત' : activeLanguage === 'en' ? 'Data Provenance' : 'डेटा स्रोत',
            links: [
              { label: 'Agmarknet APMC Modal' },
              { label: 'Deterministic Engine' },
              { label: 'Google A2UI Protocol' },
            ],
          },
        ]}
        copyright="© 2026 Kisan Decision AI. Scaler × Wispr Build for Bharat."
      >
        {/* =========================================================================
            INTERACTIVE VOICE & HARVEST CAPTURE INSIDE THE MEADOW SCENE
           ========================================================================= */}
        <div className="w-full max-w-xl mx-auto flex flex-col items-center">
          {/* Active Voice Pulse Recording Indicator */}
          {isListening && (
            <div className="w-full mb-4">
              <VoicePulseIndicator
                transcript={transcript}
                onStopListening={onStopListening}
                activeLanguage={activeLanguage}
              />
            </div>
          )}

          {/* Thinking / Math Progress */}
          {phase === 'THINKING' && (
            <div className="w-full mb-4">
              <ThinkingProgress activeLanguage={activeLanguage} />
            </div>
          )}

          {/* 4 Interactive Demo Crop Chips */}
          <div className="w-full mb-6">
            <div className="flex items-center justify-between mb-2.5 px-1">
              <p className="text-xs font-bold text-[#172338] uppercase tracking-wider flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-[#145A3A]" />
                <span>
                  {activeLanguage === 'gu'
                    ? 'અથવા ઉદાહરણ પર ટેપ કરો (Quick Sample):'
                    : activeLanguage === 'en'
                    ? 'Or test with these real examples:'
                    : 'या इनमें से किसी उदाहरण पर टैप करें:'}
                </span>
              </p>
              <span className="text-[10px] text-[#145A3A] font-bold bg-[#FAF9F4] px-2.5 py-0.5 rounded-full border border-[#D9D5C5]">
                {activeLanguage === 'gu' ? 'ડેમો પાક' : activeLanguage === 'en' ? 'Demo Crops' : 'डेमो फसलें'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {scenarios.map((sc) => {
                const prompt = sc.promptText[activeLanguage];
                const name = sc.name[activeLanguage];
                const badge = sc.badge[activeLanguage];
                const metrics = sc.metrics[activeLanguage];

                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => onSelectPrompt(prompt)}
                    className="group bg-white/80 hover:bg-white backdrop-blur-md border border-[#D9D5C5] hover:border-[#145A3A] p-3 rounded-2xl text-left shadow-xs transition-all active:scale-95 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1.5 font-bold text-xs text-[#172338]">
                        <span className="text-base">{sc.cropEmoji}</span>
                        <span>{name}</span>
                      </div>
                      <span className="text-[10px] font-black bg-[#FAF9F4] text-[#145A3A] px-2 py-0.5 rounded-full border border-[#D9D5C5] group-hover:bg-[#145A3A] group-hover:text-white transition-colors">
                        {badge}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-600 font-medium truncate mb-1">
                      {metrics}
                    </div>
                    <div className="text-[10px] text-[#299B62] font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      <span className="truncate">&ldquo;{prompt}&rdquo;</span>
                      <ArrowRight className="w-3 h-3 shrink-0" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Extracted Harvest Parameters Card with CTA to View Decision Dashboard */}
          {farmerState && (
            <div className="w-full animate-fade-up">
              <div className="bg-white/95 backdrop-blur-md rounded-3xl border border-[#D9D5C5] p-5 shadow-lg mb-4 text-left">
                {/* Spoken Query Header */}
                {farmerState.rawTranscript && (
                  <div className="bg-[#FAF9F4] border border-[#E2DFD2] rounded-2xl p-3 mb-3">
                    <span className="text-[10px] font-bold text-[#145A3A] uppercase tracking-wider block mb-0.5">
                      {activeLanguage === 'gu'
                        ? 'તમે બોલેલ વાક્ય:'
                        : activeLanguage === 'en'
                        ? 'Spoken Input:'
                        : 'आपकी आवाज़ (Spoken Input):'}
                    </span>
                    <p className="text-xs md:text-sm font-semibold text-[#172338] italic">
                      &ldquo;{farmerState.rawTranscript}&rdquo;
                    </p>
                  </div>
                )}

                {/* Extracted 4 Parameter Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4 text-left">
                  <div className="bg-[#FAF9F4] p-2.5 rounded-xl border border-[#E2DFD2]">
                    <span className="text-[10px] font-bold text-[#145A3A] uppercase">
                      {activeLanguage === 'gu' ? 'પાક' : activeLanguage === 'en' ? 'Crop' : 'फसल'}
                    </span>
                    <div className="font-black text-sm text-[#172338]">
                      {activeLanguage === 'gu'
                        ? farmerState.cropNameGu || farmerState.cropName
                        : activeLanguage === 'en'
                        ? farmerState.cropName
                        : farmerState.cropNameHi || farmerState.cropName}
                    </div>
                  </div>

                  <div className="bg-[#FAF9F4] p-2.5 rounded-xl border border-[#E2DFD2]">
                    <span className="text-[10px] font-bold text-[#299B62] uppercase">
                      {activeLanguage === 'gu' ? 'જથ્થો' : activeLanguage === 'en' ? 'Quantity' : 'मात्रा'}
                    </span>
                    <div className="font-black text-sm text-[#172338]">
                      {farmerState.quantityQuintals}{' '}
                      <span className="text-[10px] font-bold text-slate-500">
                        {activeLanguage === 'gu' ? 'ક્વિન્ટલ' : activeLanguage === 'en' ? 'qtl' : 'क्विंटल'}
                      </span>
                    </div>
                  </div>

                  <div className="bg-[#FAF9F4] p-2.5 rounded-xl border border-[#E2DFD2]">
                    <span className="text-[10px] font-bold text-[#E9A23B] uppercase">
                      {activeLanguage === 'gu' ? 'સ્થાનિક ભાવ' : activeLanguage === 'en' ? 'Local Offer' : 'लोकल भाव'}
                    </span>
                    <div className="font-black text-sm text-[#172338]">
                      ₹{farmerState.localOfferPerQuintal.toLocaleString('en-IN')}
                    </div>
                  </div>

                  <div className={`p-2.5 rounded-xl border ${
                    farmerState.cashDeadlineDays === 0 ? 'bg-[#FAF0EF] border-[#D9534F]/40' : 'bg-[#FAF9F4] border-[#E2DFD2]'
                  }`}>
                    <span className={`text-[10px] font-bold uppercase ${
                      farmerState.cashDeadlineDays === 0 ? 'text-[#D9534F]' : 'text-slate-600'
                    }`}>
                      {activeLanguage === 'gu' ? 'રોકડ જરૂર' : activeLanguage === 'en' ? 'Deadline' : 'नकद ज़रूरत'}
                    </span>
                    <div className="font-black text-xs text-[#172338] truncate">
                      {activeLanguage === 'gu'
                        ? farmerState.cashDeadlineLabelGu || farmerState.cashDeadlineLabelHi
                        : activeLanguage === 'en'
                        ? farmerState.cashDeadlineLabel
                        : farmerState.cashDeadlineLabelHi}
                    </div>
                  </div>
                </div>

                {/* Primary Action Button: Proceed to Dashboard (Page 2) */}
                <div className="flex flex-col sm:flex-row items-center gap-2 pt-2 border-t border-[#F1EFE5]">
                  <button
                    type="button"
                    onClick={onViewDashboard}
                    className="w-full sm:flex-1 bg-[#145A3A] hover:bg-[#0C3D2B] text-white font-black text-xs md:text-sm py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
                  >
                    <span>
                      {activeLanguage === 'gu'
                        ? 'મંડી સરખામણી અને સ્માર્ટ નિર્ણય જુઓ'
                        : activeLanguage === 'en'
                        ? 'View Smart Market Decision Dashboard'
                        : 'मंडी तुलना और स्मार्ट निर्णय देखें'}
                    </span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </button>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={onEditHarvest}
                      className="flex-1 sm:flex-initial bg-[#F1EFE5] hover:bg-[#E2DFD2] text-[#172338] font-bold text-xs py-3 px-3.5 rounded-xl border border-[#D9D5C5] transition-all"
                    >
                      <span>{activeLanguage === 'gu' ? 'સુધારો' : activeLanguage === 'en' ? 'Edit' : 'बदलें'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={onReset}
                      className="flex-1 sm:flex-initial bg-[#FAF9F4] hover:bg-[#F1EFE5] text-slate-700 font-bold text-xs py-3 px-3.5 rounded-xl border border-[#D9D5C5] transition-all"
                    >
                      <span>{activeLanguage === 'gu' ? 'ફરીથી બોલો' : activeLanguage === 'en' ? 'Retry' : 'दोबारा बोलें'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </MeadowRiseFooter>
    </div>
  );
};
