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
        gu: 'મુખ્ય રાઉન્ડ 2 કેસ સ્ટડી',
        hi: 'मुख्य राउंड 2 केस स्टडी',
        en: 'Primary Round 2 Case Study',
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
        gu: 'બારડોલી અનાજ મંડી',
        hi: 'बारडोली अनाज मंडी',
        en: 'Bardoli Grain Mandi',
      },
      metrics: {
        gu: '10 ક્વિન્ટલ · ₹2,500 ગામનો ભાવ · કોઈ ઉતાવળ નથી',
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
        gu: 'સુરત એપીએમસી સરખામણી',
        hi: 'सूरत एपीएमसी तुलना',
        en: 'Surat APMC vs Farmgate',
      },
      metrics: {
        gu: '20 ક્વિન્ટલ · ₹1,400 સ્થાનિક વેપારી ભાવ',
        hi: '20 क्विंटल · ₹1,400 लोकल व्यापारी भाव',
        en: '20 Quintals · ₹1,400 Local Trader Offer',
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
        gu: 'ઉચ્ચ મૂલ્યવાળો બાગાયતી પાક',
        hi: 'हाई-वैल्यू फल मंडी',
        en: 'Premium High-Value Fruit Yard',
      },
      metrics: {
        gu: '20 ક્વિન્ટલ · શ્રેષ્ઠ બજારની શોધ',
        hi: '20 क्विंटल · सबसे ज्यादा फायदे वाला बाजार',
        en: '20 Quintals · Seeking Best Realization',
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
      {/* Emblem / Badge */}
      <div className="inline-flex items-center gap-2 bg-emerald-100/90 text-emerald-800 text-xs md:text-sm font-semibold px-3.5 py-1.5 rounded-full mb-5 border border-emerald-300/80 shadow-sm">
        <Sparkles className="w-4 h-4 text-emerald-600 animate-pulse" />
        <span>Bharat Voice-First AI · Scaler × Wispr</span>
      </div>

      <h1 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900 mb-2.5">
        {activeLanguage === 'gu'
          ? 'કિસાન નિર્ણય AI'
          : activeLanguage === 'en'
          ? 'Kisan Decision AI'
          : 'किसान निर्णय AI'}
      </h1>

      <p className="text-slate-600 text-sm md:text-base mb-7 leading-relaxed max-w-md">
        {activeLanguage === 'gu' ? (
          <>
            ક્યારે, ક્યાં અને કેવી રીતે વેચવું? કોઈ ફોર્મ કે મેનૂની જરૂર નથી—
            <strong className="text-emerald-800 font-bold"> ફક્ત બોલીને જણાવો.</strong>
          </>
        ) : activeLanguage === 'en' ? (
          <>
            When, where, and how to sell? No forms or complex menus—
            <strong className="text-emerald-800 font-bold"> just speak naturally.</strong>
          </>
        ) : (
          <>
            कब, कहां और कैसे बेचें? किसी फॉर्म या मेनू की ज़रूरत नहीं—
            <strong className="text-emerald-800 font-bold"> बस बोलकर बताएं।</strong>
          </>
        )}
      </p>

      {/* Hero Visual Voice Orb */}
      <div className="relative mb-8 flex flex-col items-center">
        {/* Ambient Glow Circles */}
        <div
          className={`absolute inset-0 rounded-full blur-2xl transition-all duration-700 pointer-events-none ${
            isListening ? 'bg-rose-500/30 scale-125' : 'bg-emerald-500/20 scale-110'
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
              ? 'bg-gradient-to-tr from-rose-600 to-rose-500 text-white mic-ripple ring-8 ring-rose-200'
              : 'bg-gradient-to-tr from-emerald-700 via-emerald-600 to-teal-500 text-white hover:scale-105 shadow-emerald-700/35 border-4 border-white/80 ring-4 ring-emerald-500/20'
          }`}
        >
          <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center mb-1 backdrop-blur-sm">
            <Mic className={`w-8 h-8 ${isListening ? 'animate-bounce text-white' : 'text-white'}`} />
          </div>
          <span className="text-[11px] md:text-xs font-black tracking-wider uppercase drop-shadow-sm">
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

        <p className="text-[11px] text-slate-500 font-medium mt-3">
          {activeLanguage === 'gu'
            ? '🎙️ ગુજરાતી, હિન્દી કે અંગ્રેજીમાં કોઈપણ વાક્ય બોલો'
            : activeLanguage === 'en'
            ? '🎙️ Speak freely in Gujarati, Hindi or English'
            : '🎙️ गुजराती, हिंदी या अंग्रेजी में खुलकर बोलें'}
        </p>
      </div>

      {/* Interactive Crop Scenario Tiles */}
      <div className="w-full text-left">
        <div className="flex items-center justify-between mb-3 px-1">
          <p className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
            <Volume2 className="w-4 h-4 text-emerald-600" />
            <span>
              {activeLanguage === 'gu'
                ? 'અથવા સીધા ઉદાહરણથી અજમાવો (One-Tap Test):'
                : activeLanguage === 'en'
                ? 'Or test with one of these real scenarios:'
                : 'या इनमें से किसी परिदृश्य पर टैप करके जांचें:'}
            </span>
          </p>
          <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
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
                onClick={() => onSelectSamplePrompt(prompt)}
                className={`group relative text-left p-3.5 rounded-2xl transition-all duration-200 border text-slate-800 active:scale-[0.98] ${
                  sc.isPrimary
                    ? 'bg-gradient-to-br from-emerald-50 via-white to-emerald-50/60 border-emerald-300 ring-2 ring-emerald-500/20 shadow-md shadow-emerald-700/5'
                    : 'bg-white hover:bg-slate-50/80 border-slate-200/90 shadow-sm'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xl shrink-0">{sc.cropEmoji}</span>
                    <span className="font-bold text-xs md:text-sm text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {name}
                    </span>
                  </div>
                  <span
                    className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${
                      sc.isPrimary
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-slate-100 text-slate-600 border-slate-200'
                    }`}
                  >
                    {badge}
                  </span>
                </div>

                <div className="text-[11px] text-slate-600 font-medium mb-2 leading-tight">
                  {metrics}
                </div>

                <div className="flex items-center justify-between text-[11px] text-emerald-700 font-bold border-t border-slate-100 pt-2">
                  <span className="truncate max-w-[85%] text-slate-500 font-normal italic">
                    &ldquo;{prompt}&rdquo;
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Trust Feature Strip */}
      <div className="mt-8 pt-4 border-t border-slate-200/80 w-full grid grid-cols-3 gap-2 text-center text-slate-500 text-[11px]">
        <div className="flex flex-col items-center">
          <Mic className="w-4 h-4 text-emerald-600 mb-0.5" />
          <span className="font-semibold text-slate-700">100% Voice Native</span>
          <span className="text-[10px] text-slate-400">Gujarati · Hindi · English</span>
        </div>
        <div className="flex flex-col items-center">
          <Cpu className="w-4 h-4 text-emerald-600 mb-0.5" />
          <span className="font-semibold text-slate-700">Deterministic Math</span>
          <span className="text-[10px] text-slate-400">Zero AI calculation drift</span>
        </div>
        <div className="flex flex-col items-center">
          <ShieldCheck className="w-4 h-4 text-emerald-600 mb-0.5" />
          <span className="font-semibold text-slate-700">Zero Hidden Fees</span>
          <span className="text-[10px] text-slate-400">Transparent deduction list</span>
        </div>
      </div>
    </div>
  );
};
