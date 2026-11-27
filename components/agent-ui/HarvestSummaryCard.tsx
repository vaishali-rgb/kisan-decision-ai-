'use client';

import React from 'react';
import { Sprout, Package, IndianRupee, Clock, CheckCircle2, MessageSquareQuote, Edit3, RotateCcw, ArrowRight, MapPin } from 'lucide-react';
import { FarmerHarvestState } from '@/lib/agent-state';

interface HarvestSummaryCardProps {
  farmerState: FarmerHarvestState;
  activeLanguage?: 'gu' | 'hi' | 'en';
  showConfirmationActions?: boolean;
  onConfirm?: () => void;
  onEdit?: () => void;
  onRetry?: () => void;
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
  showConfirmationActions = false,
  onConfirm,
  onEdit,
  onRetry,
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
    <div className="w-full max-w-xl mx-auto bg-white border border-[#D9D5C5] rounded-3xl p-5 md:p-6 shadow-sm mb-5 animate-fade-up text-left">
      {/* 1. Spoken Audio Input Dialogue Bubble */}
      {farmerState.rawTranscript && (
        <div className="bg-[#FAF9F4] border border-[#E2DFD2] rounded-2xl p-3.5 mb-4">
          <div className="flex items-center justify-between text-[#145A3A] font-bold text-xs uppercase tracking-wider mb-1.5">
            <span className="flex items-center gap-1.5">
              <MessageSquareQuote className="w-4 h-4 text-[#299B62]" />
              {activeLanguage === 'gu'
                ? 'તમારો અવાજ (WHAT YOU SPOKE):'
                : activeLanguage === 'en'
                ? 'SPOKEN AUDIO INPUT:'
                : 'आपकी आवाज़ (WHAT YOU SPOKE):'}
            </span>
            <span className="text-[10px] text-[#145A3A] bg-[#299B62]/10 px-2 py-0.5 rounded-full font-bold">
              Voice Input
            </span>
          </div>
          <p className="text-[#172338] font-semibold text-sm md:text-base italic leading-snug">
            &ldquo;{farmerState.rawTranscript}&rdquo;
          </p>
        </div>
      )}

      {/* Header Indicator */}
      <div className="flex items-center justify-between border-b border-[#F1EFE5] pb-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[#145A3A] text-white flex items-center justify-center font-black text-xs shadow-xs">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#172338]">
            {activeLanguage === 'gu'
              ? 'ઓળખાયેલ પાક વિગતો (Extracted Harvest)'
              : activeLanguage === 'en'
              ? 'Extracted Harvest Parameters'
              : 'पहचाना गया फसल विवरण (Extracted Harvest)'}
          </span>
        </div>
        <span className="text-[11px] font-bold text-[#145A3A] bg-[#299B62]/10 px-2.5 py-0.5 rounded-full border border-[#299B62]/20">
          {activeLanguage === 'gu' ? 'મોડેલ ઇનપુટ' : activeLanguage === 'en' ? 'Model Inputs' : 'मॉडल इनपुट'}
        </span>
      </div>

      {/* 4 Clean Metric Cards (Section 3.D) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-left">
        {/* 1. Crop Card */}
        <div className="bg-[#FAF9F4] rounded-2xl p-3.5 border border-[#E2DFD2] transition-all hover:border-[#145A3A]/40">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1">
            <span className="font-bold text-[#145A3A] uppercase text-[10px] tracking-wider">
              {activeLanguage === 'gu' ? 'પાક' : activeLanguage === 'en' ? 'Crop' : 'फसल'}
            </span>
            <span className="text-lg">{cropEmoji}</span>
          </div>
          <div className="font-black text-[#172338] text-base leading-tight">
            {cropTitle}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5 truncate">{farmerState.cropName}</div>
        </div>

        {/* 2. Quantity Card */}
        <div className="bg-[#FAF9F4] rounded-2xl p-3.5 border border-[#E2DFD2] transition-all hover:border-[#299B62]/40">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1">
            <span className="font-bold text-[#299B62] uppercase text-[10px] tracking-wider flex items-center gap-1">
              <Package className="w-3 h-3 text-[#299B62]" />
              {activeLanguage === 'gu' ? 'જથ્થો' : activeLanguage === 'en' ? 'Quantity' : 'मात्रा'}
            </span>
          </div>
          <div className="font-black text-[#172338] text-base leading-tight">
            {farmerState.quantityQuintals}{' '}
            <span className="text-xs font-bold text-slate-600">
              {activeLanguage === 'gu' ? 'ક્વિન્ટલ' : activeLanguage === 'en' ? 'qtl' : 'क्विंटल'}
            </span>
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            = {farmerState.quantityQuintals * 100}{' '}
            {activeLanguage === 'gu' ? 'કિલો' : activeLanguage === 'en' ? 'kg' : 'किलो'}
          </div>
        </div>

