'use client';

import React from 'react';
import { Mic, Sparkles, Volume2 } from 'lucide-react';

interface WelcomeBannerProps {
  onStartListening: () => void;
  onSelectSamplePrompt: (prompt: string) => void;
  isListening: boolean;
  activeLanguage?: 'gu' | 'hi' | 'en';
}

export const WelcomeBanner: React.FC<WelcomeBannerProps> = ({
  onStartListening,
  onSelectSamplePrompt,
  isListening,
  activeLanguage = 'hi',
}) => {
  const samplePromptsGu = [
    'મારી પાસે 20 ક્વિન્ટલ કેળા છે, સ્થાનિક વેપારી 1400 આપે છે, આજે જ પૈસા જોઈએ',
    'મારી પાસે 6 ક્વિન્ટલ ભીંડા છે, સ્થાનિક વેપારી 2550 આપે છે, આજે જ પૈસા જોઈએ',
    '10 ક્વિન્ટલ ઘઉં વેચવા છે, ગામમાં 2500 નો ભાવ મળે છે',
    'મારી પાસે 20 ક્વિન્ટલ બટાકા છે, ક્યાં વેચવાથી વધુ નફો થશે?',
  ];

  const samplePromptsHi = [
    'मेरे पास 20 क्विंटल केला है, लोकल व्यापारी 1400 दे रहा है, पैसा आज ही चाहिए',
    'मेरे पास 6 क्विंटल भिंडी है, लोकल व्यापारी 2550 दे रहा है, पैसा आज ही चाहिए',
    '10 क्विंटल गेहूं बेचना है, गांव में 2500 का भाव मिल रहा है',
    'मेरे पास 20 क्विंटल आलू है, कहां बेचने से सबसे ज्यादा फायदा होगा?',
  ];

  const samplePromptsEn = [
    'I have 20 quintals of banana, local trader is offering 1400, need cash today',
    'I have 6 quintals of okra, local offer is 2550, need cash today',
    'I want to sell 10 quintals of wheat, village price is 2500',
    'I have 20 quintals of strawberry, where should I sell?',
  ];

  const samplePrompts =
    activeLanguage === 'gu'
      ? samplePromptsGu
      : activeLanguage === 'en'
      ? samplePromptsEn
      : samplePromptsHi;

  return (
    <div className="flex flex-col items-center justify-center text-center px-4 py-8 max-w-xl mx-auto animate-fade-up">
      {/* Emblem / Badge */}
      <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs md:text-sm font-semibold px-3 py-1.5 rounded-full mb-6 border border-emerald-200">
        <Sparkles className="w-4 h-4 text-emerald-600" />
        <span>Bharat Voice-First AI · Scaler × Wispr</span>
      </div>

      <h1 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900 mb-3">
        {activeLanguage === 'gu'
          ? 'કિસાન નિર્ણય AI'
          : activeLanguage === 'en'
          ? 'Kisan Decision AI'
          : 'किसान निर्णय AI'}
      </h1>
      <p className="text-slate-600 text-base md:text-lg mb-8 leading-relaxed max-w-md">
        {activeLanguage === 'gu' ? (
          <>
            ક્યારે, ક્યાં અને કેવી રીતે વેચવું? કોઈ ફોર્મ કે મેનૂની જરૂર નથી—
            <strong className="text-emerald-800 font-semibold"> ફક્ત બોલીને જણાવો.</strong>
          </>
        ) : activeLanguage === 'en' ? (
          <>
            When, where, and how to sell? No forms or menus needed—
            <strong className="text-emerald-800 font-semibold"> just speak naturally.</strong>
          </>
        ) : (
          <>
            कब, कहां और कैसे बेचें? किसी फॉर्म या मेनू की ज़रूरत नहीं—
            <strong className="text-emerald-800 font-semibold"> बस बोलकर बताएं।</strong>
          </>
        )}
      </p>

      {/* Main Microphone Button */}
      <div className="relative mb-10">
        <button
          onClick={onStartListening}
          aria-label={
            activeLanguage === 'gu'
              ? 'બોલવા માટે માઇક દબાવો'
              : activeLanguage === 'en'
              ? 'Tap to speak'
              : 'बोलने के लिए माइक दबाएं'
          }
          className={`w-28 h-28 md:w-32 md:h-32 rounded-full flex flex-col items-center justify-center shadow-2xl transition-all duration-300 transform active:scale-95 ${
            isListening
              ? 'bg-rose-600 text-white mic-ripple ring-8 ring-rose-200'
              : 'bg-emerald-600 hover:bg-emerald-700 text-white hover:scale-105 shadow-emerald-700/30'
          }`}
        >
          <Mic className={`w-12 h-12 mb-1 ${isListening ? 'animate-bounce' : ''}`} />
          <span className="text-xs font-bold uppercase tracking-wider">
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
      </div>

      {/* Quick Prompts */}
      <div className="w-full">
        <p className="text-xs text-slate-500 font-medium mb-3 flex items-center justify-center gap-1.5">
          <Volume2 className="w-3.5 h-3.5 text-slate-400" />
          <span>
            {activeLanguage === 'gu'
              ? 'અથવા આમાંથી કોઈ એક ઉદાહરણ પર ટેપ કરો:'
              : activeLanguage === 'en'
              ? 'Or tap one of these voice examples:'
              : 'या इनमें से किसी एक उदाहरण पर टैप करें:'}
          </span>
        </p>
        <div className="flex flex-col gap-2 text-left">
          {samplePrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => onSelectSamplePrompt(prompt)}
              className="text-xs md:text-sm text-slate-700 bg-white hover:bg-emerald-50 hover:text-emerald-800 border border-slate-200 hover:border-emerald-300 rounded-xl px-4 py-2.5 transition-all shadow-sm"
            >
              &ldquo;{prompt}&rdquo;
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
