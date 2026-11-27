'use client';

import React from 'react';
import { Sprout, Package, IndianRupee, Clock, CheckCircle2, MessageSquareQuote } from 'lucide-react';
import { FarmerHarvestState } from '@/lib/agent-state';

interface HarvestSummaryCardProps {
  farmerState: FarmerHarvestState;
  activeLanguage?: 'gu' | 'hi' | 'en';
}

function getCropEmoji(name?: string): string {
  const n = (name || '').toLowerCase();
  if (n.includes('okra') || n.includes('भिंडी') || n.includes('ભીંડા')) return '🌿';
  if (n.includes('wheat') || n.includes('गेहूं') || n.includes('ઘઉં')) return '🌾';
  if (n.includes('banana') || n.includes('केला') || n.includes('કેળા')) return '🍌';
  if (n.includes('strawberry') || n.includes('स्ट्रॉबेरी') || n.includes('સ્ટ્રોબેરી')) return '🍓';
  if (n.includes('potato') || n.includes('आलू') || n.includes('બટાકા')) return '🥔';
  return '🌱';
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

  const cropEmoji = getCropEmoji(farmerState.cropName);

  return (
    <div className="w-full max-w-xl mx-auto bg-white border border-emerald-900/10 rounded-3xl p-4 md:p-5 shadow-sm agro-card-glow mb-4 animate-fade-up text-left">
      {/* 1. Spoken Audio Input Dialogue Bubble */}
      {farmerState.rawTranscript && (
        <div className="bg-gradient-to-r from-emerald-50 via-[#f0fbf4] to-emerald-50 border border-emerald-200/90 rounded-2xl p-3.5 mb-3.5 shadow-inner">
          <div className="flex items-center justify-between text-emerald-900 font-bold text-xs uppercase tracking-wider mb-1">
            <span className="flex items-center gap-1.5">
              <MessageSquareQuote className="w-4 h-4 text-emerald-700" />
              {activeLanguage === 'gu'
                ? 'તમારો અવાજ (WHAT YOU SPOKE):'
                : activeLanguage === 'en'
                ? 'SPOKEN AUDIO INPUT:'
                : 'आपकी आवाज़ (WHAT YOU SPOKE):'}
            </span>
            <span className="text-[10px] text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full font-semibold">
              Voice-First
            </span>
          </div>
          <p className="text-slate-800 font-medium text-sm md:text-base italic leading-snug">
            &ldquo;{farmerState.rawTranscript}&rdquo;
          </p>
        </div>
      )}

      {/* Card Header & Verification Indicator */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3.5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center font-black text-xs shadow-sm">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <span className="text-xs font-black uppercase tracking-wider text-slate-700">
            {activeLanguage === 'gu'
              ? 'ઓળખાયેલ પાક અને વિગતો (Agent Extracted)'
              : activeLanguage === 'en'
              ? 'Harvest Parameters (Agent Extracted)'
              : 'पहचानी गई फसल व शर्तें (Agent Extracted)'}
          </span>
        </div>
        <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100/80 px-2.5 py-0.5 rounded-full border border-emerald-200">
          {activeLanguage === 'gu' ? 'મોડેલ ઇનપુટ' : activeLanguage === 'en' ? 'Model Inputs' : 'मॉडल इनपुट'}
        </span>
      </div>

      {/* 4 Clean Metric Tiles */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 text-left">
        {/* Crop */}
        <div className="bg-emerald-50/60 rounded-2xl p-3 border border-emerald-100 transition-all hover:bg-emerald-50">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1">
            <span className="font-semibold text-emerald-900">
              {activeLanguage === 'gu' ? 'પાક' : activeLanguage === 'en' ? 'Crop' : 'फसल'}
            </span>
            <span className="text-base">{cropEmoji}</span>
          </div>
          <div className="font-black text-slate-900 text-sm md:text-base leading-tight">
            {cropTitle}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5 truncate">{farmerState.cropName}</div>
        </div>

        {/* Quantity */}
        <div className="bg-sky-50/60 rounded-2xl p-3 border border-sky-100 transition-all hover:bg-sky-50">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1">
            <span className="font-semibold text-sky-900">
              {activeLanguage === 'gu' ? 'જથ્થો' : activeLanguage === 'en' ? 'Quantity' : 'मात्रा'}
            </span>
            <Package className="w-3.5 h-3.5 text-sky-600" />
          </div>
          <div className="font-black text-slate-900 text-sm md:text-base leading-tight">
            {farmerState.quantityQuintals}{' '}
            {activeLanguage === 'gu' ? 'ક્વિન્ટલ' : activeLanguage === 'en' ? 'qtl' : 'क्विंटल'}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            {farmerState.quantityQuintals * 100}{' '}
            {activeLanguage === 'gu' ? 'કિલો' : activeLanguage === 'en' ? 'kg' : 'किलो'}
          </div>
        </div>

        {/* Local Baseline */}
        <div className="bg-amber-50/60 rounded-2xl p-3 border border-amber-100 transition-all hover:bg-amber-50">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1">
            <span className="font-semibold text-amber-900">
              {activeLanguage === 'gu'
                ? 'સ્થાનિક ભાવ'
                : activeLanguage === 'en'
                ? 'Local Offer'
                : 'लोकल भाव'}
            </span>
            <IndianRupee className="w-3.5 h-3.5 text-amber-600" />
          </div>
          <div className="font-black text-slate-900 text-sm md:text-base leading-tight">
            ₹{farmerState.localOfferPerQuintal.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            {activeLanguage === 'gu'
              ? 'પ્રતિ ક્વિન્ટલ ખેતરે'
              : activeLanguage === 'en'
              ? 'per quintal farmgate'
              : 'प्रति क्विंटल खेत पर'}
          </div>
        </div>

        {/* Cash Deadline */}
        <div className={`rounded-2xl p-3 border transition-all ${
          farmerState.cashDeadlineDays === 0
            ? 'bg-rose-50/70 border-rose-200 hover:bg-rose-50'
            : 'bg-slate-50 rounded-2xl border-slate-200/80 hover:bg-slate-100/60'
        }`}>
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1">
            <span className={`font-semibold ${farmerState.cashDeadlineDays === 0 ? 'text-rose-900' : 'text-slate-700'}`}>
              {activeLanguage === 'gu'
                ? 'રોકડ જરૂરિયાત'
                : activeLanguage === 'en'
                ? 'Cash Deadline'
                : 'नकद ज़रूरत'}
            </span>
            <Clock className={`w-3.5 h-3.5 ${farmerState.cashDeadlineDays === 0 ? 'text-rose-600' : 'text-slate-500'}`} />
          </div>
          <div className="font-black text-slate-900 text-xs md:text-sm leading-tight">
            {deadlineTitle}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            {farmerState.cashDeadlineDays === 0
              ? activeLanguage === 'gu'
                ? 'આજે જ જોઈએ'
                : activeLanguage === 'en'
                ? 'Immediate Cash'
                : 'तत्काल भुगतान'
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
