'use client';

import React from 'react';
import { Mic, Sparkles, Volume2 } from 'lucide-react';

interface WelcomeBannerProps {
  onStartListening: () => void;
  onSelectSamplePrompt: (prompt: string) => void;
  isListening: boolean;
}

export const WelcomeBanner: React.FC<WelcomeBannerProps> = ({
  onStartListening,
  onSelectSamplePrompt,
  isListening,
}) => {
  const samplePrompts = [
    'मेरे पास 20 क्विंटल केला है, लोकल व्यापारी 1400 दे रहा है, पैसा आज ही चाहिए',
    'मेरे पास 6 क्विंटल भिंडी है, लोकल व्यापारी 2550 दे रहा है, पैसा आज ही चाहिए',
    '10 क्विंटल गेहूं बेचना है, गांव में 2500 का भाव मिल रहा है',
    'I have 15 quintals of banana, local rate is 1400',
  ];

  return (
    <div className="flex flex-col items-center justify-center text-center px-4 py-8 max-w-xl mx-auto animate-fade-up">
      {/* Emblem / Badge */}
      <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs md:text-sm font-semibold px-3 py-1.5 rounded-full mb-6 border border-emerald-200">
        <Sparkles className="w-4 h-4 text-emerald-600" />
        <span>Bharat Voice-First AI · Scaler × Wispr</span>
      </div>

      <h1 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900 mb-3">
        किसान निर्णय AI
      </h1>
      <p className="text-slate-600 text-base md:text-lg mb-8 leading-relaxed max-w-md">
        कब, कहां और कैसे बेचें? किसी फॉर्म या मेनू की ज़रूरत नहीं—
        <strong className="text-emerald-800 font-semibold"> बस बोलकर बताएं।</strong>
      </p>

      {/* Main Microphone Button */}
      <div className="relative mb-10">
        <button
          onClick={onStartListening}
          aria-label="बोलने के लिए माइक दबाएं"
          className={`w-28 h-28 md:w-32 md:h-32 rounded-full flex flex-col items-center justify-center shadow-2xl transition-all duration-300 transform active:scale-95 ${
            isListening
              ? 'bg-rose-600 text-white mic-ripple ring-8 ring-rose-200'
              : 'bg-emerald-600 hover:bg-emerald-700 text-white hover:scale-105 shadow-emerald-700/30'
          }`}
        >
          <Mic className={`w-12 h-12 mb-1 ${isListening ? 'animate-bounce' : ''}`} />
          <span className="text-xs font-bold uppercase tracking-wider">
            {isListening ? 'सुन रहे हैं...' : 'माइक दबाएं'}
          </span>
        </button>
      </div>

      {/* Quick Prompts */}
      <div className="w-full">
        <p className="text-xs text-slate-500 font-medium mb-3 flex items-center justify-center gap-1.5">
          <Volume2 className="w-3.5 h-3.5 text-slate-400" />
          <span>या इनमें से किसी एक उदाहरण पर टैप करें:</span>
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
