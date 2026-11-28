'use client';

import React from 'react';
import { Mic, Volume2, VolumeX, Sparkles, Radio } from 'lucide-react';

interface SpeechAdvisorSectionProps {
  transcript: string;
  agentSpeechText: string;
  isListening: boolean;
  isSpeaking: boolean;
  onToggleMic: () => void;
  onReplaySpeech: () => void;
  langCode: 'hi' | 'gu' | 'en';
}

export const SpeechAdvisorSection: React.FC<SpeechAdvisorSectionProps> = ({
  transcript,
  agentSpeechText,
  isListening,
  isSpeaking,
  onToggleMic,
  onReplaySpeech,
  langCode,
}) => {
  const t = {
    userQueryLabel:
      langCode === 'gu'
        ? 'તમારો સવાલ (Speech-to-Text)'
        : langCode === 'en'
        ? 'Your Spoken Query (STT)'
        : 'आपका सवाल (Speech-to-Text)',
    listeningPrompt:
      langCode === 'gu'
        ? 'તમારો અવાજ સાંભળી રહ્યા છીએ... કૃપા કરીને બોલો'
        : langCode === 'en'
        ? 'Listening to your voice... please speak'
        : 'आपकी आवाज़ सुन रहे हैं... कृपया बोलें',
    agentAdviceLabel:
      langCode === 'gu'
        ? 'કિસાન સહાયક સલાહ (AI Advice)'
        : langCode === 'en'
        ? 'Kisan AI Decision Advice'
        : 'किसान सहायक सलाह (AI Advice)',
    speakingBadge:
      langCode === 'gu'
        ? 'અવાજ ચાલી રહ્યો છે...'
        : langCode === 'en'
        ? 'Agent Speaking...'
        : 'सहायक बोल रहे हैं...',
    listenButton:
      langCode === 'gu' ? 'સલાહ સાંભળો' : langCode === 'en' ? 'Listen Advice' : 'सलाह सुनें',
    stopButton:
      langCode === 'gu' ? 'અવાજ રોકો' : langCode === 'en' ? 'Stop Audio' : 'रोकें',
    speakButton:
      langCode === 'gu' ? 'નવો સવાલ બોલો' : langCode === 'en' ? 'Ask by Voice' : 'बोलकर पूछें',
    recordingActive:
      langCode === 'gu' ? 'રેકોર્ડિંગ શરૂ છે' : langCode === 'en' ? 'Listening...' : 'सुन रहे हैं...',
    poweredBy: 'Google Gemini 3.8 Flash + Sarvam Voice',
  };

  const displayText =
    transcript ||
    (langCode === 'gu'
      ? 'મારી પાસે 6 ક્વિન્ટલ ભીંડા છે, સ્થાનિક વેપારી 2550 આપે છે, ક્યાં વેચવું?'
      : langCode === 'en'
      ? 'I have 6 quintals of okra, local trader is offering 2550, where should I sell?'
      : 'मेरे पास 6 क्विंटल भिंडी है लोकल व्यापारी 2550 दे रहा है पैसा आज ही चाहिए');

  const adviceText =
    agentSpeechText ||
    (langCode === 'gu'
      ? 'કિસાન મિત્ર, ગણતરી મુજબ તમારા માટે નવસારી એપીએમસી શ્રેષ્ઠ વિકલ્પ છે.'
      : langCode === 'en'
      ? 'Farmer friend, based on verified freight and cess calculations, Navsari APMC Mandi yields maximum net profit.'
      : 'किसान भाई, हमने हिसाब लगा लिया है। आपके लिए सबसे अच्छा विकल्प नवसारी सब्जी मंडी है।');

  return (
    <div
      className={`rounded-2xl border transition-all duration-300 p-4 sm:p-5 mb-5 shadow-xs ${
        isSpeaking
          ? 'bg-[#F2F8F4] border-[#2D6A4F] ring-2 ring-[#2D6A4F]/20 shadow-md'
          : isListening
          ? 'bg-[#FEF2F2] border-[#DC2626] ring-2 ring-[#DC2626]/20'
          : 'bg-white border-[#E5E7EB]'
      }`}
    >
      {/* Header bar: Titles and Audio/Mic Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E5E7EB]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#E8F3EB] flex items-center justify-center text-[#2D6A4F]">
            <Sparkles className="w-4 h-4 text-[#2D6A4F]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base font-extrabold text-[#1E4630]">
                {t.agentAdviceLabel}
              </h3>
              {isSpeaking && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#2D6A4F] text-white animate-pulse">
                  <Radio className="w-3 h-3 animate-spin" />
                  {t.speakingBadge}
                </span>
              )}
            </div>
            <span className="text-[10px] text-[#6B7280] font-medium">{t.poweredBy}</span>
          </div>
        </div>

        {/* Buttons: Replay Audio & Mic */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={onReplaySpeech}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              isSpeaking
                ? 'bg-[#2D6A4F] text-white hover:bg-[#1E4630] shadow-xs'
                : 'bg-[#E8F3EB] text-[#1E4630] hover:bg-[#D5E7DA]'
            }`}
          >
            {isSpeaking ? (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span>{t.stopButton}</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5" />
                <span>{t.listenButton}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleMic}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              isListening
                ? 'bg-[#DC2626] text-white ring-2 ring-[#DC2626]/30 animate-pulse'
                : 'bg-[#1E4630] text-white hover:bg-[#163524]'
            }`}
          >
            <Mic className={`w-3.5 h-3.5 ${isListening ? 'animate-bounce' : ''}`} />
            <span>{isListening ? t.recordingActive : t.speakButton}</span>
          </button>
        </div>
      </div>

      {/* 1. Speech-to-Text (What the Farmer Spoke) */}
      <div className="mt-3.5 pt-0.5 text-left">
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] mb-1 flex items-center gap-1.5">
          <Mic className="w-3 h-3 text-[#2D6A4F]" />
          <span>{t.userQueryLabel}</span>
        </div>
        <div className="p-2.5 rounded-xl bg-[#FAF9F5] border border-[#E5E7EB] text-xs sm:text-sm text-[#1F2923] font-medium leading-relaxed italic">
          {isListening ? (
            <span className="text-[#DC2626] font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#DC2626] animate-ping" />
              {t.listeningPrompt}
            </span>
          ) : (
            `"${displayText}"`
          )}
        </div>
      </div>

      {/* 2. Agent Spoken Advice (What the Agent Explains) */}
      <div className="mt-3 text-left">
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#2D6A4F] mb-1 flex items-center gap-1.5">
          <Volume2 className="w-3 h-3 text-[#2D6A4F]" />
          <span>{t.agentAdviceLabel}</span>
        </div>
        <p className={`text-xs sm:text-sm leading-relaxed font-semibold transition-colors ${
          isSpeaking ? 'text-[#1E4630]' : 'text-[#374151]'
        }`}>
          {adviceText}
        </p>
      </div>
    </div>
  );
};
