'use client';

import React from 'react';
import { ChannelResult } from '@/lib/math-engine';
import { Award, Volume2, Clock, CheckCircle2, ArrowUpRight, TrendingUp } from 'lucide-react';

interface RecommendationHeroCardProps {
  recommendedChannel: ChannelResult;
  onReplaySpeech: () => void;
  isSpeaking: boolean;
  activeLanguage?: 'gu' | 'hi' | 'en';
}

export const RecommendationHeroCard: React.FC<RecommendationHeroCardProps> = ({
  recommendedChannel,
  onReplaySpeech,
  isSpeaking,
  activeLanguage = 'hi',
}) => {
  if (!recommendedChannel) return null;

  const channelTitle =
    activeLanguage === 'gu'
      ? recommendedChannel.channelNameGu || recommendedChannel.channelNameHi
      : activeLanguage === 'en'
      ? recommendedChannel.channelName
      : recommendedChannel.channelNameHi;

  const settlementLabel =
    activeLanguage === 'gu'
      ? recommendedChannel.paymentSettlementLabelGu || recommendedChannel.paymentSettlementLabelHi
      : activeLanguage === 'en'
      ? recommendedChannel.paymentSettlementLabel
      : recommendedChannel.paymentSettlementLabelHi;

  const reasonText =
    activeLanguage === 'gu'
      ? recommendedChannel.statusReasonGu || recommendedChannel.statusReasonHi
      : activeLanguage === 'en'
      ? recommendedChannel.statusReason
      : recommendedChannel.statusReasonHi;

  const listenLabel =
    activeLanguage === 'gu'
      ? isSpeaking
        ? 'બોલી રહ્યા છીએ...'
        : 'ભલામણ સાંભળો'
      : activeLanguage === 'en'
      ? isSpeaking
        ? 'Speaking...'
        : 'Listen to Recommendation'
      : isSpeaking
      ? 'बोल रहे हैं...'
      : 'सलाह सुनें';

  return (
    <div className="w-full max-w-xl mx-auto my-4 bg-gradient-to-br from-[#0C3D2B] via-[#145A3A] to-[#0C3D2B] text-white rounded-3xl p-5 md:p-6 shadow-xl border border-[#299B62]/40 text-left relative overflow-hidden animate-fade-up">
      {/* Decorative Subtle Leaf / Light Arc */}
      <div className="absolute top-0 right-0 w-56 h-56 bg-[#299B62]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Pill & Speech Trigger */}
      <div className="flex items-center justify-between mb-3 relative z-10">
        <div className="inline-flex items-center gap-1.5 bg-[#299B62] text-white text-[11px] font-black uppercase px-3 py-1 rounded-full shadow-sm">
          <Award className="w-3.5 h-3.5" />
          <span>
            {activeLanguage === 'gu'
              ? 'સર્વશ્રેષ્ઠ ભલામણ (BEST OPTION)'
              : activeLanguage === 'en'
              ? 'RECOMMENDED OPTION'
              : 'सर्वश्रेष्ठ सलाह (BEST OPTION)'}
          </span>
        </div>

        {/* Audio Listen Button */}
        <button
          onClick={onReplaySpeech}
          className="inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white text-xs font-bold px-3 py-1 rounded-full border border-white/20 transition-all active:scale-95 shadow-xs"
        >
          <Volume2 className={`w-3.5 h-3.5 ${isSpeaking ? 'text-[#A3E635] animate-pulse' : ''}`} />
          <span>{listenLabel}</span>
        </button>
      </div>

      {/* Recommended Market Title */}
      <h2 className="text-xl md:text-2xl font-black text-white mb-2 leading-tight relative z-10">
        {channelTitle}
      </h2>

      {/* Big Financial Realization Highlight */}
      <div className="my-3.5 pt-2 border-t border-white/10 relative z-10">
        <div className="text-[11px] font-bold text-emerald-200 uppercase tracking-wider">
          {activeLanguage === 'gu'
            ? 'ચોખ્ખો તમારા હાથમાં (Net In Pocket)'
            : activeLanguage === 'en'
            ? 'Net Realization (In Hand)'
            : 'शुद्ध आपके हाथ में (Net In Pocket)'}
        </div>
        <div className="flex items-baseline gap-2 mt-0.5">
          <span className="text-3xl md:text-4xl font-black text-white tracking-tight">
            ₹{recommendedChannel.netRealization.toLocaleString('en-IN')}
          </span>
          {recommendedChannel.varianceVsBaseline > 0 && (
            <span className="bg-[#299B62] text-white text-xs font-black px-2.5 py-0.5 rounded-full shadow-xs">
              +₹{recommendedChannel.varianceVsBaseline.toLocaleString('en-IN')}{' '}
              {activeLanguage === 'gu' ? 'વધારે નફો' : activeLanguage === 'en' ? 'Net Gain' : 'ज्यादा मुनाफा'}
            </span>
          )}
        </div>
      </div>

      {/* Timeline & Explanatory Reasoning */}
      <div className="bg-black/20 rounded-2xl p-3.5 border border-white/10 text-xs text-slate-100 leading-relaxed mb-3 relative z-10">
        <div className="flex items-center gap-1.5 font-bold text-emerald-200 mb-1">
          <Clock className="w-3.5 h-3.5" />
          <span>
            {activeLanguage === 'gu' ? 'ચૂકવણી સમય:' : activeLanguage === 'en' ? 'Payment Settlement:' : 'भुगतान समय:'}{' '}
            <strong className="text-white">{settlementLabel}</strong>
          </span>
        </div>
        <p className="text-slate-200 font-medium">{reasonText}</p>
      </div>
    </div>
  );
};
