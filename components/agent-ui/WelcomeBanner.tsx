'use client';

import React from 'react';
import { Mic, Sparkles, Volume2, ArrowRight, ShieldCheck, Cpu, ArrowUpRight } from 'lucide-react';

interface WelcomeBannerProps {
  onStartListening: () => void;
  onSelectSamplePrompt: (prompt: string) => void;
  isListening: boolean;
  activeLanguage?: 'gu' | 'hi' | 'en';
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

export const WelcomeBanner: React.FC<WelcomeBannerProps> = ({
  onStartListening,
  onSelectSamplePrompt,
  isListening,
  activeLanguage = 'hi',
}) => {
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

  return (
    <div className="flex flex-col items-center justify-center text-center px-2 py-4 md:py-6 max-w-xl mx-auto animate-fade-up">
      {/* High-Tech Agritech Badge */}
      <div className="inline-flex items-center gap-2 bg-[#0e1c14] text-lime-400 text-xs md:text-sm font-bold px-4 py-1.5 rounded-full mb-5 border border-lime-400/30 shadow-lg shadow-lime-500/10">
        <Sparkles className="w-4 h-4 text-lime-400 animate-pulse" />
        <span>Bharat Agritech AI Assistant · Scaler × Wispr</span>
      </div>

      {/* Main Title with Ultra-Crisp Defined Font */}
      <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-3">
        {activeLanguage === 'gu'
          ? 'કિસાન નિર્ણય AI'
          : activeLanguage === 'en'
          ? 'Kisan Decision AI'
          : 'किसान निर्णय AI'}
      </h1>

      <p className="text-slate-300 text-sm md:text-base mb-8 leading-relaxed max-w-md font-medium">
        {activeLanguage === 'gu' ? (
          <>
            ક્યારે, ક્યાં અને કેવી રીતે વેચવું? કોઈ ફોર્મ ભરવાની જરૂર નથી—
            <strong className="text-lime-300 font-bold"> ફક્ત બોલીને જણાવો.</strong>
          </>
        ) : activeLanguage === 'en' ? (
          <>
            When, where, and how to sell? No complicated menus—
            <strong className="text-lime-300 font-bold"> just speak naturally.</strong>
          </>
        ) : (
          <>
            कब, कहां और कैसे बेचें? किसी फॉर्म या मेनू की ज़रूरत नहीं—
            <strong className="text-lime-300 font-bold"> बस बोलकर बताएं।</strong>
          </>
        )}
      </p>

      {/* Hero Visual Voice Orb */}
      <div className="relative mb-9 flex flex-col items-center">
        {/* Ambient Glow Circles */}
        <div
          className={`absolute inset-0 rounded-full blur-3xl transition-all duration-700 pointer-events-none ${
            isListening ? 'bg-rose-500/30 scale-125' : 'bg-lime-400/20 scale-125'
          }`}
        />

        <button
          onClick={onStartListening}
          aria-label={
            activeLanguage === 'gu'
              ? 'બોલવા માટે માઇક દબાવો'
              : activeLanguage === 'en'
              ? 'Tap to speak'
              : 'बोलने के लिए माइक दबाएं'
          }
          className={`relative z-10 w-32 h-32 md:w-36 md:h-36 rounded-full flex flex-col items-center justify-center transition-all duration-300 transform active:scale-95 shadow-2xl ${
            isListening
              ? 'bg-gradient-to-tr from-rose-600 to-rose-500 text-white mic-ripple ring-8 ring-rose-400/40'
              : 'bg-gradient-to-tr from-emerald-600 via-emerald-500 to-lime-400 text-slate-950 hover:scale-105 shadow-lime-500/25 border-4 border-[#080e0a] ring-4 ring-lime-400/30'
          }`}
        >
          <div className="w-14 h-14 rounded-full bg-slate-950/20 flex items-center justify-center mb-1 backdrop-blur-sm">
            <Mic className={`w-8 h-8 ${isListening ? 'animate-bounce text-white' : 'text-slate-950 stroke-[2.5]'}`} />
          </div>
          <span className="text-[11px] md:text-xs font-black tracking-wider uppercase drop-shadow-sm text-slate-950">
            {isListening
              ? activeLanguage === 'gu'
                ? 'સાંભળી રહ્યા છીએ...'
                : activeLanguage === 'en'
                ? 'Listening...'
                : 'सुन रहे हैं...'
              : activeLanguage === 'gu'
              ? 'માઇક દબાવો'
              : activeLanguage === 'en'
              ? 'Tap to Speak'
              : 'माइक दबाएं'}
          </span>
        </button>

        <p className="text-xs text-slate-400 font-semibold mt-3.5 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse"></span>
          <span>
            {activeLanguage === 'gu'
              ? 'ગુજરાતી, હિન્દી કે અંગ્રેજીમાં કોઈપણ વાક્ય બોલો'
              : activeLanguage === 'en'
              ? 'Speak naturally in Gujarati, Hindi or English'
              : 'गुजराती, हिंदी या अंग्रेजी में खुलकर बोलें'}
          </span>
        </p>
      </div>

      {/* Interactive Crop Scenario Tiles (Dribbble Agritech HUD style) */}
      <div className="w-full text-left">
        <div className="flex items-center justify-between mb-3.5 px-1">
          <p className="text-xs font-black text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
            <Volume2 className="w-4 h-4 text-lime-400" />
            <span>
              {activeLanguage === 'gu'
                ? 'અથવા સીધા ઉદાહરણથી અજમાવો (One-Tap Test):'
                : activeLanguage === 'en'
                ? 'Or test with these real scenarios:'
                : 'या इनमें से किसी परिदृश्य पर टैप करके जांचें:'}
            </span>
          </p>
          <span className="text-[10px] text-lime-400 font-black bg-[#102217] px-2.5 py-0.5 rounded-full border border-lime-400/30">
            {activeLanguage === 'gu' ? 'ડેમો પાક' : activeLanguage === 'en' ? 'Demo Crops' : 'डेमो फसलें'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {scenarios.map((sc) => {
            const prompt = sc.promptText[activeLanguage];
            const name = sc.name[activeLanguage];
            const badge = sc.badge[activeLanguage];
            const metrics = sc.metrics[activeLanguage];

            return (
              <button
                key={sc.id}
                onClick={() => onSelectSamplePrompt(prompt)}
                className={`group relative text-left p-4 rounded-2xl transition-all duration-200 border active:scale-[0.98] ${
                  sc.isPrimary
                    ? 'bg-gradient-to-br from-[#12281b] via-[#0f2116] to-[#0c1810] border-lime-400/70 ring-2 ring-lime-400/25 shadow-xl shadow-lime-500/10'
                    : 'bg-[#0e1913]/90 hover:bg-[#13241b] border-emerald-500/20 hover:border-lime-400/40 shadow-md'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl shrink-0">{sc.cropEmoji}</span>
                    <span className="font-black text-sm md:text-base text-white group-hover:text-lime-300 transition-colors">
                      {name}
                    </span>
                  </div>
                  <span
                    className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full border ${
                      sc.isPrimary
                        ? 'bg-lime-400 text-slate-950 border-lime-400 shadow-sm shadow-lime-400/20'
                        : 'bg-[#152a1e] text-emerald-300 border-emerald-500/30'
                    }`}
                  >
                    {badge}
                  </span>
                </div>

                <div className="text-xs text-slate-300 font-semibold mb-2.5 leading-snug">
                  {metrics}
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-lime-400 border-t border-white/10 pt-2.5">
                  <span className="truncate max-w-[85%] text-slate-400 font-sans italic text-[11px]">
                    &ldquo;{prompt}&rdquo;
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0 transform group-hover:translate-x-1 transition-transform text-lime-400" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Trust Feature Strip */}
      <div className="mt-8 pt-5 border-t border-emerald-500/20 w-full grid grid-cols-3 gap-2 text-center text-slate-400 text-xs">
        <div className="flex flex-col items-center">
          <Mic className="w-4 h-4 text-lime-400 mb-1" />
          <span className="font-bold text-white">100% Voice Native</span>
          <span className="text-[10px] text-slate-400">Gujarati · Hindi · English</span>
        </div>
        <div className="flex flex-col items-center">
          <Cpu className="w-4 h-4 text-lime-400 mb-1" />
          <span className="font-bold text-white">Deterministic Math</span>
          <span className="text-[10px] text-slate-400">Zero LLM math drift</span>
        </div>
        <div className="flex flex-col items-center">
          <ShieldCheck className="w-4 h-4 text-lime-400 mb-1" />
          <span className="font-bold text-white">Zero Hidden Fees</span>
          <span className="text-[10px] text-slate-400">Transparent line items</span>
        </div>
      </div>
    </div>
  );
};
