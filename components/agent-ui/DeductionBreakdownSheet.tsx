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
    <div className="fixed inset-0 z-50 bg-[#172338]/60 backdrop-blur-xs flex items-end md:items-center justify-center p-0 md:p-4 animate-fade-up">
      <div className="w-full max-w-lg bg-[#FAF9F4] rounded-t-3xl md:rounded-3xl p-5 md:p-6 shadow-2xl max-h-[90vh] overflow-y-auto text-left border border-[#D9D5C5]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E2DFD2] pb-3.5 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-[#145A3A] text-white flex items-center justify-center shadow-xs">
              <Receipt className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-[#172338] text-base md:text-lg leading-tight">
                {activeLanguage === 'gu'
                  ? 'પારદર્શક કપાત હિસાબ (Deduction Math)'
                  : activeLanguage === 'en'
                  ? 'Itemized Expense Breakdown'
                  : 'पारदर्शी कटौती विवरण (Deduction Math)'}
              </h3>
              <p className="text-xs text-slate-500 font-medium">{channelTitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#F1EFE5] hover:bg-[#E2DFD2] text-[#172338] flex items-center justify-center transition-all active:scale-95"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Formula Explanatory Banner (Section 4.E) */}
        <div className="bg-[#FAF9F4] border border-[#D9D5C5] rounded-2xl p-3 mb-4 text-xs font-mono text-[#145A3A] text-center font-bold">
          {activeLanguage === 'gu'
            ? 'સૂત્ર: કુલ આવક - વાહન ભાડું - હમાલી - મંડી સેસ = ચોખ્ખો હાથમાં'
            : activeLanguage === 'en'
            ? 'Formula: Gross Revenue - Freight - Hamali - Cess = Net In Pocket'
            : 'सूत्र: सकल मूल्य - वाहन भाड़ा - हमाली - मंडी सेस = शुद्ध हाथ में'}
        </div>

        {/* Financial Step 1: Gross Market Value */}
        <div className="bg-[#172338] text-white rounded-2xl p-4 mb-4 shadow-sm">
          <div className="text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-0.5">
            {activeLanguage === 'gu'
              ? 'કુલ બજાર મૂલ્ય (Gross Market Revenue)'
              : activeLanguage === 'en'
              ? 'Gross Market Revenue'
              : 'सकल मूल्य (Gross Market Revenue)'}
          </div>
          <div className="text-2xl font-black mb-1.5 text-white">
            ₹{channel.grossRealization.toLocaleString('en-IN')}
          </div>
          <div className="text-xs text-[#299B62] border-t border-white/10 pt-2 flex items-center justify-between font-mono font-bold">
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

        {/* Down Arrow Connector */}
        <div className="flex justify-center -my-2 relative z-10">
          <div className="w-6 h-6 rounded-full bg-white border border-[#D9D5C5] flex items-center justify-center text-slate-500 shadow-xs">
            <ArrowDown className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Financial Step 2: Line Item Deductions */}
        <div className="space-y-2 mb-4 mt-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
            {activeLanguage === 'gu'
              ? 'એક-એક રૂપિયાનો હિસાબ (Itemized Deductions):'
              : activeLanguage === 'en'
              ? 'Itemized Deductions:'
              : 'एक-एक रुपये का हिसाब (Itemized Deductions):'}
          </h4>

          {channel.expenses.length === 0 ? (
            <div className="text-xs text-slate-600 bg-white p-3.5 rounded-2xl border border-[#D9D5C5]">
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
                  className="flex items-center justify-between bg-white rounded-2xl p-3 border border-[#E2DFD2] text-xs transition-colors"
                >
                  <div>
                    <div className="font-bold text-[#172338]">{itemName}</div>
                    <div className="text-[11px] text-slate-400">
                      {item.name} {item.rateDescription ? `(${item.rateDescription})` : ''}
                    </div>
                  </div>
                  <div className="font-black text-[#D9534F] text-sm">
                    -₹{item.amount.toLocaleString('en-IN')}
                  </div>
                </div>
              );
            })
          )}

          {/* Total deductions banner */}
          {channel.expenses.length > 0 && (
            <div className="flex items-center justify-between bg-[#FAF0EF] border border-[#D9534F]/30 rounded-2xl p-3 text-xs font-bold text-[#D9534F] mt-2">
              <span>
                {activeLanguage === 'gu'
                  ? 'કુલ કપાત (Total Deductions):'
                  : activeLanguage === 'en'
                  ? 'Total Deductions:'
                  : 'कुल कटौती (Total Deductions):'}
              </span>
              <span className="font-black text-sm">
                -₹{channel.totalExpenses.toLocaleString('en-IN')}
              </span>
            </div>
          )}
        </div>

        {/* Down Arrow Connector */}
        <div className="flex justify-center -my-2 relative z-10">
          <div className="w-6 h-6 rounded-full bg-white border border-[#D9D5C5] flex items-center justify-center text-slate-500 shadow-xs">
            <ArrowDown className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Financial Step 3: Final Net in Pocket */}
        <div className="bg-[#145A3A] text-white rounded-2xl p-4 my-3 shadow-md">
          <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-200 mb-0.5">
            {activeLanguage === 'gu'
              ? 'અંતિમ ચોખ્ખો હાથમાં (Final Net Realization)'
              : activeLanguage === 'en'
              ? 'Final Net In Pocket'
              : 'अंतिम शुद्ध आपके हाथ में (Net In Pocket)'}
          </div>
          <div className="text-3xl font-black text-white">
            ₹{channel.netRealization.toLocaleString('en-IN')}
          </div>
          <p className="text-xs text-emerald-100 font-medium mt-1">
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
          className="w-full mt-4 bg-[#172338] hover:bg-[#0C3D2B] text-white font-bold text-xs py-3 rounded-2xl transition-all active:scale-95 shadow-xs"
        >
          {activeLanguage === 'gu' ? 'સમજાયું (બંધ કરો)' : activeLanguage === 'en' ? 'Got it (Close)' : 'समझ गया (बंद करें)'}
        </button>
      </div>
    </div>
  );
};
