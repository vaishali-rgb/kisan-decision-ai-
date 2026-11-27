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
      ? 'Kisan Saathi (Voice Agent)'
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
      <div className="relative overflow-hidden bg-gradient-to-br from-[#09130e] via-[#0e2217] to-[#09130e] text-white rounded-3xl p-4 md:p-5 shadow-2xl border border-emerald-500/40">
        {/* Subtle Ambient Radial Glow */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-lime-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-start gap-3.5 relative z-10">
          {/* Animated Avatar */}
          <div className="relative shrink-0">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-lime-400 text-slate-950 flex items-center justify-center shadow-lg shadow-lime-500/25 ring-2 ring-lime-400/40">
              <Bot className="w-5 h-5 text-slate-950 stroke-[2.5]" />
            </div>
            {isSpeaking && (
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-lime-400 rounded-full ring-2 ring-[#080e0a] animate-ping" />
            )}
          </div>

          <div className="flex-1 text-left min-w-0">
            {/* Top Bar with Status & Waveform */}
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-black uppercase tracking-wider text-lime-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-lime-400" />
                  {agentTitle}
                </span>

                {/* Live Soundwave Visualizer Bars in Electric Lime */}
                {isSpeaking && (
                  <div className="flex items-end gap-1 h-3.5">
                    <span className="w-1 bg-lime-400 rounded-full animate-soundwave-1" />
                    <span className="w-1 bg-lime-400 rounded-full animate-soundwave-2" />
                    <span className="w-1 bg-lime-400 rounded-full animate-soundwave-3" />
                    <span className="w-1 bg-lime-400 rounded-full animate-soundwave-4" />
                    <span className="w-1 bg-lime-400 rounded-full animate-soundwave-5" />
                  </div>
                )}
              </div>

              {/* Replay Button */}
              <button
                onClick={onReplaySpeech}
                aria-label={replayLabel}
                className="inline-flex items-center gap-1.5 text-xs text-slate-200 hover:text-slate-950 bg-white/10 hover:bg-lime-400 px-3 py-1 rounded-full transition-all border border-white/15 active:scale-95 shadow-sm font-bold"
              >
                <Volume2 className={`w-3.5 h-3.5 ${isSpeaking ? 'text-lime-300 animate-pulse' : 'text-slate-300'}`} />
                <span className="font-bold text-[11px]">{replayLabel}</span>
              </button>
            </div>

            {/* Agent Speech Prose with Ultra-Defined Legible Font */}
            <p className="text-white text-sm md:text-base leading-relaxed font-medium">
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
                className="text-xs font-bold bg-[#14281d] hover:bg-lime-400 hover:text-slate-950 text-slate-200 px-3 py-1.5 rounded-xl border border-emerald-500/30 transition-all active:scale-95 shadow-sm"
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
