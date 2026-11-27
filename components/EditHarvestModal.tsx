'use client';

import React, { useState } from 'react';
import { FarmerHarvestState } from '@/lib/agent-state';
import { X, Sprout, Package, IndianRupee, Clock, Check } from 'lucide-react';

interface EditHarvestModalProps {
  initialState: FarmerHarvestState;
  onSave: (updatedState: FarmerHarvestState) => void;
  onClose: () => void;
  activeLanguage?: 'gu' | 'hi' | 'en';
}

export const EditHarvestModal: React.FC<EditHarvestModalProps> = ({
  initialState,
  onSave,
  onClose,
  activeLanguage = 'hi',
}) => {
  const [quantity, setQuantity] = useState<number>(initialState.quantityQuintals);
  const [localOffer, setLocalOffer] = useState<number>(initialState.localOfferPerQuintal);
  const [isUrgentToday, setIsUrgentToday] = useState<boolean>(initialState.cashDeadlineDays === 0);

  const handleSave = () => {
    const updated: FarmerHarvestState = {
      ...initialState,
      quantityQuintals: Math.max(1, quantity),
      localOfferPerQuintal: Math.max(100, localOffer),
      cashDeadlineDays: isUrgentToday ? 0 : null,
      cashDeadlineLabel: isUrgentToday ? 'Today (Immediate Cash)' : 'Flexible (No Urgency)',
      cashDeadlineLabelHi: isUrgentToday ? 'आज ही (अति आवश्यक)' : 'कोई जल्दी नहीं (लचीला)',
      cashDeadlineLabelGu: isUrgentToday ? 'આજે જ (તાત્કાલિક રોકડ)' : 'સામાન્ય (કોઈ ઉતાવળ નથી)',
    };
    onSave(updated);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#172338]/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-up">
      <div className="w-full max-w-md bg-[#FAF9F4] rounded-3xl p-6 shadow-2xl border border-[#D9D5C5] text-left">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E2DFD2] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#145A3A] text-white flex items-center justify-center shadow-xs">
              <Sprout className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-[#172338] text-base leading-tight">
                {activeLanguage === 'gu'
                  ? 'પાકની વિગતો સુધારો'
                  : activeLanguage === 'en'
                  ? 'Edit Harvest Details'
                  : 'फसल विवरण में बदलाव करें'}
              </h3>
              <p className="text-xs text-slate-500">{initialState.cropName}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#F1EFE5] hover:bg-[#E2DFD2] text-[#172338] flex items-center justify-center transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Inputs Form */}
        <div className="space-y-4 mb-6">
          {/* Quantity Input */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#145A3A] mb-1.5 flex items-center gap-1.5">
              <Package className="w-3.5 h-3.5 text-[#299B62]" />
              <span>
                {activeLanguage === 'gu'
                  ? 'જથ્થો (ક્વિન્ટલ)'
                  : activeLanguage === 'en'
                  ? 'Harvest Quantity (Quintals)'
                  : 'मात्रा (क्विंटल)'}
              </span>
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10 rounded-xl bg-[#F1EFE5] hover:bg-[#E2DFD2] text-[#172338] font-black text-lg flex items-center justify-center border border-[#D9D5C5]"
              >
                -
              </button>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="flex-1 bg-white border border-[#D9D5C5] rounded-xl px-4 py-2 font-black text-base text-[#172338] text-center focus:outline-none focus:ring-2 focus:ring-[#145A3A]"
              />
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="w-10 h-10 rounded-xl bg-[#F1EFE5] hover:bg-[#E2DFD2] text-[#172338] font-black text-lg flex items-center justify-center border border-[#D9D5C5]"
              >
                +
              </button>
            </div>
            <p className="text-[11px] text-slate-500 mt-1 text-center font-medium">
              = {quantity * 100} {activeLanguage === 'gu' ? 'કિલોગ્રામ (kg)' : activeLanguage === 'en' ? 'kg' : 'किलोग्राम (kg)'}
            </p>
          </div>

          {/* Local Offer Price Input */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#145A3A] mb-1.5 flex items-center gap-1.5">
              <IndianRupee className="w-3.5 h-3.5 text-[#E9A23B]" />
              <span>
                {activeLanguage === 'gu'
                  ? 'સ્થાનિક વેપારીનો ભાવ (₹ / ક્વિન્ટલ)'
                  : activeLanguage === 'en'
                  ? 'Local Trader Offer (₹ / Quintal)'
                  : 'लोकल व्यापारी भाव (₹ / क्विंटल)'}
              </span>
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-slate-400 font-bold">₹</span>
              <input
                type="number"
                step="50"
                value={localOffer}
                onChange={(e) => setLocalOffer(Number(e.target.value))}
                className="w-full bg-white border border-[#D9D5C5] rounded-xl pl-8 pr-4 py-2 font-black text-base text-[#172338] focus:outline-none focus:ring-2 focus:ring-[#145A3A]"
              />
            </div>
          </div>

          {/* Cash Deadline Toggle */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#145A3A] mb-1.5 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#D9534F]" />
              <span>
                {activeLanguage === 'gu'
                  ? 'રોકડ જરૂરિયાત'
                  : activeLanguage === 'en'
                  ? 'Cash Urgency Deadline'
                  : 'नकद भुगतान ज़रूरत'}
              </span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setIsUrgentToday(false)}
                className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all ${
                  !isUrgentToday
                    ? 'bg-[#145A3A] text-white border-[#145A3A] shadow-xs'
                    : 'bg-white text-slate-700 border-[#D9D5C5] hover:bg-[#F1EFE5]'
                }`}
              >
                {activeLanguage === 'gu'
                  ? 'કોઈ ઉતાવળ નથી (લચીલું)'
                  : activeLanguage === 'en'
                  ? 'Flexible (No Urgency)'
                  : 'कोई जल्दी नहीं (लचीला)'}
              </button>
              <button
                type="button"
                onClick={() => setIsUrgentToday(true)}
                className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all ${
                  isUrgentToday
                    ? 'bg-[#D9534F] text-white border-[#D9534F] shadow-xs'
                    : 'bg-white text-slate-700 border-[#D9D5C5] hover:bg-[#F1EFE5]'
                }`}
              >
                {activeLanguage === 'gu'
                  ? 'આજે જ રોકડ જોઈએ'
                  : activeLanguage === 'en'
                  ? 'Today (Immediate Cash)'
                  : 'आज ही नकद चाहिए'}
              </button>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 bg-[#F1EFE5] hover:bg-[#E2DFD2] text-slate-700 font-bold text-xs py-3 rounded-xl transition-all"
          >
            {activeLanguage === 'gu' ? 'રદ કરો' : activeLanguage === 'en' ? 'Cancel' : 'रद्द करें'}
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 bg-[#145A3A] hover:bg-[#0C3D2B] text-white font-bold text-xs py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
          >
            <Check className="w-4 h-4" />
            <span>{activeLanguage === 'gu' ? 'સાચવો' : activeLanguage === 'en' ? 'Save Changes' : 'बदलाव सहेजें'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
