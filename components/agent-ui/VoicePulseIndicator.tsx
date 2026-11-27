'use client';

import React from 'react';
import { Mic, Square, Sparkles } from 'lucide-react';

interface VoicePulseIndicatorProps {
  transcript: string;
  onStopListening: () => void;
  activeLanguage?: 'gu' | 'hi' | 'en';
}

export const VoicePulseIndicator: React.FC<VoicePulseIndicatorProps> = ({
  transcript,
  onStopListening,
  activeLanguage = 'hi',
}) => {
  const listeningTag =
    activeLanguage === 'gu'
      ? 'સાંભળી રહ્યા છીએ (અવાજ રેકોર્ડ થઈ રહ્યો છે)...'
      : activeLanguage === 'en'
      ? 'Listening (Recording your voice)...'
      : 'सुन रहे हैं (आवाज़ रिकॉर्ड हो रही है)...';

  const placeholderText =
    activeLanguage === 'gu'
      ? 'તમારો પાક, જથ્થો કે ભાવ બોલો...'
      : activeLanguage === 'en'
      ? 'Speak your crop, quantity, or price...'
      : 'अपनी फसल, वजन या भाव बोलें...';

  const stopLabel =
    activeLanguage === 'gu'
      ? 'બોલવાનું પૂરું થયું (રુકશો)'
      : activeLanguage === 'en'
      ? 'Done Speaking (Stop)'
      : 'बोलना पूरा हुआ (रुकें)';

  return (
    <div className="w-full max-w-lg mx-auto flex flex-col items-center my-6 animate-fade-up">
      {/* Live Audio Visualizer Bars */}
      <div className="flex items-center gap-1.5 h-14 mb-4">
        {[30, 65, 45, 90, 75, 100, 70, 85, 50, 95, 60, 40].map((h, i) => (
          <div
            key={i}
            className="w-1.5 bg-gradient-to-t from-emerald-600 to-teal-400 rounded-full animate-pulse shadow-xs"
            style={{
              height: `${h}%`,
              animationDelay: `${i * 0.08}s`,
              animationDuration: '0.7s',
            }}
          />
        ))}
      </div>

      {/* Live Transcript Display Box */}
      <div className="w-full bg-gradient-to-br from-emerald-50 via-white to-emerald-50/60 border-2 border-emerald-300 rounded-3xl p-5 shadow-lg shadow-emerald-500/10 mb-5 text-center">
        <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200 mb-2">
          <span className="w-2 h-2 rounded-full bg-rose-600 animate-ping" />
          <span>{listeningTag}</span>
        </div>
        <p className="text-base md:text-lg text-slate-800 font-bold min-h-[3rem] flex items-center justify-center italic">
          {transcript ? `“${transcript}”` : placeholderText}
        </p>
      </div>

      {/* Stop Speaking Button */}
      <button
        onClick={onStopListening}
        className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-black px-6 py-2.5 rounded-full shadow-lg active:scale-95 transition-all"
      >
        <Square className="w-3.5 h-3.5 fill-current text-rose-400" />
        <span>{stopLabel}</span>
      </button>
    </div>
  );
};