        {/* 3. Location & Local Baseline Offer Card */}
        <div className="bg-[#FAF9F4] rounded-2xl p-3.5 border border-[#E2DFD2] transition-all hover:border-[#E9A23B]/50">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1">
            <span className="font-bold text-[#E9A23B] uppercase text-[10px] tracking-wider flex items-center gap-1">
              <IndianRupee className="w-3 h-3 text-[#E9A23B]" />
              {activeLanguage === 'gu' ? 'સ્થાનિક ભાવ' : activeLanguage === 'en' ? 'Local Offer' : 'लोकल भाव'}
            </span>
          </div>
          <div className="font-black text-[#172338] text-base leading-tight">
            ₹{farmerState.localOfferPerQuintal.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-0.5">
            <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
            <span className="truncate">{farmerState.district || 'South Gujarat'}</span>
          </div>
        </div>

        {/* 4. Cash Deadline Card */}
        <div className={`rounded-2xl p-3.5 border transition-all ${
          farmerState.cashDeadlineDays === 0
            ? 'bg-[#FAF0EF] border-[#D9534F]/40'
            : 'bg-[#FAF9F4] border-[#E2DFD2]'
        }`}>
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1">
            <span className={`font-bold uppercase text-[10px] tracking-wider flex items-center gap-1 ${
              farmerState.cashDeadlineDays === 0 ? 'text-[#D9534F]' : 'text-slate-600'
            }`}>
              <Clock className="w-3 h-3" />
              {activeLanguage === 'gu' ? 'રોકડ જરૂરિયાત' : activeLanguage === 'en' ? 'Cash Deadline' : 'नकद ज़रूरत'}
            </span>
          </div>
          <div className="font-black text-[#172338] text-xs md:text-sm leading-tight">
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
              ? 'સામાન્ય સમય'
              : activeLanguage === 'en'
              ? 'Flexible'
              : 'सामान्य'}
          </div>
        </div>
      </div>

      {/* Action Controls for Single Page (Section 3.E) */}
      <div className="mt-5 pt-4 border-t border-[#F1EFE5] flex flex-col sm:flex-row items-center gap-2.5">
        {/* Quick Jump / Scroll to Markets Analysis */}
        <button
          type="button"
          onClick={() => {
            if (onConfirm) onConfirm();
            document.getElementById('market-decision-section')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="w-full sm:flex-1 bg-[#145A3A] hover:bg-[#0C3D2B] text-white font-black text-xs md:text-sm py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
        >
          <span>
            {activeLanguage === 'gu'
              ? 'બજાર સરખામણી અને નિર્ણય જુઓ'
              : activeLanguage === 'en'
              ? 'View Market Decision Analysis'
              : 'मंडी तुलना और निर्णय देखें'}
          </span>
          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
        </button>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          {/* Edit Details Button */}
          {onEdit && (
            <button
              type="button"
              onClick={onEdit}
              className="flex-1 sm:flex-initial bg-[#F1EFE5] hover:bg-[#E2DFD2] text-[#172338] font-bold text-xs py-3 px-3.5 rounded-xl border border-[#D9D5C5] transition-all flex items-center justify-center gap-1.5 active:scale-95"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{activeLanguage === 'gu' ? 'સુધારો' : activeLanguage === 'en' ? 'Edit Details' : 'बदलें'}</span>
            </button>
          )}

          {/* Retry Voice Input Button */}
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="flex-1 sm:flex-initial bg-[#FAF9F4] hover:bg-[#F1EFE5] text-slate-700 font-bold text-xs py-3 px-3.5 rounded-xl border border-[#D9D5C5] transition-all flex items-center justify-center gap-1.5 active:scale-95"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{activeLanguage === 'gu' ? 'ફરીથી બોલો' : activeLanguage === 'en' ? 'Retry Voice' : 'दोबारा बोलें'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
