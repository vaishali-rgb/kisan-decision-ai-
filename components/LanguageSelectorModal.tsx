'use client';

import React, { useState } from 'react';
import { X, Search, Globe, Check, Sparkles } from 'lucide-react';
import { ALL_22_INDIAN_LANGUAGES, LanguageMeta } from '@/lib/languages';
import { getLanguageCapability } from '@/lib/language-capabilities';

interface LanguageSelectorModalProps {
  currentLanguageCode: string;
  onSelectLanguage: (lang: LanguageMeta) => void;
  onClose: () => void;
}

export const LanguageSelectorModal: React.FC<LanguageSelectorModalProps> = ({
  currentLanguageCode,
  onSelectLanguage,
  onClose,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');

  const regions = ['All', 'West', 'North', 'South', 'East', 'North-East'];

  const filteredLanguages = ALL_22_INDIAN_LANGUAGES.filter((lang) => {
    const matchesSearch =
      lang.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lang.nativeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lang.greeting.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion = selectedRegion === 'All' || lang.region === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-md animate-fade-in">
      <div
        className="w-full max-w-2xl bg-[#FAF9F4] border border-[#D9D5C5] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[88vh] animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-white px-5 py-4 border-b border-[#E2DFD2] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#145A3A] text-white flex items-center justify-center shadow-xs">
              <Globe className="w-5 h-5 text-white stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-[#172338]">
                  अपनी मातृभाषा चुनें (Select Language)
                </h2>
                <span className="text-[10px] bg-[#299B62]/10 text-[#145A3A] font-black px-2 py-0.5 rounded-full border border-[#299B62]/20">
                  22 LANGUAGES
                </span>
              </div>
              <p className="text-xs text-slate-600 font-medium">
                भारत की सभी 22 आठवीं अनुसूची भाषाएं · AI Sovereign Speech Engine
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#FAF9F4] hover:bg-[#E2DFD2] border border-[#D9D5C5] text-slate-700 flex items-center justify-center transition-all active:scale-95"
            aria-label="Close"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Search & Region Filter Bar */}
        <div className="p-4 bg-[#FAF9F4] border-b border-[#E2DFD2] space-y-3">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="भाषा खोजें / Search language (e.g. Marathi, Tamil, বাংলা)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#D9D5C5] focus:border-[#145A3A] focus:ring-2 focus:ring-[#145A3A]/10 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm font-semibold text-[#172338] outline-none transition-all placeholder:text-slate-400"
            />
          </div>

          {/* Region Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {regions.map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setSelectedRegion(region)}
                className={`text-[11px] font-bold px-3 py-1 rounded-full whitespace-nowrap transition-all active:scale-95 ${
                  selectedRegion === region
                    ? 'bg-[#145A3A] text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-[#E2DFD2] border border-[#D9D5C5]'
                }`}
              >
                {region === 'All' ? 'सभी भाषाएं (All 22)' : `${region} India`}
              </button>
            ))}
          </div>
        </div>

        {/* 22 Languages Grid */}
        <div className="p-4 overflow-y-auto flex-1 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {filteredLanguages.map((lang) => {
            const isSelected =
              lang.code.toLowerCase() === currentLanguageCode.toLowerCase() ||
              lang.shortCode.toLowerCase() === currentLanguageCode.toLowerCase();

            const cap = getLanguageCapability(lang.code);
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => {
                  onSelectLanguage(lang);
                  onClose();
                }}
                className={`p-3 rounded-2xl text-left border transition-all active:scale-95 flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#145A3A] text-white border-[#145A3A] shadow-md ring-2 ring-[#299B62]/30'
                    : 'bg-white hover:bg-white/90 border-[#D9D5C5] hover:border-[#145A3A] text-[#172338]'
                }`}
              >
                <div className="flex items-start justify-between gap-1 mb-1.5">
                  <span
                    className={`text-base sm:text-lg font-black tracking-tight leading-tight ${
                      isSelected ? 'text-white' : 'text-[#172338]'
                    }`}
                  >
                    {lang.nativeName}
                  </span>
                  {isSelected && <Check className="w-4 h-4 text-white shrink-0 mt-0.5" />}
                </div>

                <div className="flex items-center justify-between mt-auto pt-1 gap-1">
                  <span
                    className={`text-xs font-semibold ${
                      isSelected ? 'text-white/90' : 'text-slate-600'
                    }`}
                  >
                    {lang.name}
                  </span>
                  <span
                    className={`text-[9px] font-bold px-1.5 py-0.5 rounded tracking-tight ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : cap.tier === 'FULL_VOICE_AI'
                        ? 'bg-[#E8F3EB] text-[#145A3A] border border-[#299B62]/30'
                        : cap.tier === 'AI_BROWSER_VOICE'
                        ? 'bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]/30'
                        : 'bg-[#F1F5F9] text-slate-600 border border-slate-300'
                    }`}
                  >
                    {cap.tierLabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="bg-white px-5 py-3 border-t border-[#E2DFD2] flex items-center justify-between text-[11px] text-slate-500 font-medium">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#299B62]" />
            <span>AI Voice & Dialect Recognition for Bharat</span>
          </div>
          <span className="font-bold text-[#145A3A]">22 Official Languages</span>
        </div>
      </div>
    </div>
  );
};
