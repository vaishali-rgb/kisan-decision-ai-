'use client';

import React from 'react';
import { Mic, Volume2, RotateCcw, Sparkles } from 'lucide-react';

interface VoiceControlBarProps {
  isListening: boolean;
  isSpeaking: boolean;
  onToggleMic: () => void;
  onReplaySpeech: () => void;
  onReset: () => void;
}

export const VoiceControlBar: React.FC<VoiceControlBarProps> = ({
  isListening,
  isSpeaking,
  onToggleMic,
  onReplaySpeech,
  onReset,
}) => {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-md bg-slate-900/95 backdrop-blur-md text-white rounded-full px-4 py-2.5 shadow-2xl border border-slate-800 flex items-center justify-between">
      {/* Reset Consultation */}
      <button
        onClick={onReset}
        title="नई बातचीत शुरू करें"
        className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white px-2.5 py-1.5 rounded-full hover:bg-slate-800 transition-all active:scale-95"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">शुरू से</span>
      </button>

      {/* Primary Center Mic Trigger */}
      <button
        onClick={onToggleMic}
        className={`flex items-center gap-2 px-5 py-2 rounded-full font-bold text-xs transition-all transform active:scale-95 shadow-md ${
          isListening
            ? 'bg-rose-600 text-white ring-4 ring-rose-300 animate-pulse'
            : 'bg-emerald-600 hover:bg-emerald-500 text-white'
        }`}
      >
        <Mic className={`w-4 h-4 ${isListening ? 'animate-bounce' : ''}`} />
        <span>{isListening ? 'रुकें' : 'बोलें (माइक)'}</span>
      </button>

      {/* Voice Replay Trigger */}
      <button
        onClick={onReplaySpeech}
        title="सलाह फिर से सुनें"
        className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white px-2.5 py-1.5 rounded-full hover:bg-slate-800 transition-all active:scale-95"
      >
        <Volume2 className={`w-3.5 h-3.5 ${isSpeaking ? 'text-emerald-400 animate-pulse' : ''}`} />
        <span className="hidden sm:inline">सुनें</span>
      </button>
    </div>
  );
};
