'use client';

import React from 'react';
import { Mic, Sparkles, Volume2, ArrowRight, ShieldCheck, Cpu, ArrowUpRight, Sprout } from 'lucide-react';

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
    <div id="main-voice-hero" className="flex flex-col items-center justify-center text-center px-2 py-2 max-w-xl mx-auto animate-fade-up">
      {/* Section 3.B: HERO SECTION */}
      <div className="w-full bg-gradient-to-b from-[#f4f4ef] via-white to-[#e9ece3] border border-[#D9D5C5] rounded-3xl p-6 md:p-8 mb-7 shadow-xs">
        {/* Subtle Badge */}
        <div className="inline-flex items-center gap-1.5 bg-[#145A3A]/10 text-[#145A3A] text-xs font-bold px-3.5 py-1 rounded-full mb-4 border border-[#145A3A]/20">
          <Sparkles className="w-3.5 h-3.5 text-[#299B62]" />
          <span>Bharat Agricultural Voice AI · Scaler × Wispr</span>
        </div>

        {/* Section 3.B Required Heading with Meadow Serif-Italic Accent */}
        <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-[#11140d] mb-2 leading-tight">
          {activeLanguage === 'gu' ? (
            <>
              તમારા પાક માટે <span className="font-serif-accent font-normal italic text-[#145A3A]">સર્વશ્રેષ્ઠ વેચાણ નિર્ણય</span> લો.
            </>
          ) : activeLanguage === 'en' ? (
            <>
              Make the <span className="font-serif-accent font-normal italic text-[#145A3A]">best decision</span> for your harvest.
            </>
          ) : (
            <>
              अपनी फसल के लिए <span className="font-serif-accent font-normal italic text-[#145A3A]">सबसे सही बिक्री निर्णय</span> लें।
            </>
          )}
        </h1>

        {/* Section 3.B Required Supporting Text */}
        <p className="text-[#3b4234] text-sm md:text-base font-medium max-w-md mx-auto leading-relaxed">
          {activeLanguage === 'gu'
            ? 'સરળતાથી બોલો. મંડીઓની સરખામણી કરો. સાચો ચોખ્ખો નફો સમજો.'
            : activeLanguage === 'en'
            ? 'Speak naturally. Compare markets. Understand your earnings.'
            : 'स्वाभाविक रूप से बोलें। मंडियों की तुलना करें। अपनी वास्तविक कमाई समझें।'}
        </p>
      </div>

      {/* Section 3.C: VOICE INPUT SECTION */}
      <div className="relative mb-8 flex flex-col items-center">
        {/* Ripple pulse ring when listening */}
        <div
          className={`absolute inset-0 rounded-full blur-2xl transition-all duration-700 pointer-events-none ${
            isListening ? 'bg-[#D9534F]/30 scale-125' : 'bg-[#299B62]/15 scale-110'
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
          className={`relative z-10 w-32 h-32 md:w-36 md:h-36 rounded-full flex flex-col items-center justify-center transition-all duration-300 transform active:scale-95 shadow-xl ${
            isListening
              ? 'bg-[#D9534F] text-white mic-ripple ring-8 ring-[#D9534F]/25'
              : 'bg-[#145A3A] hover:bg-[#0C3D2B] text-white hover:scale-105 shadow-[#145A3A]/25 ring-4 ring-[#299B62]/20'
          }`}
        >
          <div className="w-14 h-14 rounded-full bg-white/15 flex items-center justify-center mb-1 backdrop-blur-xs">
            <Mic className={`w-8 h-8 text-white ${isListening ? 'animate-bounce' : 'stroke-[2.5]'}`} />
          </div>
          <span className="text-[11px] md:text-xs font-black tracking-wider uppercase text-white drop-shadow-xs">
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

        <p className="text-xs text-slate-600 font-semibold mt-3.5 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#299B62] animate-pulse"></span>
          <span>
            {activeLanguage === 'gu'
              ? 'ગુજરાતી, હિન્દી કે અંગ્રેજીમાં કોઈપણ વાક્ય બોલો'
              : activeLanguage === 'en'
              ? 'Speak naturally in Gujarati, Hindi or English'
              : 'गुजराती, हिंदी या अंग्रेजी में खुलकर बोलें'}
          </span>
        </p>
      </div>

      {/* Interactive Crop Scenario Tiles */}
      <div className="w-full text-left">
        <div className="flex items-center justify-between mb-3.5 px-1">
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
                    ? 'bg-white border-[#299B62] ring-2 ring-[#299B62]/20 shadow-md'
                    : 'bg-white hover:bg-[#FAF9F4] border-[#D9D5C5] shadow-xs'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl shrink-0">{sc.cropEmoji}</span>
                    <span className="font-bold text-sm md:text-base text-[#172338] group-hover:text-[#145A3A] transition-colors">
                      {name}
                    </span>
                  </div>
                  <span
                    className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full border ${
                      sc.isPrimary
                        ? 'bg-[#145A3A] text-white border-[#145A3A]'
                        : 'bg-[#F1EFE5] text-[#172338] border-[#D9D5C5]'
                    }`}
                  >
                    {badge}
                  </span>
                </div>

                <div className="text-xs text-slate-600 font-medium mb-2.5 leading-snug">
                  {metrics}
                </div>

                <div className="flex items-center justify-between text-xs text-[#145A3A] font-bold border-t border-[#F1EFE5] pt-2">
                  <span className="truncate max-w-[85%] text-slate-500 font-normal italic text-[11px]">
                    &ldquo;{prompt}&rdquo;
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Trust Feature Strip */}
      <div className="mt-8 pt-5 border-t border-[#D9D5C5] w-full grid grid-cols-3 gap-2 text-center text-slate-500 text-xs">
        <div className="flex flex-col items-center">
          <Mic className="w-4 h-4 text-[#145A3A] mb-1" />
          <span className="font-bold text-[#172338]">100% Voice Native</span>
          <span className="text-[10px] text-slate-500">Gujarati · Hindi · English</span>
        </div>
        <div className="flex flex-col items-center">
          <Cpu className="w-4 h-4 text-[#145A3A] mb-1" />
          <span className="font-bold text-[#172338]">Deterministic Math</span>
          <span className="text-[10px] text-slate-500">Zero LLM calculation drift</span>
        </div>
        <div className="flex flex-col items-center">
          <ShieldCheck className="w-4 h-4 text-[#145A3A] mb-1" />
          <span className="font-bold text-[#172338]">Zero Hidden Fees</span>
          <span className="text-[10px] text-slate-500">Transparent deductions</span>
        </div>
      </div>
    </div>
  );
};
