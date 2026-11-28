'use client';

import React from 'react';
import { Scale } from 'lucide-react';

interface MarketComparisonGridProps {
  localOffer: number;
  localNet: number;
  suratPrice: number;
  suratTransport: number;
  suratOther: number;
  suratNet: number;
  navsariPrice: number;
  navsariTransport: number;
  navsariOther: number;
  navsariNet: number;
  t: {
    comparisonHeading: string;
    comparisonSub: string;
    localTrader: string;
    suratMandi: string;
    navsariMandi: string;
    pricePerQtl: string;
    transportCost: string;
    otherCosts: string;
    netEarnings: string;
    recommended: string;
  };
}

export const MarketComparisonGrid: React.FC<MarketComparisonGridProps> = ({
  localOffer,
  localNet,
  suratPrice,
  suratTransport,
  suratOther,
  suratNet,
  navsariPrice,
  navsariTransport,
  navsariOther,
  navsariNet,
  t,
}) => {
  return (
    <div className="mb-5">
      {/* Section Header with Balance Scale */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
        <div className="flex items-center gap-2">
          <Scale className="w-5 h-5 text-[#1E4630]" />
          <h3 className="text-base sm:text-lg font-extrabold text-[#1F2923]">
            {t.comparisonHeading}
          </h3>
        </div>
        <span className="text-xs text-[#6B7280] font-medium">
          {t.comparisonSub}
        </span>
      </div>

      {/* 3 Columns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch text-left">
        {/* CARD 1: LOCAL TRADER */}
        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-4 flex flex-col justify-between shadow-2xs">
          <div>
            <div className="flex items-center gap-2.5 mb-3.5">
              <span className="text-lg">🏪</span>
              <h4 className="text-sm sm:text-base font-extrabold text-[#1F2923]">
                {t.localTrader}
              </h4>
            </div>

            <div className="space-y-2 text-xs sm:text-sm mb-4">
              <div className="flex items-center justify-between text-[#4B5563]">
                <span>{t.pricePerQtl}</span>
                <span className="font-extrabold text-[#1F2923]">₹{localOffer.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex items-center justify-between text-[#4B5563]">
                <span>{t.transportCost}</span>
                <span className="font-semibold text-[#1F2923]">₹200</span>
              </div>
              <div className="flex items-center justify-between text-[#4B5563]">
                <span>{t.otherCosts}</span>
                <span className="font-semibold text-[#1F2923]">₹100</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-[#E5E7EB] flex items-center justify-between">
            <span className="text-xs sm:text-sm font-extrabold text-[#1F2923]">{t.netEarnings}</span>
            <span className="text-base sm:text-lg font-black text-[#1F2923]">₹{localNet.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* CARD 2: SURAT APMC MANDI */}
        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-4 flex flex-col justify-between shadow-2xs">
          <div>
            <div className="flex items-center gap-2.5 mb-3.5">
              <span className="text-lg">🏛️</span>
              <h4 className="text-sm sm:text-base font-extrabold text-[#1F2923]">
                {t.suratMandi}
              </h4>
            </div>

            <div className="space-y-2 text-xs sm:text-sm mb-4">
              <div className="flex items-center justify-between text-[#4B5563]">
                <span>{t.pricePerQtl}</span>
                <span className="font-extrabold text-[#1F2923]">₹{suratPrice.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex items-center justify-between text-[#4B5563]">
                <span>{t.transportCost}</span>
                <span className="font-semibold text-[#1F2923]">₹{suratTransport}</span>
              </div>
              <div className="flex items-center justify-between text-[#4B5563]">
                <span>{t.otherCosts}</span>
                <span className="font-semibold text-[#1F2923]">₹{suratOther}</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-[#E5E7EB] flex items-center justify-between">
            <span className="text-xs sm:text-sm font-extrabold text-[#1F2923]">{t.netEarnings}</span>
            <span className="text-base sm:text-lg font-black text-[#1F2923]">₹{suratNet.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* CARD 3: NAVSARI APMC MANDI (RECOMMENDED) */}
        <div className="bg-[#F0FDF4] rounded-2xl border-2 border-[#16A34A] p-4 flex flex-col justify-between shadow-xs relative">
          <div className="absolute -top-3 right-4 bg-[#16A34A] text-white text-[11px] font-extrabold px-3 py-0.5 rounded-full shadow-2xs flex items-center gap-1">
            <span>{t.recommended}</span>
          </div>

          <div>
            <div className="flex items-center gap-2.5 mb-3.5">
              <span className="text-lg">🏛️</span>
              <h4 className="text-sm sm:text-base font-extrabold text-[#1F2923]">
                {t.navsariMandi}
              </h4>
            </div>

            <div className="space-y-2 text-xs sm:text-sm mb-4">
              <div className="flex items-center justify-between text-[#4B5563]">
                <span>{t.pricePerQtl}</span>
                <span className="font-extrabold text-[#1F2923]">₹{navsariPrice.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex items-center justify-between text-[#4B5563]">
                <span>{t.transportCost}</span>
                <span className="font-semibold text-[#1F2923]">₹{navsariTransport}</span>
              </div>
              <div className="flex items-center justify-between text-[#4B5563]">
                <span>{t.otherCosts}</span>
                <span className="font-semibold text-[#1F2923]">₹{navsariOther}</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-[#BBF7D0] flex items-center justify-between">
            <span className="text-xs sm:text-sm font-extrabold text-[#15803D]">{t.netEarnings}</span>
            <span className="text-base sm:text-lg font-black text-[#15803D]">₹{navsariNet.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
