'use client';

import React from 'react';
import { ChannelResult } from '@/lib/math-engine';
import { X, Receipt, ArrowDown, CheckCircle2, ShieldCheck, Truck, Scale, CircleDollarSign } from 'lucide-react';
import { DataSourceTrustBadge } from './DataSourceTrustBadge';

interface DeductionBreakdownSheetProps {
  channel: ChannelResult;
  onClose: () => void;
  activeLanguage?: 'gu' | 'hi' | 'en';
}

export const DeductionBreakdownSheet: React.FC<DeductionBreakdownSheetProps> = ({
  channel,
  onClose,
  activeLanguage = 'hi',
}) => {
  const channelTitle =
    activeLanguage === 'gu'
      ? channel.channelNameGu || channel.channelNameHi
      : activeLanguage === 'en'
      ? channel.channelName
      : channel.channelNameHi;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end md:items-center justify-center p-0 md:p-4 animate-fade-up">
      <div className="w-full max-w-lg bg-[#0c1611] text-white rounded-t-3xl md:rounded-3xl p-5 md:p-6 shadow-2xl max-h-[90vh] overflow-y-auto text-left border border-emerald-500/35">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-[#142e1f] text-lime-400 flex items-center justify-center border border-lime-400/30 shadow-xs">
              <Receipt className="w-5 h-5 text-lime-400" />
            </div>
            <div>
              <h3 className="font-black text-white text-base md:text-lg leading-tight">
                {activeLanguage === 'gu'
                  ? 'પારદર્શક કપાત હિસાબ (Deduction Math)'
                  : activeLanguage === 'en'
                  ? 'Itemized Deduction Math'
                  : 'पारदर्शी कटौती विवरण (Deduction Math)'}
              </h3>
              <p className="text-xs text-slate-400 font-medium">{channelTitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 flex items-center justify-center transition-all active:scale-95"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Financial Step 1: Gross Market Value */}
        <div className="bg-[#070e0a] border border-white/10 text-white rounded-2xl p-4 mb-4 shadow-sm">
          <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-0.5">
            {activeLanguage === 'gu'
              ? 'કુલ બજાર મૂલ્ય (Gross Market Value)'
              : activeLanguage === 'en'
              ? 'Gross Market Value'
              : 'सकल मूल्य (Gross Market Value)'}
          </div>
          <div className="text-2xl font-black mb-2 text-white">
            ₹{channel.grossRealization.toLocaleString('en-IN')}
          </div>
          <div className="text-xs text-lime-400 border-t border-white/10 pt-2 flex items-center justify-between font-mono">
            <span>
              {activeLanguage === 'gu'
                ? 'સ્વીકૃત વજન:'
                : activeLanguage === 'en'
                ? 'Accepted Quantity:'
                : 'स्वीकृत वजन:'}
            </span>
            <span className="font-bold">
              {channel.acceptedQuantityQuintals}{' '}
              {activeLanguage === 'gu' ? 'ક્વિન્ટલ' : activeLanguage === 'en' ? 'qtl' : 'क्विंटल'}
            </span>
          </div>
        </div>

        {/* Down Arrow Connector */}
        <div className="flex justify-center -my-2 relative z-10">
          <div className="w-6 h-6 rounded-full bg-[#12281b] border border-lime-400/40 flex items-center justify-center text-lime-400 shadow-sm">
            <ArrowDown className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Financial Step 2: Line Item Deductions */}
        <div className="space-y-2 mb-4 mt-2">
          <h4 className="text-xs font-black uppercase tracking-wider text-slate-300 mb-2">
            {activeLanguage === 'gu'
              ? 'એક-એક રૂપિયાનો હિસાબ (Itemized Deductions):'
              : activeLanguage === 'en'
              ? 'Verified Itemized Deductions:'
              : 'एक-एक रुपये का हिसाब (Itemized Deductions):'}
          </h4>

          {channel.expenses.length === 0 ? (
            <div className="text-xs text-emerald-300 bg-[#0f2418] p-3.5 rounded-2xl border border-emerald-500/30">
              {activeLanguage === 'gu'
                ? 'ખેતરે સ્થાનિક વેપારીને માલ આપવાથી ખેડૂતનો વાહન કે મંડીનો કોઈ ખર્ચ કપાતો નથી.'
                : activeLanguage === 'en'
                ? 'Selling at farmgate incurs zero freight, cess, or handling deductions.'
                : 'खेत पर लोकल व्यापारी को बेचने पर किसान का कोई भाड़ा या मंडी शुल्क नहीं कटता।'}
            </div>
          ) : (
            channel.expenses.map((item) => {
              const itemName =
                activeLanguage === 'gu'
                  ? item.nameGu || item.nameHi
                  : activeLanguage === 'en'
                  ? item.name
                  : item.nameHi;

              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between bg-[#0e1913] hover:bg-[#13241b] rounded-2xl p-3 border border-white/5 text-xs transition-colors"
                >
                  <div>
                    <div className="font-bold text-white">{itemName}</div>
                    <div className="text-[11px] text-slate-400">
                      {item.name} {item.rateDescription ? `(${item.rateDescription})` : ''}
                    </div>
                  </div>
                  <div className="font-black text-rose-400 text-sm">
                    -₹{item.amount.toLocaleString('en-IN')}
                  </div>
                </div>
              );
            })
          )}

          {/* Total deductions banner */}
          {channel.expenses.length > 0 && (
            <div className="flex items-center justify-between bg-[#240e13] border border-rose-500/40 rounded-2xl p-3 text-xs font-bold text-rose-200 mt-2">
              <span>
                {activeLanguage === 'gu'
                  ? 'કુલ કપાત (Total Deductions):'
                  : activeLanguage === 'en'
                  ? 'Total Deductions:'
                  : 'कुल कटौती (Total Deductions):'}
              </span>
              <span className="font-black text-sm text-rose-400">
                -₹{channel.totalExpenses.toLocaleString('en-IN')}
              </span>
            </div>
          )}
        </div>

        {/* Down Arrow Connector */}
        <div className="flex justify-center -my-2 relative z-10">
          <div className="w-6 h-6 rounded-full bg-[#12281b] border border-lime-400/40 flex items-center justify-center text-lime-400 shadow-sm">
            <ArrowDown className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Financial Step 3: Final Net in Pocket */}
        <div className="bg-gradient-to-r from-emerald-500 via-emerald-400 to-lime-400 text-slate-950 rounded-2xl p-4 my-3 shadow-xl">
          <div className="text-[10px] font-black uppercase tracking-wider text-slate-950 mb-0.5">
            {activeLanguage === 'gu'
              ? 'અંતિમ ચોખ્ખો હાથમાં (Final Net Realization)'
              : activeLanguage === 'en'
              ? 'Final Net In Pocket'
              : 'अंतिम शुद्ध आपके हाथ में (Net In Pocket)'}
          </div>
          <div className="text-3xl font-black text-slate-950 drop-shadow-sm">
            ₹{channel.netRealization.toLocaleString('en-IN')}
          </div>
          <p className="text-xs text-slate-950/90 font-bold mt-1">
            {activeLanguage === 'gu'
              ? 'આ રકમ તમામ ખર્ચ બાદ કર્યા પછી ખેડૂતના હાથમાં બચશે.'
              : activeLanguage === 'en'
              ? 'Exact net amount remaining in your pocket after all expenses.'
              : 'सारे खर्चे काटने के बाद यह शुद्ध राशि आपके हाथ में बचेगी।'}
          </p>
        </div>

        {/* Provenance Badge */}
        <DataSourceTrustBadge dataSource={channel.dataSource} lang={activeLanguage} />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-full mt-4 bg-white/10 hover:bg-white/20 text-white font-black text-xs py-3 rounded-2xl transition-all active:scale-95 shadow-sm border border-white/10"
        >
          {activeLanguage === 'gu' ? 'સમજાયું (બંધ કરો)' : activeLanguage === 'en' ? 'Got it (Close)' : 'समझ गया (बंद करें)'}
        </button>
      </div>
    </div>
  );
};
