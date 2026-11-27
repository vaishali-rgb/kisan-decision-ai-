'use client';

import React from 'react';
import { StorageBreakEvenResult } from '@/lib/math-engine';
import { X, Warehouse, TrendingUp, AlertTriangle } from 'lucide-react';

interface StorageBreakEvenModalProps {
  storageData: StorageBreakEvenResult;
  onClose: () => void;
}

export const StorageBreakEvenModal: React.FC<StorageBreakEvenModalProps> = ({
  storageData,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-4 animate-fade-up">
      <div className="w-full max-w-lg bg-white rounded-t-3xl md:rounded-3xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto text-left">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <Warehouse className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base md:text-lg">
                गोदाम भंडारण ब्रेक-इवेन गणित
              </h3>
              <p className="text-xs text-slate-500">
                WDRA Warehouse & eNWR Pledge Loan ({storageData.holdingDays} Days)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Break-even headline banner */}
        <div className="bg-amber-500 text-slate-950 rounded-2xl p-5 mb-5 shadow-sm">
          <span className="text-[11px] font-bold uppercase tracking-wider block opacity-85">
            न्यूनतम आवश्यक भविष्य भाव (Break-Even Price)
          </span>
          <div className="text-3xl font-black my-1">
            ₹{storageData.breakEvenFuturePricePerQuintal.toLocaleString('en-IN')}{' '}
            <span className="text-sm font-semibold">/ क्विंटल</span>
          </div>
          <p className="text-xs opacity-90 leading-relaxed">
            यदि 60 दिन बाद मंडी भाव इससे ऊपर जाएगा, तभी वेयरहाउस में माल रोकने पर नफा होगा। अन्यथा आज ही बेचना बेहतर है।
          </p>
        </div>

        {/* Modeled Storage Deductions */}
        <div className="space-y-2 mb-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            60 दिन के अनुमानित खर्चे (NABCONS 2022 Grounded):
          </h4>
          {storageData.costBreakdown.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-slate-50 rounded-xl p-2.5 border border-slate-100 text-xs"
            >
              <span className="text-slate-700 font-medium">{item.nameHi}</span>
              <span className="font-bold text-slate-900">₹{item.amount.toLocaleString('en-IN')}</span>
            </div>
          ))}

          <div className="flex items-center justify-between bg-slate-100 rounded-xl p-2.5 text-xs font-bold text-slate-900">
            <span>कुल भंडारण व ब्याज खर्च:</span>
            <span>₹{storageData.totalStorageAndFinanceCost.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Scenario simulation table */}
        <div className="border border-slate-200 rounded-2xl overflow-hidden mb-5">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="p-2.5">भविष्य भाव</th>
                <th className="p-2.5">शुद्ध हाथ में</th>
                <th className="p-2.5 text-right">नफा / नुकसान</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {storageData.scenarios.map((sc, i) => (
                <tr key={i} className="hover:bg-slate-50">
                  <td className="p-2.5 font-bold">₹{sc.futurePrice}/q</td>
                  <td className="p-2.5 text-slate-600">₹{sc.netRealization.toLocaleString('en-IN')}</td>
                  <td
                    className={`p-2.5 text-right font-bold ${
                      sc.gainLossVsImmediate > 0
                        ? 'text-emerald-700'
                        : sc.gainLossVsImmediate < 0
                        ? 'text-rose-600'
                        : 'text-slate-500'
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
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3 rounded-xl transition-all"
        >
          बंद करें
        </button>
      </div>
    </div>
  );
};
