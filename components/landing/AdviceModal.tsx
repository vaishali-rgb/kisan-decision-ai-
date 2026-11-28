'use client';

import React from 'react';
import { Sprout, Volume2, Play, Pause, ArrowRight, X } from 'lucide-react';

interface AdviceModalProps {
  isOpen: boolean;
  onClose: () => void;
  transcript: string;
  recommendedMandiName: string;
  dynamicExtraProfit: number;
  agentSpeechText: string;
  isSpeaking: boolean;
  isAudioPaused: boolean;
  onReplaySpeech: () => void;
  onPauseSpeech: () => void;
  onResumeSpeech: () => void;
  onNavigateDashboard: () => void;
  t: {
    modalTitle: string;
    listen: string;
    close: string;
    viewInDashboard: string;
    extraProfitText: string;
  };
}

export const AdviceModal: React.FC<AdviceModalProps> = ({
  isOpen,
  onClose,
  transcript,
  recommendedMandiName,
  dynamicExtraProfit,
  agentSpeechText,
  isSpeaking,
  isAudioPaused,
  onReplaySpeech,
  onPauseSpeech,
  onResumeSpeech,
  onNavigateDashboard,
  t,
}) => {
  if (!isOpen || !agentSpeechText) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-white rounded-2xl border-2 border-[#1E4630] p-4 sm:p-5 text-left shadow-2xl relative">
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8E4]">
          <div className="flex items-center gap-2 min-w-0">
            <Sprout className="w-5 h-5 text-[#2D6A4F] shrink-0" />
            <span className="text-sm font-bold text-[#1E4630] truncate">
              {t.modalTitle}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#F3F4F6] text-[#4B5563] hover:text-[#111827] transition-colors cursor-pointer"
            title={t.close}
            aria-label={t.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {transcript && (
          <div className="mt-2 text-xs text-[#4B5563] italic">
            "{transcript}"
          </div>
        )}

        <div className="my-2.5 p-2.5 rounded-xl bg-[#EBF3ED] text-[#1E4630] font-bold text-xs sm:text-sm">
          👉 {recommendedMandiName} — +₹{dynamicExtraProfit} {t.extraProfitText}!
        </div>

        <p className="text-xs sm:text-sm text-[#333333] font-medium leading-relaxed mb-3">
          {agentSpeechText}
        </p>

        <div className="flex items-center justify-between pt-2.5 border-t border-[#E2E8E4]">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onReplaySpeech}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1E4630] hover:bg-[#163524] text-white rounded-lg text-xs font-bold transition-colors cursor-pointer shadow-xs"
            >
              <Volume2 className="w-4 h-4" />
              <span>{t.listen}</span>
            </button>
            {isSpeaking && (
              <button
                type="button"
                onClick={isAudioPaused ? onResumeSpeech : onPauseSpeech}
                className="p-1.5 rounded-lg border border-[#DCE4DF] bg-white text-[#222222] hover:bg-[#F4F8F5] cursor-pointer"
                title={isAudioPaused ? 'Resume' : 'Pause'}
              >
                {isAudioPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onNavigateDashboard}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1E4630] hover:bg-[#163524] text-white font-bold text-xs transition-colors cursor-pointer shadow-xs"
            >
              <span>{t.viewInDashboard}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
