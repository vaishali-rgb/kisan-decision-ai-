'use client';

import React from 'react';
import { Mic, Volume2, RotateCcw } from 'lucide-react';

interface VoiceControlBarProps {
  isListening: boolean;
  isSpeaking: boolean;
  onToggleMic: () => void;
  onReplaySpeech: () => void;
  onReset: () => void;
  activeLanguage?: 'gu' | 'hi' | 'en';
}

export const VoiceControlBar: React.FC<VoiceControlBarProps> = ({
  isListening,
  isSpeaking,
  onToggleMic,
  onReplaySpeech,
  onReset,
  activeLanguage = 'hi',
}) => {
  const resetLabel =
    activeLanguage === 'gu' ? 'શરૂથી' : activeLanguage === 'en' ? 'Reset' : 'शुरू से';
  const speakLabel =
    activeLanguage === 'gu'
      ? isListening
        ? 'સાંભળી રહ્યા છીએ...'
        : 'બોલો (માઇક)'
      : activeLanguage === 'en'
      ? isListening
        ? 'Listening...'
        : 'Speak (Mic)'
      : isListening
      ? 'सुन रहे हैं...'
      : 'बोलें (माइक)';
  const listenLabel =
    activeLanguage === 'gu' ? 'સાંભળો' : activeLanguage === 'en' ? 'Listen' : 'सुनें';

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-md bg-[#09140e]/95 backdrop-blur-2xl text-white rounded-full px-4 py-2.5 shadow-2xl border border-lime-400/40 flex items-center justify-between">
      {/* Reset Consultation */}
      <button
        onClick={onReset}
        title={resetLabel}
        className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-white px-3 py-1.5 rounded-full hover:bg-white/10 transition-all active:scale-95"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span className="font-bold">{resetLabel}</span>
      </button>

      {/* Primary Center Mic Trigger */}
      <button
        onClick={onToggleMic}
        className={`flex items-center gap-2 px-5 py-2 rounded-full font-black text-xs transition-all transform active:scale-95 shadow-xl ${
          isListening
            ? 'bg-rose-600 text-white ring-4 ring-rose-400/50 animate-pulse'
            : 'bg-gradient-to-r from-emerald-500 via-emerald-400 to-lime-400 hover:from-emerald-400 hover:to-lime-300 text-slate-950 shadow-lime-400/30'
        }`}
      >
        <Mic className={`w-4 h-4 ${isListening ? 'animate-bounce text-white' : 'text-slate-950 stroke-[2.5]'}`} />
        <span className="tracking-wide uppercase text-[11px] text-slate-950">{speakLabel}</span>
      </button>

      {/* Voice Replay Trigger */}
      <button
        onClick={onReplaySpeech}
        title={listenLabel}
        className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-white px-3 py-1.5 rounded-full hover:bg-white/10 transition-all active:scale-95"
      >
        <Volume2 className={`w-3.5 h-3.5 ${isSpeaking ? 'text-lime-400 animate-pulse' : ''}`} />
        <span className="font-bold">{listenLabel}</span>
      </button>
    </div>
  );
};
