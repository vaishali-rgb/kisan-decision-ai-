'use client';

import React from 'react';
import { Mic, Square } from 'lucide-react';

interface VoicePulseIndicatorProps {
  transcript: string;
  onStopListening: () => void;
}

export const VoicePulseIndicator: React.FC<VoicePulseIndicatorProps> = ({
  transcript,
  onStopListening,
}) => {
  return (
    <div className="w-full max-w-lg mx-auto flex flex-col items-center my-4 animate-fade-up">
      {/* Live Audio Visualizer Bars */}
      <div className="flex items-center gap-1.5 h-12 mb-4">
        {[40, 75, 55, 90, 60, 85, 45, 95, 70, 50].map((h, i) => (
          <div
            key={i}
            className="w-1.5 bg-emerald-500 rounded-full animate-pulse"
            style={{
              height: `${h}%`,
              animationDelay: `${i * 0.1}s`,
              animationDuration: '0.8s',
            }}
          />
        ))}
      </div>

      {/* Live Transcript Display Box */}
      <div className="w-full bg-emerald-50/80 border border-emerald-200 rounded-2xl p-4 shadow-inner mb-4 text-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800 block mb-1">
          🔴 सुन रहे हैं (आवाज रिकॉर्ड हो रही है)...
        </span>
        <p className="text-base md:text-lg text-slate-800 font-medium min-h-[2.5rem]">
          {transcript ? `“${transcript}”` : 'अपनी फसल, वजन या भाव बोलें...'}
        </p>
      </div>

      {/* Stop Speaking Button */}
      <button
        onClick={onStopListening}
        className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2 rounded-full shadow-md active:scale-95 transition-all"
      >
        <Square className="w-3.5 h-3.5 fill-current" />
        <span>बोलना पूरा हुआ (रुकें)</span>
      </button>
    </div>
  );
};
