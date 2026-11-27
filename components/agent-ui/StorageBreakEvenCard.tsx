'use client';

import React from 'react';
import { StorageBreakEvenResult } from '@/lib/math-engine';
import { X, Warehouse, TrendingUp, AlertTriangle, ShieldCheck } from 'lucide-react';

interface StorageBreakEvenModalProps {
  storageData: StorageBreakEvenResult;
  onClose: () => void;
  activeLanguage?: 'gu' | 'hi' | 'en';
}

export const StorageBreakEvenModal: React.FC<StorageBreakEvenModalProps> = ({
  storageData,
  onClose,
  activeLanguage = 'hi',
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end md:items-center justify-center p-0 md:p-4 animate-fade-up">
      <div className="w-full max-w-lg bg-[#0c1611] text-white rounded-t-3xl md:rounded-3xl p-5 md:p-6 shadow-2xl max-h-[90vh] overflow-y-auto text-left border border-amber-500/35">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-amber-400/20 text-amber-300 flex items-center justify-center border border-amber-400/30 shadow-xs">
              <Warehouse className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="font-black text-white text-base md:text-lg leading-tight">
                {activeLanguage === 'gu'
                  ? 'ગોડાઉન સંગ્રહ બ્રેક-ઇવન ગણિત'
                  : activeLanguage === 'en'
                  ? 'Warehouse Storage Break-Even Math'
                  : 'गोदाम भंडारण ब्रेक-इवेन गणित'}
              </h3>
              <p className="text-xs text-slate-400 font-medium">
                WDRA Warehouse & eNWR Pledge Loan ({storageData.holdingDays} Days)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 flex items-center justify-center transition-all active:scale-95"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Break-even headline banner */}
        <div className="bg-gradient-to-br from-amber-500 via-amber-400 to-amber-500 text-slate-950 rounded-2xl p-5 mb-5 shadow-lg shadow-amber-500/20">
          <span className="text-[10px] font-black uppercase tracking-wider block text-slate-950/90">
            {activeLanguage === 'gu'
              ? 'ન્યૂનતમ જરૂરી ભવિષ્ય ભાવ (Break-Even Target)'
              : activeLanguage === 'en'
              ? 'Required Future Price (Break-Even)'
              : 'न्यूनतम आवश्यक भविष्य भाव (Break-Even Target)'}
          </span>
          <div className="text-3xl font-black my-1 text-slate-950">
            ₹{storageData.breakEvenFuturePricePerQuintal.toLocaleString('en-IN')}{' '}
            <span className="text-sm font-bold text-slate-900">
              {activeLanguage === 'gu' ? '/ ક્વિન્ટલ' : activeLanguage === 'en' ? '/ quintal' : '/ क्विंटल'}
            </span>
          </div>
          <p className="text-xs font-bold text-slate-950/90 leading-relaxed">
            {activeLanguage === 'gu'
              ? 'જો 60 દિવસ પછી મંડી ભાવ આનાથી વધુ જાય, તો જ ગોડાઉનમાં માલ રોકવાથી ફાયદો થશે.'
              : activeLanguage === 'en'
              ? 'Holding stock only pays off if the mandi rate exceeds this break-even target after 60 days.'
              : 'यदि 60 दिन बाद मंडी भाव इससे ऊपर जाएगा, तभी वेयरहाउस में माल रोकने पर नफा होगा। अन्यथा आज ही बेचना बेहतर है।'}
          </p>
        </div>

        {/* Modeled Storage Deductions */}
        <div className="space-y-2 mb-5">
          <h4 className="text-xs font-black uppercase tracking-wider text-slate-300 mb-2">
            {activeLanguage === 'gu'
              ? '60 દિવસના અનુમાનિત ખર્ચા (NABCONS 2022 આધારિત):'
              : activeLanguage === 'en'
              ? '60-Day Estimated Costs (NABCONS Grounded):'
              : '60 दिन के अनुमानित खर्चे (NABCONS 2022 Grounded):'}
          </h4>
          {storageData.costBreakdown.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-[#0e1913] rounded-2xl p-3 border border-white/5 text-xs"
            >
              <span className="text-slate-200 font-semibold">{item.nameHi}</span>
              <span className="font-black text-white">₹{item.amount.toLocaleString('en-IN')}</span>
            </div>
          ))}

          <div className="flex items-center justify-between bg-amber-400/10 border border-amber-400/30 rounded-2xl p-3 text-xs font-black text-amber-300">
            <span>
              {activeLanguage === 'gu'
                ? 'કુલ સંગ્રહ અને વ્યાજ ખર્ચ:'
                : activeLanguage === 'en'
                ? 'Total Storage & Finance Cost:'
                : 'कुल भंडारण व ब्याज खर्च:'}
            </span>
            <span className="text-sm">₹{storageData.totalStorageAndFinanceCost.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Scenario simulation table */}
        <div className="border border-white/10 rounded-2xl overflow-hidden mb-5 bg-[#0a120d]">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-[#101b14] text-slate-300 font-bold border-b border-white/10">
              <tr>
                <th className="p-3">
                  {activeLanguage === 'gu' ? 'ભવિષ્ય ભાવ' : activeLanguage === 'en' ? 'Future Rate' : 'भविष्य भाव'}
                </th>
                <th className="p-3">
                  {activeLanguage === 'gu' ? 'શુદ્ધ હાથમાં' : activeLanguage === 'en' ? 'Net In Pocket' : 'शुद्ध हाथ में'}
                </th>
                <th className="p-3 text-right">
                  {activeLanguage === 'gu' ? 'નફો / નુકસાન' : activeLanguage === 'en' ? 'Gain / Loss' : 'नफा / नुकसान'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {storageData.scenarios.map((sc, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors">
                  <td className="p-3 font-black text-white">₹{sc.futurePrice}/q</td>
                  <td className="p-3 text-slate-300 font-medium">₹{sc.netRealization.toLocaleString('en-IN')}</td>
                  <td
                    className={`p-3 text-right font-black ${
                      sc.gainLossVsImmediate > 0
                        ? 'text-lime-400'
                        : sc.gainLossVsImmediate < 0
                        ? 'text-rose-400'
                        : 'text-slate-400'
                    }`}
                  >
                    {sc.gainLossVsImmediate > 0
                      ? `+₹${sc.gainLossVsImmediate.toLocaleString('en-IN')}`
                      : sc.gainLossVsImmediate < 0
                      ? `-₹${Math.abs(sc.gainLossVsImmediate).toLocaleString('en-IN')}`
                      : 'समान (₹0)'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button
          onClick={onClose}
          className="w-full bg-white/10 hover:bg-white/20 text-white font-black text-xs py-3.5 rounded-2xl transition-all active:scale-95 shadow-sm border border-white/10"
        >
          {activeLanguage === 'gu' ? 'બંધ કરો' : activeLanguage === 'en' ? 'Close' : 'बंद करें'}
        </button>
      </div>
    </div>
  );
};
