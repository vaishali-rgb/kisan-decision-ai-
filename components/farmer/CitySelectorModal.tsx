'use client';

import React, { useState } from 'react';
import { MapPin, Search, Navigation, X, Check, AlertCircle } from 'lucide-react';
import { LocationPermissionStatus } from '@/lib/hooks/use-farmer-location';
import { getTranslations } from '@/lib/i18n';
import { ALL_INDIA_AGRI_CITIES, AgriCityItem } from '@/lib/all-india-cities';

interface CitySelectorModalProps {
  currentCity: string;
  currentState: string;
  status: LocationPermissionStatus;
  errorMessage?: string;
  onSelectCity: (city: string, stateName: string) => void;
  onRequestGps: () => void;
  onClose: () => void;
  langCode?: string;
}

export const CitySelectorModal: React.FC<CitySelectorModalProps> = ({
  currentCity,
  currentState,
  status,
  errorMessage,
  onSelectCity,
  onRequestGps,
  onClose,
  langCode = 'hi',
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const trans = getTranslations(langCode);
  const t = {
    title: trans.selectCityTitle,
    subtitle: trans.selectCitySubtitle,
    useGps: trans.detectGpsButton,
    gpsSearching: trans.gpsSearching,
    searchPlaceholder: trans.searchCityPlaceholder,
    popularCities: trans.popularCities,
    customSelect: trans.useThisCity,
    deniedNotice: trans.code.startsWith('gu')
      ? 'સ્થાન પરવાનગી ન મળી. કૃપા કરીને નીચેથી તમારું શહેર પસંદ કરો.'
      : trans.code.startsWith('en')
      ? 'Location access was not granted. Please select your city below.'
      : 'स्थान अनुमति नहीं मिली। कृपया नीचे से अपना शहर चुनें।',
  };

  const q = searchTerm.toLowerCase().trim();
  const filtered = ALL_INDIA_AGRI_CITIES.filter((item) => {
    if (!q) return true;
    return (
      item.city.toLowerCase().includes(q) ||
      item.state.toLowerCase().includes(q) ||
      item.labelHi.toLowerCase().includes(q) ||
      item.labelGu.toLowerCase().includes(q) ||
      (item.aliases && item.aliases.some((a) => a.toLowerCase().includes(q)))
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div dir={trans.direction} className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-[#E5E7EB] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E5E7EB] flex items-center justify-between bg-[#F8FAF9]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#E8F3EB] flex items-center justify-center text-[#2D6A4F]">
              <MapPin className="w-4 h-4 text-[#2D6A4F]" />
            </div>
            <div className="text-left">
              <h3 className="text-base font-extrabold text-[#1E4630]">{t.title}</h3>
              <p className="text-xs text-[#6B7280] font-medium">{t.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-[#EBECE7] flex items-center justify-center text-[#6B7280] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Permission Denied or Error Banner */}
          {(status === 'denied' || status === 'unavailable' || errorMessage) && (
            <div className="p-3 rounded-2xl bg-[#FEF2F2] border border-[#FCA5A5] flex items-start gap-2.5 text-xs text-[#991B1B] text-left">
              <AlertCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">{t.deniedNotice}</p>
                {errorMessage && <p className="text-[11px] opacity-80 mt-0.5">{errorMessage}</p>}
              </div>
            </div>
          )}

          {/* GPS Auto-Detect Button */}
          <button
            type="button"
            onClick={onRequestGps}
            disabled={status === 'requesting'}
            className="w-full py-2.5 px-4 rounded-2xl bg-[#E8F3EB] hover:bg-[#D8ECDD] text-[#1E4630] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 border border-[#B7DBC2] transition-colors cursor-pointer disabled:opacity-50"
          >
            <Navigation className={`w-4 h-4 text-[#2D6A4F] ${status === 'requesting' ? 'animate-spin' : ''}`} />
            <span>{status === 'requesting' ? t.gpsSearching : t.useGps}</span>
          </button>

          {/* Manual Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#9CA3AF] absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-[#D1D5DB] text-xs sm:text-sm text-[#1F2923] focus:border-[#2D6A4F] focus:outline-none bg-[#FAF9F5]"
            />
          </div>

          {/* Custom typed city selection option */}
          {searchTerm.trim().length > 2 && (
            <button
              type="button"
              onClick={() => onSelectCity(searchTerm.trim(), 'India')}
              className="w-full p-2.5 rounded-2xl bg-[#F0FDF4] border border-[#86EFAC] text-left flex items-center justify-between text-xs sm:text-sm text-[#15803D] font-bold cursor-pointer hover:bg-[#DCFCE7]"
            >
              <span>{t.customSelect}: &quot;{searchTerm.trim()}&quot;</span>
              <Check className="w-4 h-4" />
            </button>
          )}

          {/* All-India Cities Grid */}
          <div className="text-left">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] mb-2.5">
              {q ? `परिणाम (${filtered.length})` : t.popularCities}
            </div>
            {filtered.length === 0 && (
              <p className="text-xs text-[#6B7280] py-2">
                कोई पूर्व-परिभाषित शहर नहीं मिला। ऊपर दिया गया हरा बटन दबाकर &quot;{searchTerm.trim()}&quot; चुनें।
              </p>
            )}
            <div className="grid grid-cols-2 gap-2">
              {filtered.map((item) => {
                const isSelected = currentCity.toLowerCase() === item.city.toLowerCase();
                const displayLabel = langCode === 'gu' ? item.labelGu : item.labelHi;
                return (
                  <button
                    key={item.city}
                    type="button"
                    onClick={() => onSelectCity(item.city, item.state)}
                    className={`p-2.5 rounded-xl border text-xs text-left flex items-center justify-between font-bold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#1E4630] text-white border-[#1E4630] shadow-xs'
                        : 'bg-white hover:bg-[#F3F4F6] text-[#374151] border-[#E5E7EB]'
                    }`}
                  >
                    <div>
                      <div className="truncate">{displayLabel}</div>
                      <div className={`text-[10px] font-normal ${isSelected ? 'text-white/80' : 'text-[#6B7280]'}`}>
                        {item.state}
                      </div>
                    </div>
                    {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
