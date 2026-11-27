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
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-[#072418] to-slate-900 text-white rounded-3xl p-4 md:p-5 shadow-xl border border-emerald-500/30">
        {/* Subtle Ambient Radial Glow */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-start gap-3 relative z-10">
          {/* Animated Avatar */}
          <div className="relative shrink-0">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 ring-2 ring-emerald-400/40">
              <Bot className="w-5 h-5 text-white" />
            </div>
            {isSpeaking && (
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-400 rounded-full ring-2 ring-slate-900 animate-ping" />
            )}
          </div>

          <div className="flex-1 text-left min-w-0">
            {/* Top Bar with Status & Waveform */}
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-emerald-400" />
                  {agentTitle}
                </span>

                {/* Live Soundwave Visualizer Bars */}
                {isSpeaking && (
                  <div className="flex items-end gap-0.5 h-3">
                    <span className="w-1 bg-emerald-400 rounded-full animate-soundwave-1" />
                    <span className="w-1 bg-emerald-400 rounded-full animate-soundwave-2" />
                    <span className="w-1 bg-emerald-400 rounded-full animate-soundwave-3" />
                    <span className="w-1 bg-emerald-400 rounded-full animate-soundwave-4" />
                    <span className="w-1 bg-emerald-400 rounded-full animate-soundwave-5" />
                  </div>
                )}
              </div>

              {/* Replay Button */}
              <button
                onClick={onReplaySpeech}
                aria-label={replayLabel}
                className="inline-flex items-center gap-1.5 text-xs text-slate-200 hover:text-white bg-white/10 hover:bg-emerald-600/40 px-3 py-1 rounded-full transition-all border border-white/10 active:scale-95 shadow-sm"
              >
                <Volume2 className={`w-3.5 h-3.5 ${isSpeaking ? 'text-emerald-400 animate-pulse' : 'text-slate-300'}`} />
                <span className="font-semibold text-[11px]">{replayLabel}</span>
              </button>
            </div>

            {/* Agent Speech Prose */}
            <p className="text-slate-100 text-sm md:text-base leading-relaxed font-normal">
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
                className="text-xs font-semibold bg-white/10 hover:bg-emerald-600 text-slate-200 hover:text-white px-3 py-1.5 rounded-xl border border-white/15 transition-all active:scale-95 shadow-sm"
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
