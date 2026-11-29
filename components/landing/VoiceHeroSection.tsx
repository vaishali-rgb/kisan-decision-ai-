'use client';

import React from 'react';
import { Mic, Send } from 'lucide-react';

interface VoiceHeroSectionProps {
  isListening: boolean;
  transcript?: string;
  onMicClick: () => void;
  typedQuestion: string;
  setTypedQuestion: (q: string) => void;
  onTextSubmit: (e: React.FormEvent) => void;
  onQuickPrompt: (p: string) => void;
  onNavigateDashboard: () => void;
  t: {
    greeting1: string;
    greeting2: string;
    subtitle: string;
    tapToSpeak: string;
    languagesText: string;
    inputPlaceholder: string;
    askButton: string;
    quickMandiPrices: string;
    quickCropAdvice: string;
    quickSellingRec: string;
  };
}

export const VoiceHeroSection: React.FC<VoiceHeroSectionProps> = ({
  isListening,
  transcript,
  onMicClick,
  typedQuestion,
  setTypedQuestion,
  onTextSubmit,
  onQuickPrompt,
  onNavigateDashboard,
  t,
}) => {
  return (
    <>
      {/* Main Heading */}
      <div className="mb-2">
        <h1 className="text-3xl sm:text-4xl md:text-[44px] font-extrabold text-[#1B4D3E] tracking-tight leading-tight">
          {t.greeting1} {t.greeting2}
        </h1>

        <p className="text-xs sm:text-sm md:text-base text-[#374151] font-medium mt-1.5 max-w-lg mx-auto">
          {t.subtitle}
        </p>
      </div>

      {/* Voice Assistant Circle (Concentric Rings with Forest Green Mic Button) */}
      <div className="my-2.5 sm:my-3.5 flex flex-col items-center">
        <div className="relative flex items-center justify-center">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border border-[#D5E7DA] bg-[#E8F3EB]/40 flex items-center justify-center transition-all duration-300">
            <div className="w-22 h-22 sm:w-24 sm:h-24 rounded-full border border-[#B7DBC2] bg-[#E8F3EB]/70 flex items-center justify-center">
              <button
                type="button"
                onClick={onMicClick}
                className={`w-16 h-16 sm:w-18 sm:h-18 rounded-full flex items-center justify-center shadow-md cursor-pointer transition-all active:scale-95 z-10 ${
                  isListening
                    ? 'bg-[#C53030] text-white ring-4 ring-[#C53030]/25 animate-pulse'
                    : 'bg-[#1E4630] hover:bg-[#163524] text-white'
                }`}
                aria-label="Tap to Speak"
              >
                <Mic className={`w-8 h-8 text-white ${isListening ? 'animate-bounce' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        <div className={`mt-2.5 px-4 py-1.5 rounded-full font-bold text-xs sm:text-sm shadow-2xs max-w-md truncate text-center ${
          isListening ? 'bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA]' : 'bg-[#E8F3EB] text-[#1E4630]'
        }`}>
          {isListening ? (transcript ? `"${transcript}"` : t.tapToSpeak || 'Listening... Speak now') : t.tapToSpeak}
        </div>
        {isListening && (
          <span className="text-[11px] text-[#2D6A4F] mt-1 font-semibold animate-pulse">
            बोलने के बाद रुकें या दोबारा दबाएं • Listening... (Tap when done)
          </span>
        )}
      </div>

      {/* Manual Rounded Text Input */}
      <form onSubmit={onTextSubmit} className="w-full max-w-xl mx-auto mt-1 mb-2.5">
        <div className="flex items-center bg-white/95 backdrop-blur-xs border border-[#DCE4DF] rounded-full pl-5 pr-1.5 py-1.5 shadow-2xs focus-within:border-[#1E4630] transition-colors">
          <input
            type="text"
            value={typedQuestion}
            onChange={(e) => setTypedQuestion(e.target.value)}
            placeholder={t.inputPlaceholder}
            className="flex-1 min-w-0 bg-transparent text-xs sm:text-sm text-[#1F2923] placeholder:text-[#6B7280] font-medium px-1 focus:outline-none"
          />
          <button
            type="submit"
            className="px-5 py-2 rounded-full bg-[#1E4630] hover:bg-[#163524] active:scale-95 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 shadow-xs"
          >
            <span>{t.askButton}</span>
            <Send className="w-3.5 h-3.5 text-white" />
          </button>
        </div>
      </form>

      {/* Quick Actions Row */}
      <div className="flex items-center justify-center gap-3 sm:gap-5 text-xs sm:text-sm font-semibold text-[#1E4630] mb-3">
        <button
          type="button"
          onClick={() => onQuickPrompt('मंडी का आज क्या भाव है')}
          className="flex items-center gap-1.5 hover:opacity-80 transition-opacity cursor-pointer"
        >
          <span className="text-base">🏪</span>
          <span>{t.quickMandiPrices}</span>
        </button>

        <span className="text-[#C5D9C8]">|</span>

        <button
          type="button"
          onClick={() => onQuickPrompt('मेरी फसल के लिए खाद और कीट नियंत्रण की सलाह दें')}
          className="flex items-center gap-1.5 hover:opacity-80 transition-opacity cursor-pointer"
        >
          <span className="text-base">🌱</span>
          <span>{t.quickCropAdvice}</span>
        </button>

        <span className="text-[#C5D9C8]">|</span>

        <button
          type="button"
          onClick={onNavigateDashboard}
          className="flex items-center gap-1.5 hover:opacity-80 transition-opacity cursor-pointer"
        >
          <span className="text-base">🏆</span>
          <span>{t.quickSellingRec}</span>
        </button>
      </div>
    </>
  );
};
