'use client';

import React from 'react';
import { Bot, Volume2, Sparkles, RotateCcw } from 'lucide-react';

interface AgentDialogueBubbleProps {
  speechText: string;
  onReplaySpeech: () => void;
  isSpeaking: boolean;
  activeLanguage?: 'gu' | 'hi' | 'en';
  quickChips?: { label: string; textToSubmit: string }[];
  onSelectChip?: (text: string) => void;
}

export const AgentDialogueBubble: React.FC<AgentDialogueBubbleProps> = ({
  speechText,
  onReplaySpeech,
  isSpeaking,
  activeLanguage = 'hi',
  quickChips,
  onSelectChip,
}) => {
  const agentTitle =
    activeLanguage === 'gu'
      ? 'નિર્ણય સાથી (AI Voice Assistant)'
      : activeLanguage === 'en'
      ? 'Kisan Saathi (Voice Assistant)'
      : 'निर्णय साथी (AI Voice Assistant)';

  const replayLabel =
    activeLanguage === 'gu'
      ? isSpeaking
        ? 'બોલી રહ્યા છીએ...'
        : 'ફરીથી સાંભળો'
      : activeLanguage === 'en'
      ? isSpeaking
        ? 'Speaking...'
        : 'Listen Again'
      : isSpeaking
      ? 'बोल रहे हैं...'
      : 'फिर से सुनें';

  return (
    <div className="w-full max-w-xl mx-auto my-3 animate-fade-up">
      <div className="bg-[#172338] text-white rounded-3xl p-5 md:p-6 shadow-md border border-[#299B62]/30 text-left relative overflow-hidden">
        {/* Subtle Ambient Radial Glow */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#299B62]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-start gap-3.5 relative z-10">
          {/* Animated Avatar */}
          <div className="relative shrink-0">
            <div className="w-10 h-10 rounded-2xl bg-[#145A3A] text-white flex items-center justify-center shadow-xs border border-[#299B62]/40">
              <Bot className="w-5 h-5 text-white" />
            </div>
            {isSpeaking && (
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-[#299B62] rounded-full ring-2 ring-[#172338] animate-ping" />
            )}
          </div>

          <div className="flex-1 text-left min-w-0">
            {/* Top Bar with Status & Waveform */}
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-black uppercase tracking-wider text-[#299B62] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#299B62]" />
                  {agentTitle}
                </span>

                {/* Live Soundwave Visualizer Bars */}
                {isSpeaking && (
                  <div className="flex items-end gap-1 h-3">
                    <span className="w-1 bg-[#299B62] rounded-full animate-soundwave-1" />
                    <span className="w-1 bg-[#299B62] rounded-full animate-soundwave-2" />
                    <span className="w-1 bg-[#299B62] rounded-full animate-soundwave-3" />
                    <span className="w-1 bg-[#299B62] rounded-full animate-soundwave-4" />
                    <span className="w-1 bg-[#299B62] rounded-full animate-soundwave-5" />
                  </div>
                )}
              </div>

              {/* Replay Button */}
              <button
                onClick={onReplaySpeech}
                aria-label={replayLabel}
                className="inline-flex items-center gap-1.5 text-xs text-slate-200 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full transition-all border border-white/15 active:scale-95 shadow-xs font-bold"
              >
                <Volume2 className={`w-3.5 h-3.5 ${isSpeaking ? 'text-[#299B62] animate-pulse' : 'text-slate-300'}`} />
                <span className="font-bold text-[11px]">{replayLabel}</span>
              </button>
            </div>

            {/* Agent Speech Prose with Crisp High-Contrast White Font */}
            <p className="text-white text-sm md:text-base leading-relaxed font-normal">
              {speechText}
            </p>
          </div>
        </div>

        {/* Quick Clickable One-Tap Voice Chips */}
        {quickChips && quickChips.length > 0 && (
          <div className="mt-3.5 pt-3 border-t border-white/10 flex flex-wrap gap-2 relative z-10">
            {quickChips.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => onSelectChip?.(chip.textToSubmit)}
                className="text-xs font-bold bg-white/10 hover:bg-[#145A3A] text-slate-200 hover:text-white px-3 py-1.5 rounded-xl border border-white/15 transition-all active:scale-95 shadow-xs"
              >
                {chip.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
