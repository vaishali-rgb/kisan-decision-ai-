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
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-md bg-slate-900/95 backdrop-blur-xl text-white rounded-full px-4 py-2.5 shadow-2xl border border-emerald-500/30 flex items-center justify-between">
      {/* Reset Consultation */}
      <button
        onClick={onReset}
        title={resetLabel}
        className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-white px-3 py-1.5 rounded-full hover:bg-slate-800 transition-all active:scale-95"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span className="font-semibold">{resetLabel}</span>
      </button>

      {/* Primary Center Mic Trigger */}
      <button
        onClick={onToggleMic}
        className={`flex items-center gap-2 px-5 py-2 rounded-full font-black text-xs transition-all transform active:scale-95 shadow-lg ${
          isListening
            ? 'bg-rose-600 text-white ring-4 ring-rose-300/80 animate-pulse'
            : 'bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white shadow-emerald-500/20'
        }`}
      >
        <Mic className={`w-4 h-4 ${isListening ? 'animate-bounce text-white' : 'text-white'}`} />
        <span className="tracking-wide uppercase text-[11px]">{speakLabel}</span>
      </button>

      {/* Voice Replay Trigger */}
      <button
        onClick={onReplaySpeech}
        title={listenLabel}
        className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-white px-3 py-1.5 rounded-full hover:bg-slate-800 transition-all active:scale-95"
      >
        <Volume2 className={`w-3.5 h-3.5 ${isSpeaking ? 'text-emerald-400 animate-pulse' : ''}`} />
        <span className="font-semibold">{listenLabel}</span>
      </button>
    </div>
  );
};
