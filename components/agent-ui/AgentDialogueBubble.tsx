'use client';

import React from 'react';
import { Bot, Volume2 } from 'lucide-react';

interface AgentDialogueBubbleProps {
  speechText: string;
  onReplaySpeech: () => void;
  isSpeaking: boolean;
  quickChips?: { label: string; textToSubmit: string }[];
  onSelectChip?: (text: string) => void;
}

export const AgentDialogueBubble: React.FC<AgentDialogueBubbleProps> = ({
  speechText,
  onReplaySpeech,
  isSpeaking,
  quickChips,
  onSelectChip,
}) => {
  return (
    <div className="w-full max-w-xl mx-auto my-3 animate-fade-up">
      <div className="bg-slate-900 text-white rounded-2xl p-4 md:p-5 shadow-lg relative border border-slate-800">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-md">
            <Bot className="w-5 h-5" />
          </div>

          <div className="flex-1 text-left">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                निर्णय साथी (AI Agent Voice)
              </span>
              <button
                onClick={onReplaySpeech}
                aria-label="फिर से सुनें"
                className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 px-2.5 py-1 rounded-full transition-all"
              >
                <Volume2 className={`w-3.5 h-3.5 ${isSpeaking ? 'text-emerald-400 animate-pulse' : ''}`} />
                <span>{isSpeaking ? 'बोल रहे हैं...' : 'फिर से सुनें'}</span>
              </button>
            </div>
            <p className="text-slate-100 text-sm md:text-base leading-relaxed font-normal">
              {speechText}
            </p>
          </div>
        </div>

        {/* Quick Clickable One-Tap Voice Chips */}
        {quickChips && quickChips.length > 0 && (
          <div className="mt-3 pt-3 border-t border-slate-800/80 flex flex-wrap gap-2">
            {quickChips.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => onSelectChip?.(chip.textToSubmit)}
                className="text-xs bg-slate-800 hover:bg-emerald-700 text-slate-200 hover:text-white px-3 py-1.5 rounded-lg border border-slate-700 transition-all active:scale-95"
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
