'use client';

import React from 'react';
import { Sprout, Package, IndianRupee, Clock, CheckCircle2 } from 'lucide-react';
import { FarmerHarvestState } from '@/lib/agent-state';

interface HarvestSummaryCardProps {
  farmerState: FarmerHarvestState;
  activeLanguage?: 'gu' | 'hi' | 'en';
}

export const HarvestSummaryCard: React.FC<HarvestSummaryCardProps> = ({
  farmerState,
  activeLanguage = 'hi',
}) => {
  const cropTitle =
    activeLanguage === 'gu'
      ? farmerState.cropNameGu || farmerState.cropNameHi
      : activeLanguage === 'en'
      ? farmerState.cropName
      : farmerState.cropNameHi;

  const deadlineTitle =
    activeLanguage === 'gu'
      ? farmerState.cashDeadlineLabelGu || farmerState.cashDeadlineLabelHi
      : activeLanguage === 'en'
      ? farmerState.cashDeadlineLabel
      : farmerState.cashDeadlineLabelHi;

  return (
    <div className="w-full max-w-xl mx-auto bg-white border border-emerald-200 rounded-2xl p-4 md:p-5 shadow-sm mb-4 animate-fade-up">
      {/* 1. Raw Speech Recognized Banner */}
      {farmerState.rawTranscript && (
        <div className="bg-emerald-50/80 border border-emerald-200/90 rounded-xl p-3 mb-3 text-left">
          <div className="flex items-center gap-1.5 text-emerald-900 font-bold text-xs uppercase tracking-wider mb-1">
            <span>
              {activeLanguage === 'gu'
                ? '🗣️ તમારો અવાજ (What You Spoke):'
                : activeLanguage === 'en'
                ? '🗣️ Spoken Audio Input:'
                : '🗣️ आपकी आवाज़ (What You Spoke):'}
            </span>
          </div>
          <p className="text-slate-800 font-medium text-sm md:text-base italic">
            &ldquo;{farmerState.rawTranscript}&rdquo;
          </p>
        </div>
      )}

      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
            ✓
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
            {activeLanguage === 'gu'
              ? 'ઓળખાયેલ પાક અને વિગતો (Agent Extracted)'
              : activeLanguage === 'en'
              ? 'Harvest Parameters (Agent Extracted)'
              : 'पहचानी गई फसल व शर्तें (Agent Extracted)'}
          </span>
        </div>
        <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
          {activeLanguage === 'gu' ? 'મોડેલ ઇનપુટ' : activeLanguage === 'en' ? 'Model Inputs' : 'मॉडल इनपुट'}
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-left">
        {/* Crop */}
        <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-100">
          <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-1">
            <Sprout className="w-3.5 h-3.5 text-emerald-600" />
            <span>
              {activeLanguage === 'gu' ? 'પાક' : activeLanguage === 'en' ? 'Crop' : 'फसल'}
            </span>
          </div>
          <div className="font-bold text-slate-900 text-sm md:text-base">
            {cropTitle}
          </div>
          <div className="text-[11px] text-slate-400">{farmerState.cropName}</div>
        </div>

        {/* Quantity */}
        <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-100">
          <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-1">
            <Package className="w-3.5 h-3.5 text-blue-600" />
            <span>
              {activeLanguage === 'gu' ? 'જથ્થો' : activeLanguage === 'en' ? 'Quantity' : 'मात्रा'}
            </span>
          </div>
          <div className="font-bold text-slate-900 text-sm md:text-base">
            {farmerState.quantityQuintals}{' '}
            {activeLanguage === 'gu' ? 'ક્વિન્ટલ' : activeLanguage === 'en' ? 'qtl' : 'क्विंटल'}
          </div>
          <div className="text-[11px] text-slate-400">
            {farmerState.quantityQuintals * 100}{' '}
            {activeLanguage === 'gu' ? 'કિલો' : activeLanguage === 'en' ? 'kg' : 'किलो'}
          </div>
        </div>

        {/* Local Baseline */}
        <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-100">
          <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-1">
            <IndianRupee className="w-3.5 h-3.5 text-amber-600" />
            <span>
              {activeLanguage === 'gu'
                ? 'સ્થાનિક ભાવ'
                : activeLanguage === 'en'
                ? 'Local Offer'
                : 'लोकल भाव'}
            </span>
          </div>
          <div className="font-bold text-slate-900 text-sm md:text-base">
            ₹{farmerState.localOfferPerQuintal.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-slate-400">
            {activeLanguage === 'gu'
              ? 'પ્રતિ ક્વિન્ટલ ખેતરે'
              : activeLanguage === 'en'
              ? 'per quintal farmgate'
              : 'प्रति क्विंटल खेत पर'}
          </div>
        </div>

        {/* Cash Deadline */}
        <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-100">
          <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-1">
            <Clock className="w-3.5 h-3.5 text-rose-600" />
            <span>
              {activeLanguage === 'gu'
                ? 'રોકડ જરૂરિયાત'
                : activeLanguage === 'en'
                ? 'Cash Deadline'
                : 'नकद ज़रूरत'}
            </span>
          </div>
          <div className="font-bold text-slate-900 text-xs md:text-sm">
            {deadlineTitle}
          </div>
          <div className="text-[11px] text-slate-400">
            {farmerState.cashDeadlineDays === 0
              ? 'Same Day'
              : typeof farmerState.cashDeadlineDays === 'number'
              ? `T+${farmerState.cashDeadlineDays}`
              : activeLanguage === 'gu'
              ? 'સામાન્ય'
              : activeLanguage === 'en'
              ? 'Standard'
              : 'सामान्य'}
          </div>
        </div>
      </div>
    </div>
  );
};
