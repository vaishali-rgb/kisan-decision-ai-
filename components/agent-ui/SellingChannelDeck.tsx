'use client';

import React from 'react';
import { ChannelResult } from '@/lib/math-engine';
import { CheckCircle2, XCircle, ArrowUpRight, Clock, HelpCircle, ChevronRight } from 'lucide-react';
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
    <div className="w-full max-w-xl mx-auto my-4 space-y-3 animate-fade-up">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700">
          {activeLanguage === 'gu'
            ? 'વેચાણ વિકલ્પોની સરખામણી (Channel Comparison)'
            : activeLanguage === 'en'
            ? 'Selling Channels Comparison'
            : 'बिक्री विकल्पों की तुलना (Channel Comparison)'}
        </h2>
        <span className="text-xs text-slate-400">
          {activeLanguage === 'gu'
            ? 'તમામ ખર્ચ બાદ કર્યા પછી'
            : activeLanguage === 'en'
            ? 'After all deductions'
            : 'सारे खर्च काटने के बाद'}
        </span>
      </div>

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
            ? 'અમાન્ય (ચૂકવણીમાં વિલંબ)'
            : activeLanguage === 'en'
            ? 'REJECTED (DEADLINE VIOLATION)'
            : 'अमान्य (भुगतान में देरी)'
          : isBaseline
          ? activeLanguage === 'gu'
            ? 'આધાર (ખેતરે રોકડ)'
            : activeLanguage === 'en'
            ? 'BASELINE (FARMGATE CASH)'
            : 'आधार (खेत पर नकद)'
          : activeLanguage === 'gu'
          ? 'ખોટનો સોદો (NET LOSS)'
          : activeLanguage === 'en'
          ? 'REJECTED (NET FINANCIAL LOSS)'
          : 'घाटे का सौदा';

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
                {statusTagLabel}
              </span>

              {/* Payment Timeline */}
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <Clock className="w-3 h-3 text-slate-400" />
                <span>{settlementLabel}</span>
              </div>
            </div>

            {/* Channel Title */}
            <div className="flex items-baseline justify-between mb-3">
              <div>
                <h3 className="font-bold text-slate-900 text-base md:text-lg">
                  {channelTitle}
                </h3>
                <p className="text-xs text-slate-500">{ch.channelName}</p>
              </div>

              {/* Net realization */}
              <div className="text-right">
                <div className="text-xs text-slate-400">
                  {activeLanguage === 'gu'
                    ? 'ચોખ્ખો તમારા હાથમાં'
                    : activeLanguage === 'en'
                    ? 'Net In Pocket'
                    : 'शुद्ध आपके हाथ में'}
                </div>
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
                <span className="text-slate-600">
                  {activeLanguage === 'gu'
                    ? 'ખેતરે વેચવાની સરખામણીમાં:'
                    : activeLanguage === 'en'
                    ? 'Vs Local Farmgate Sale:'
                    : 'खेत पर बेचने की तुलना में:'}
                </span>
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
              <p className="text-slate-500">{reasonText}</p>
            </div>

            {/* Breakdown trigger */}
            <div className="flex items-center justify-between pt-1 text-xs">
              <span className="text-slate-400">
                {activeLanguage === 'gu'
                  ? `કુલ ખર્ચ: ₹${ch.totalExpenses.toLocaleString('en-IN')} (ભાડું, હમાલી, સેસ)`
                  : activeLanguage === 'en'
                  ? `Total Expenses: ₹${ch.totalExpenses.toLocaleString('en-IN')} (Freight, Hamali, Cess)`
                  : `कुल खर्चे: ₹${ch.totalExpenses.toLocaleString('en-IN')} (भाड़ा, हमाली, सेस)`}
              </span>
              <button
                onClick={() => onOpenBreakdown(ch.channelId)}
                className="text-emerald-700 font-bold hover:underline inline-flex items-center gap-0.5 active:scale-95"
              >
                <span>
                  {activeLanguage === 'gu'
                    ? 'હિસાબ સમજો'
                    : activeLanguage === 'en'
                    ? 'View Breakdown'
                    : 'हिसाब समझें'}
                </span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Data Source Provenance & Trust Badge */}
            <DataSourceTrustBadge dataSource={ch.dataSource} lang={activeLanguage} />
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
                {activeLanguage === 'gu'
                  ? 'ગોડાઉન સંગ્રહ (WDRA Warehouse)'
                  : activeLanguage === 'en'
                  ? 'WDRA Warehouse Option'
                  : 'गोदाम भंडारण (WDRA Warehouse)'}
              </span>
              <h4 className="font-bold text-sm text-amber-950">
                {activeLanguage === 'gu'
                  ? 'શું પાક 60 દિવસ રોકીને વેચવો? બ્રેક-ઇવન ગણિત જુઓ'
                  : activeLanguage === 'en'
                  ? 'Hold harvest for 60 days? See Break-Even Math'
                  : 'क्या फसल 60 दिन रोककर बेचें? ब्रेक-इवेन गणित देखें'}
              </h4>
              <p className="text-xs text-amber-800/80">
                {activeLanguage === 'gu'
                  ? 'ગોડાઉન ભાડું, વ્યાજ અને વજન ઘટ પછી જરૂરી ન્યૂનતમ ભવિષ્ય ભાવ'
                  : activeLanguage === 'en'
                  ? 'Minimum future market price required after rent, interest, and shrinkage'
                  : 'गोदाम किराया, लोन ब्याज व घटौती के बाद आवश्यक न्यूनतम भविष्य भाव'}
              </p>
            </div>
            <ArrowUpRight className="w-5 h-5 text-amber-700 shrink-0" />
          </button>
        </div>
      )}
    </div>
  );
};
