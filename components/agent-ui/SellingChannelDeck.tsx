'use client';

import React from 'react';
import { ChannelResult } from '@/lib/math-engine';
import { CheckCircle2, XCircle, ArrowUpRight, Clock, HelpCircle, ChevronRight } from 'lucide-react';

interface SellingChannelDeckProps {
  channels: ChannelResult[];
  onOpenBreakdown: (channelId: string) => void;
  onOpenStorageModal?: () => void;
  hasStorageOption?: boolean;
}

export const SellingChannelDeck: React.FC<SellingChannelDeckProps> = ({
  channels,
  onOpenBreakdown,
  onOpenStorageModal,
  hasStorageOption,
}) => {
  return (
    <div className="w-full max-w-xl mx-auto my-4 space-y-3 animate-fade-up">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700">
          बिक्री विकल्पों की तुलना (Channel Comparison)
        </h2>
        <span className="text-xs text-slate-400">सारे खर्च काटने के बाद</span>
      </div>

      {channels.map((ch) => {
        const isRecommended = ch.status === 'RECOMMENDED';
        const isDeadlineRejected = ch.status === 'REJECTED_DEADLINE';
        const isLossRejected = ch.status === 'REJECTED_FINANCIAL_LOSS';
        const isBaseline = ch.status === 'FEASIBLE_BASELINE';

        return (
          <div
            key={ch.channelId}
            className={`rounded-2xl p-4 md:p-5 transition-all border shadow-sm text-left ${
              isRecommended
                ? 'bg-emerald-50/90 border-emerald-300 ring-2 ring-emerald-500/20'
                : isDeadlineRejected
                ? 'bg-rose-50/60 border-rose-200 opacity-90'
                : isLossRejected
                ? 'bg-slate-50 border-slate-200'
                : 'bg-white border-slate-200'
            }`}
          >
            {/* Header Tag */}
            <div className="flex items-center justify-between mb-2">
              <span
                className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 ${
                  isRecommended
                    ? 'bg-emerald-600 text-white'
                    : isDeadlineRejected
                    ? 'bg-rose-600 text-white'
                    : isBaseline
                    ? 'bg-slate-200 text-slate-700'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {isRecommended && <CheckCircle2 className="w-3 h-3" />}
                {isDeadlineRejected && <XCircle className="w-3 h-3" />}
                {isRecommended
                  ? 'सर्वश्रेष्ठ विकल्प (RECOMMENDED)'
                  : isDeadlineRejected
                  ? 'अमान्य (भुगतान में देरी)'
                  : isBaseline
                  ? 'आधार (खेत पर नकद)'
                  : 'घाटे का सौदा'}
              </span>

              {/* Payment Timeline */}
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <Clock className="w-3 h-3 text-slate-400" />
                <span>{ch.paymentSettlementLabelHi}</span>
              </div>
            </div>

            {/* Channel Title */}
            <div className="flex items-baseline justify-between mb-3">
              <div>
                <h3 className="font-bold text-slate-900 text-base md:text-lg">
                  {ch.channelNameHi}
                </h3>
                <p className="text-xs text-slate-500">{ch.channelName}</p>
              </div>

              {/* Net realization */}
              <div className="text-right">
                <div className="text-xs text-slate-400">शुद्ध आपके हाथ में</div>
                <div
                  className={`text-lg md:text-xl font-black ${
                    isRecommended
                      ? 'text-emerald-700'
                      : isDeadlineRejected
                      ? 'text-slate-500 line-through'
                      : 'text-slate-900'
                  }`}
                >
                  ₹{ch.netRealization.toLocaleString('en-IN')}
                </div>
              </div>
            </div>

            {/* Variance and Reasoning */}
            <div className="bg-white/80 rounded-xl p-3 border border-slate-200/80 mb-3 text-xs leading-relaxed">
              <div className="flex items-center justify-between font-semibold mb-1">
                <span className="text-slate-600">खेत पर बेचने की तुलना में:</span>
                <span
                  className={
                    ch.varianceVsBaseline > 0
                      ? 'text-emerald-700 font-bold'
                      : ch.varianceVsBaseline < 0
                      ? 'text-rose-600 font-bold'
                      : 'text-slate-600'
                  }
                >
                  {ch.varianceVsBaseline > 0
                    ? `+₹${ch.varianceVsBaseline.toLocaleString('en-IN')} ज्यादा मुनाफा`
                    : ch.varianceVsBaseline < 0
                    ? `-₹${Math.abs(ch.varianceVsBaseline).toLocaleString('en-IN')} का नुकसान`
                    : 'समान (आधार मूल्य)'}
                </span>
              </div>
              <p className="text-slate-500">{ch.statusReasonHi}</p>
            </div>

            {/* Breakdown trigger */}
            <div className="flex items-center justify-between pt-1 text-xs">
              <span className="text-slate-400">
                कुल खर्चे: ₹{ch.totalExpenses.toLocaleString('en-IN')} (भाड़ा, हमाली, सेस)
              </span>
              <button
                onClick={() => onOpenBreakdown(ch.channelId)}
                className="text-emerald-700 font-bold hover:underline inline-flex items-center gap-0.5 active:scale-95"
              >
                <span>हिसाब समझें</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        );
      })}

      {/* WDRA Storage Button if eligible */}
      {hasStorageOption && (
        <div className="pt-2">
          <button
            onClick={onOpenStorageModal}
            className="w-full bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 rounded-2xl p-4 text-left shadow-sm flex items-center justify-between transition-all"
          >
            <div>
              <span className="text-[10px] font-bold uppercase bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full mb-1 inline-block">
                गोदाम भंडारण (WDRA Warehouse)
              </span>
              <h4 className="font-bold text-sm text-amber-950">
                क्या फसल 60 दिन रोककर बेचें? ब्रेक-इवेन गणित देखें
              </h4>
              <p className="text-xs text-amber-800/80">
                गोदाम किराया, लोन ब्याज व घटौती के बाद आवश्यक न्यूनतम भविष्य भाव
              </p>
            </div>
            <ArrowUpRight className="w-5 h-5 text-amber-700 shrink-0" />
          </button>
        </div>
      )}
    </div>
  );
};
