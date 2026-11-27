'use client';

import React from 'react';
import { ChannelResult } from '@/lib/math-engine';
import { X, Receipt } from 'lucide-react';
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
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-4 animate-fade-up">
      <div className="w-full max-w-lg bg-white rounded-t-3xl md:rounded-3xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto text-left">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <Receipt className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base md:text-lg">
                {activeLanguage === 'gu'
                  ? 'પારદર્શક કપાત હિસાબ (Deduction Math)'
                  : activeLanguage === 'en'
                  ? 'Itemized Deduction Math'
                  : 'पारदर्शी कटौती विवरण (Deduction Math)'}
              </h3>
              <p className="text-xs text-slate-500">{channelTitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Master Realization Calculation */}
        <div className="bg-slate-900 text-white rounded-2xl p-4 mb-5 shadow-inner">
          <div className="text-xs text-slate-400 mb-1">
            {activeLanguage === 'gu'
              ? 'કુલ બજાર મૂલ્ય (Gross Market Value)'
              : activeLanguage === 'en'
              ? 'Gross Market Value'
              : 'सकल मूल्य (Gross Market Value)'}
          </div>
          <div className="text-xl md:text-2xl font-black mb-3">
            ₹{channel.grossRealization.toLocaleString('en-IN')}
          </div>
          <div className="text-xs text-emerald-400 border-t border-slate-800 pt-2 flex items-center justify-between font-mono">
            <span>
              {activeLanguage === 'gu'
                ? 'સ્વીકૃત વજન:'
                : activeLanguage === 'en'
                ? 'Accepted Quantity:'
                : 'स्वीकृत वजन:'}
            </span>
            <span>
              {channel.acceptedQuantityQuintals}{' '}
              {activeLanguage === 'gu' ? 'ક્વિન્ટલ' : activeLanguage === 'en' ? 'qtl' : 'क्विंटल'}
            </span>
          </div>
        </div>

        {/* Itemized Deductions List */}
        <div className="space-y-2.5 mb-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            {activeLanguage === 'gu'
              ? 'એક-એક રૂપિયાનો હિસાબ (Line Item Deductions):'
              : activeLanguage === 'en'
              ? 'Verified Itemized Deductions:'
              : 'एक-एक रुपये का हिसाब (Deductions Line Items):'}
          </h4>

          {channel.expenses.length === 0 ? (
            <div className="text-xs text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100">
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
                  className="flex items-center justify-between bg-slate-50 rounded-xl p-3 border border-slate-100 text-xs"
                >
                  <div>
                    <div className="font-bold text-slate-800">{itemName}</div>
                    <div className="text-[11px] text-slate-400">
                      {item.name} {item.rateDescription ? `(${item.rateDescription})` : ''}
                    </div>
                  </div>
                  <div className="font-bold text-rose-600">
                    -₹{item.amount.toLocaleString('en-IN')}
                  </div>
                </div>
              );
            })
          )}

          {/* Total deductions */}
          <div className="flex items-center justify-between bg-rose-50 border border-rose-100 rounded-xl p-3 text-xs font-bold text-rose-900 mt-3">
            <span>
              {activeLanguage === 'gu'
                ? 'કુલ કપાત (Total Expenses):'
                : activeLanguage === 'en'
                ? 'Total Deductions:'
                : 'कुल कटौती (Total Expenses):'}
            </span>
            <span>-₹{channel.totalExpenses.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Net Hand-in-Pocket Final */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-emerald-900 mb-4">
          <div className="text-xs font-semibold text-emerald-700">
            {activeLanguage === 'gu'
              ? 'તમામ ખર્ચ બાદ ખેડૂતના હાથમાં ચોખ્ખી રકમ:'
              : activeLanguage === 'en'
              ? 'Net Realization In Hand:'
              : 'सारे खर्चे काटने के बाद किसान को शुद्ध प्राप्त:'}
          </div>
          <div className="text-2xl font-black text-emerald-900 my-1">
            ₹{channel.netRealization.toLocaleString('en-IN')}
          </div>
          <div className="text-xs text-emerald-800/80">
            {activeLanguage === 'gu'
              ? `(પ્રતિ ક્વિન્ટલ ચોખ્ખો ભાવ: ₹${channel.netPricePerQuintal.toLocaleString('en-IN')}/q)`
              : activeLanguage === 'en'
              ? `(Effective Net Rate: ₹${channel.netPricePerQuintal.toLocaleString('en-IN')}/q)`
              : `(प्रति क्विंटल वास्तविक शुद्ध भाव: ₹${channel.netPricePerQuintal.toLocaleString('en-IN')}/q)`}
          </div>
        </div>

        {/* Provenance Badge */}
        <div className="mb-4">
          <DataSourceTrustBadge dataSource={channel.dataSource} lang={activeLanguage} />
        </div>

        {/* Safe Dismiss Button */}
        <button
          onClick={onClose}
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3 rounded-xl transition-all active:scale-98"
        >
          {activeLanguage === 'gu'
            ? 'સમજાઈ ગયું (પાછા જાઓ)'
            : activeLanguage === 'en'
            ? 'Got it (Close)'
            : 'समझ गया (वापस जाएं)'}
        </button>
      </div>
    </div>
  );
};
