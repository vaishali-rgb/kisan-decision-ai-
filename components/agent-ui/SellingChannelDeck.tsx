'use client';

import React from 'react';
import { ChannelResult } from '@/lib/math-engine';
import { CheckCircle2, XCircle, ArrowUpRight, Clock, ChevronRight, Sparkles, TrendingUp, AlertTriangle, Truck } from 'lucide-react';
import { DataSourceTrustBadge } from './DataSourceTrustBadge';

interface SellingChannelDeckProps {
  channels: ChannelResult[];
  onOpenBreakdown: (channelId: string) => void;
  onOpenStorageModal?: () => void;
  hasStorageOption?: boolean;
  activeLanguage?: 'gu' | 'hi' | 'en';
}

export const SellingChannelDeck: React.FC<SellingChannelDeckProps> = ({
  channels,
  onOpenBreakdown,
  onOpenStorageModal,
  hasStorageOption,
  activeLanguage = 'hi',
}) => {
  return (
    <div className="w-full max-w-xl mx-auto my-4 space-y-4 animate-fade-up">
      {/* Deck Title Header */}
      <div className="flex items-center justify-between px-1">
        <div className="text-left">
          <h2 className="text-sm font-black uppercase tracking-wider text-white flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-lime-400" />
            <span>
              {activeLanguage === 'gu'
                ? 'વેચાણ વિકલ્પોની સરખામણી (Channel Comparison)'
                : activeLanguage === 'en'
                ? 'Selling Channels Comparison'
                : 'बिक्री विकल्पों की तुलना (Channel Comparison)'}
            </span>
          </h2>
          <p className="text-xs text-slate-400 font-medium mt-0.5">
            {activeLanguage === 'gu'
              ? 'ભાડું, હમાલી અને મંડી સેસ કાપ્યા પછી ચોખ્ખો હાથમાં'
              : activeLanguage === 'en'
              ? 'Net realization after freight, hamali, and cess deductions'
              : 'भाड़ा, हमाली और मंडी सेस काटने के बाद शुद्ध हाथ में'}
          </p>
        </div>
      </div>

      {/* Selling Channels List */}
      {channels.map((ch) => {
        const isRecommended = ch.status === 'RECOMMENDED';
        const isDeadlineRejected = ch.status === 'REJECTED_DEADLINE';
        const isLossRejected = ch.status === 'REJECTED_FINANCIAL_LOSS';
        const isBaseline = ch.status === 'FEASIBLE_BASELINE';

        const channelTitle =
          activeLanguage === 'gu'
            ? ch.channelNameGu || ch.channelNameHi
            : activeLanguage === 'en'
            ? ch.channelName
            : ch.channelNameHi;

        const settlementLabel =
          activeLanguage === 'gu'
            ? ch.paymentSettlementLabelGu || ch.paymentSettlementLabelHi
            : activeLanguage === 'en'
            ? ch.paymentSettlementLabel
            : ch.paymentSettlementLabelHi;

        const reasonText =
          activeLanguage === 'gu'
            ? ch.statusReasonGu || ch.statusReasonHi
            : activeLanguage === 'en'
            ? ch.statusReason
            : ch.statusReasonHi;

        const statusTagLabel = isRecommended
          ? activeLanguage === 'gu'
            ? 'સર્વશ્રેષ્ઠ વિકલ્પ (RECOMMENDED)'
            : activeLanguage === 'en'
            ? 'BEST OPTION (RECOMMENDED)'
            : 'सर्वश्रेष्ठ विकल्प (RECOMMENDED)'
          : isDeadlineRejected
          ? activeLanguage === 'gu'
            ? 'અમાન્ય: ચૂકવણીમાં વિલંબ'
            : activeLanguage === 'en'
            ? 'REJECTED (DEADLINE VIOLATION)'
            : 'अमान्य: भुगतान में देरी'
          : isBaseline
          ? activeLanguage === 'gu'
            ? 'આધાર: ખેતરે રોકડ (BASELINE)'
            : activeLanguage === 'en'
            ? 'BASELINE (FARMGATE CASH)'
            : 'आधार: खेत पर नकद (BASELINE)'
          : activeLanguage === 'gu'
          ? 'ખોટનો સોદો (NET LOSS)'
          : activeLanguage === 'en'
          ? 'REJECTED (NET FINANCIAL LOSS)'
          : 'घाटे का सौदा';

        return (
          <div
            key={ch.channelId}
            className={`rounded-3xl p-4 md:p-5 transition-all text-left relative overflow-hidden ${
              isRecommended
                ? 'bg-gradient-to-br from-[#0c2216] via-[#102d1d] to-[#0c1f14] border-2 border-lime-400 agro-winner-glow ring-2 ring-lime-400/25 shadow-2xl'
                : isDeadlineRejected
                ? 'bg-[#180e12]/90 border border-rose-500/30 shadow-lg'
                : isLossRejected
                ? 'bg-[#18140c]/90 border border-amber-500/30 shadow-lg'
                : 'bg-[#0e1712]/90 border border-slate-700/60 shadow-lg'
            }`}
          >
            {/* Winner Top Accent Ribbon */}
            {isRecommended && (
              <div className="absolute top-0 right-0 bg-gradient-to-l from-lime-400 to-emerald-400 text-slate-950 text-[10px] font-black uppercase px-3.5 py-1 rounded-bl-xl flex items-center gap-1 shadow-md shadow-lime-500/20">
                <Sparkles className="w-3.5 h-3.5 text-slate-950" />
                <span>
                  {activeLanguage === 'gu'
                    ? 'ખેડૂતનો પ્રથમ નફો'
                    : activeLanguage === 'en'
                    ? 'Top Pick'
                    : 'किसान की पहली पसंद'}
                </span>
              </div>
            )}

            {/* Header Tag & Settlement Timeline */}
            <div className="flex items-center justify-between mb-3 pt-0.5">
              <span
                className={`text-[11px] font-black uppercase px-3 py-1 rounded-full inline-flex items-center gap-1.5 shadow-sm ${
                  isRecommended
                    ? 'bg-lime-400 text-slate-950 shadow-lime-400/30'
                    : isDeadlineRejected
                    ? 'bg-rose-500 text-white'
                    : isBaseline
                    ? 'bg-slate-800 text-slate-200 border border-slate-700'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                }`}
              >
                {isRecommended && <CheckCircle2 className="w-3.5 h-3.5 text-slate-950" />}
                {isDeadlineRejected && <XCircle className="w-3.5 h-3.5 text-white" />}
                {statusTagLabel}
              </span>

              {/* Payment Timeline */}
              <div className="flex items-center gap-1 text-xs text-slate-300 font-bold">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>{settlementLabel}</span>
              </div>
            </div>

            {/* Channel Title & Rupee Display */}
            <div className="flex items-baseline justify-between gap-3 mb-3.5">
              <div>
                <h3 className="font-black text-white text-base md:text-lg leading-snug">
                  {channelTitle}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-slate-400">{ch.channelName}</span>
                  {ch.channelType === 'fpo_pooled' && (
                    <span className="inline-flex items-center gap-1 text-[10px] text-lime-400 bg-[#12281b] border border-lime-400/30 px-2.5 py-0.5 rounded-md font-bold">
                      <Truck className="w-3 h-3 text-lime-400" />
                      {activeLanguage === 'gu'
                        ? 'FPO સામૂહિક વાહન'
                        : activeLanguage === 'en'
                        ? 'FPO Pooled Freight'
                        : 'एफपीओ सामूहिक गाड़ी'}
                    </span>
                  )}
                  {ch.channelType === 'mandi_direct' && (
                    <span className="inline-flex items-center gap-1 text-[10px] text-slate-300 bg-white/5 border border-white/10 px-2 py-0.5 rounded-md font-medium">
                      <Truck className="w-3 h-3 text-slate-400" />
                      {activeLanguage === 'gu'
                        ? 'સીધું મંડી વાહન'
                        : activeLanguage === 'en'
                        ? 'Direct Mandi Vehicle'
                        : 'मंडी सीधी गाड़ी'}
                    </span>
                  )}
                </div>
              </div>

              {/* Net realization with glowing lime typography */}
              <div className="text-right shrink-0">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                  {activeLanguage === 'gu'
                    ? 'ચોખ્ખો તમારા હાથમાં'
                    : activeLanguage === 'en'
                    ? 'Net In Pocket'
                    : 'शुद्ध आपके हाथ में'}
                </div>
                <div
                  className={`text-2xl md:text-3xl font-black ${
                    isRecommended
                      ? 'text-lime-300 drop-shadow-[0_0_12px_rgba(163,230,53,0.35)]'
                      : isDeadlineRejected
                      ? 'text-slate-500 line-through'
                      : 'text-white'
                  }`}
                >
                  ₹{ch.netRealization.toLocaleString('en-IN')}
                </div>
              </div>
            </div>

            {/* Visual Profit Comparison Bar (for Recommended) */}
            {isRecommended && ch.varianceVsBaseline > 0 && (
              <div className="bg-[#122b1c] border border-lime-400/50 rounded-2xl p-3 mb-3.5 flex items-center justify-between text-xs shadow-inner">
                <span className="text-lime-300 font-bold">
                  {activeLanguage === 'gu'
                    ? 'ખેતરે વેચવા કરતાં ચોખ્ખો વધારાનો નફો:'
                    : activeLanguage === 'en'
                    ? 'Extra in-pocket gain over farmgate:'
                    : 'खेत पर बेचने से अधिक शुद्ध मुनाफा:'}
                </span>
                <span className="text-sm font-black text-slate-950 bg-lime-400 px-3 py-0.5 rounded-xl shadow-md shadow-lime-500/20 border border-lime-300">
                  +₹{ch.varianceVsBaseline.toLocaleString('en-IN')} 🚀
                </span>
              </div>
            )}

            {/* Variance and Reasoning Card */}
            <div className="bg-[#09120c]/90 rounded-2xl p-3.5 border border-white/10 mb-3.5 text-xs leading-relaxed shadow-sm">
              <div className="flex items-center justify-between font-bold mb-1">
                <span className="text-slate-300">
                  {activeLanguage === 'gu'
                    ? 'ખેતરે વેચવાની સરખામણીમાં:'
                    : activeLanguage === 'en'
                    ? 'Vs Local Farmgate Sale:'
                    : 'खेत पर बेचने की तुलना में:'}
                </span>
                <span
                  className={
                    ch.varianceVsBaseline > 0
                      ? 'text-lime-400 font-black'
                      : ch.varianceVsBaseline < 0
                      ? 'text-rose-400 font-black'
                      : 'text-slate-400'
                  }
                >
                  {ch.varianceVsBaseline > 0
                    ? activeLanguage === 'gu'
                      ? `+₹${ch.varianceVsBaseline.toLocaleString('en-IN')} વધારે નફો`
                      : activeLanguage === 'en'
                      ? `+₹${ch.varianceVsBaseline.toLocaleString('en-IN')} Net Gain`
                      : `+₹${ch.varianceVsBaseline.toLocaleString('en-IN')} ज्यादा मुनाफा`
                    : ch.varianceVsBaseline < 0
                    ? activeLanguage === 'gu'
                      ? `-₹${Math.abs(ch.varianceVsBaseline).toLocaleString('en-IN')} ની ખોટ`
                      : activeLanguage === 'en'
                      ? `-₹${Math.abs(ch.varianceVsBaseline).toLocaleString('en-IN')} Net Loss`
                      : `-₹${Math.abs(ch.varianceVsBaseline).toLocaleString('en-IN')} का नुकसान`
                    : activeLanguage === 'gu'
                    ? 'સરખું (આધાર મૂલ્ય)'
                    : activeLanguage === 'en'
                    ? 'Equal (Baseline Price)'
                    : 'समान (आधार मूल्य)'}
                </span>
              </div>
              <p className="text-slate-300 font-medium">{reasonText}</p>
            </div>

            {/* Action Bar: Expense Summary & Itemized Breakdown Button */}
            <div className="flex items-center justify-between pt-1 text-xs">
              <span className="text-slate-400 font-medium">
                {activeLanguage === 'gu'
                  ? `કુલ ખર્ચ: ₹${ch.totalExpenses.toLocaleString('en-IN')} (ભાડું, હમાલી, સેસ)`
                  : activeLanguage === 'en'
                  ? `Total Expenses: ₹${ch.totalExpenses.toLocaleString('en-IN')} (Freight, Hamali, Cess)`
                  : `कुल खर्चे: ₹${ch.totalExpenses.toLocaleString('en-IN')} (भाड़ा, हमाली, सेस)`}
              </span>
              <button
                onClick={() => onOpenBreakdown(ch.channelId)}
                className={`font-black px-3.5 py-1.5 rounded-xl shadow-md inline-flex items-center gap-1 active:scale-95 transition-all text-xs ${
                  isRecommended
                    ? 'bg-gradient-to-r from-emerald-500 to-lime-400 text-slate-950 shadow-lime-400/20'
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
              >
                <span>
                  {activeLanguage === 'gu'
                    ? 'પૂરો હિસાબ જુઓ'
                    : activeLanguage === 'en'
                    ? 'View Itemized Math'
                    : 'पूरा हिसाब देखें'}
                </span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Data Source Provenance & Trust Badge */}
            <DataSourceTrustBadge dataSource={ch.dataSource} lang={activeLanguage} />
          </div>
        );
      })}

      {/* WDRA Storage Break-Even Button if eligible */}
      {hasStorageOption && (
        <div className="pt-2">
          <button
            onClick={onOpenStorageModal}
            className="w-full bg-gradient-to-r from-[#1f1906] via-[#292008] to-[#1f1906] hover:border-amber-400 border border-amber-500/40 text-amber-200 rounded-3xl p-4 md:p-5 text-left shadow-2xl flex items-center justify-between transition-all active:scale-[0.99]"
          >
            <div>
              <span className="text-[10px] font-black uppercase bg-amber-400/20 text-amber-300 px-2.5 py-0.5 rounded-full mb-1.5 inline-block border border-amber-400/40">
                {activeLanguage === 'gu'
                  ? 'ગોડાઉન સંગ્રહ કેલ્ક્યુલેટર (WDRA WAREHOUSE)'
                  : activeLanguage === 'en'
                  ? 'SMART WAREHOUSE STORAGE SIMULATOR'
                  : 'गोदाम भंडारण कैलकुलेटर (WDRA WAREHOUSE)'}
              </span>
              <h4 className="font-black text-sm md:text-base text-white leading-tight">
                {activeLanguage === 'gu'
                  ? 'શું પાક 60 દિવસ રોકીને વેચવો? બ્રેક-ઇવન ગણિત જુઓ'
                  : activeLanguage === 'en'
                  ? 'Hold harvest for 60 days? See Break-Even Math'
                  : 'क्या फसल 60 दिन रोककर बेचें? ब्रेक-इवेन गणित देखें'}
              </h4>
              <p className="text-xs text-amber-200/80 mt-1">
                {activeLanguage === 'gu'
                  ? 'ગોડાઉન ભાડું, વ્યાજ અને વજન ઘટ પછી જરૂરી ન્યૂનતમ ભવિષ્ય ભાવ'
                  : activeLanguage === 'en'
                  ? 'Minimum future market price required after rent, interest, and shrinkage'
                  : 'गोदाम किराया, लोन ब्याज व घटौती के बाद आवश्यक न्यूनतम भविष्य भाव'}
              </p>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 shadow-lg shadow-amber-500/20">
              <ArrowUpRight className="w-5 h-5 text-slate-950 stroke-[2.5]" />
            </div>
          </button>
        </div>
      )}
    </div>
  );
};
