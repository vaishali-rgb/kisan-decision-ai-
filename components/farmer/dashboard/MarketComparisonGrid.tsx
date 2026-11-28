'use client';

import React from 'react';
import { Scale } from 'lucide-react';

interface MarketComparisonGridProps {
  localOffer: number;
  localNet: number;
  mandi1Name?: string;
  suratPrice: number;
  suratTransport: number;
  suratOther: number;
  suratNet: number;
  mandi2Name?: string;
  navsariPrice: number;
  navsariTransport: number;
  navsariOther: number;
  navsariNet: number;
  t: {
    comparisonHeading: string;
    comparisonSub: string;
    localTrader: string;
    suratMandi?: string;
    navsariMandi?: string;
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
  mandi1Name,
  suratPrice,
  suratTransport,
  suratOther,
  suratNet,
  mandi2Name,
  navsariPrice,
  navsariTransport,
  navsariOther,
  navsariNet,
  t,
}) => {
  const bestNet = Math.max(localNet, suratNet, navsariNet);
  const isCard1Recommended = localNet === bestNet;
  const isCard2Recommended = !isCard1Recommended && suratNet === bestNet;
  const isCard3Recommended = !isCard1Recommended && !isCard2Recommended;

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
        <div
          className={`rounded-2xl p-4 flex flex-col justify-between shadow-2xs relative ${
            isCard1Recommended
              ? 'bg-[#F0FDF4] border-2 border-[#16A34A]'
              : 'bg-white border border-[#E5E7EB]'
          }`}
        >
          {isCard1Recommended && (
            <div className="absolute -top-3 right-4 bg-[#16A34A] text-white text-[11px] font-extrabold px-3 py-0.5 rounded-full shadow-2xs flex items-center gap-1">
              <span>{t.recommended}</span>
            </div>
          )}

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
                <span className="font-semibold text-[#1F2923]">₹0</span>
              </div>
              <div className="flex items-center justify-between text-[#4B5563]">
                <span>{t.otherCosts}</span>
                <span className="font-semibold text-[#1F2923]">₹0</span>
              </div>
            </div>
          </div>

          <div className={`pt-3 border-t flex items-center justify-between ${
            isCard1Recommended ? 'border-[#BBF7D0]' : 'border-[#E5E7EB]'
          }`}>
            <span className={`text-xs sm:text-sm font-extrabold ${isCard1Recommended ? 'text-[#15803D]' : 'text-[#1F2923]'}`}>
              {t.netEarnings}
            </span>
            <span className={`text-base sm:text-lg font-black ${isCard1Recommended ? 'text-[#15803D]' : 'text-[#1F2923]'}`}>
              ₹{localNet.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        {/* CARD 2: FIRST APMC MANDI */}
        <div
          className={`rounded-2xl p-4 flex flex-col justify-between shadow-2xs relative ${
            isCard2Recommended
              ? 'bg-[#F0FDF4] border-2 border-[#16A34A]'
              : 'bg-white border border-[#E5E7EB]'
          }`}
        >
          {isCard2Recommended && (
            <div className="absolute -top-3 right-4 bg-[#16A34A] text-white text-[11px] font-extrabold px-3 py-0.5 rounded-full shadow-2xs flex items-center gap-1">
              <span>{t.recommended}</span>
            </div>
          )}

          <div>
            <div className="flex items-center gap-2.5 mb-3.5">
              <span className="text-lg">🏛️</span>
              <h4 className="text-sm sm:text-base font-extrabold text-[#1F2923] truncate">
                {mandi1Name || t.suratMandi || 'Mandi Option 1'}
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

          <div className={`pt-3 border-t flex items-center justify-between ${
            isCard2Recommended ? 'border-[#BBF7D0]' : 'border-[#E5E7EB]'
          }`}>
            <span className={`text-xs sm:text-sm font-extrabold ${isCard2Recommended ? 'text-[#15803D]' : 'text-[#1F2923]'}`}>
              {t.netEarnings}
            </span>
            <span className={`text-base sm:text-lg font-black ${isCard2Recommended ? 'text-[#15803D]' : 'text-[#1F2923]'}`}>
              ₹{suratNet.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        {/* CARD 3: SECOND APMC MANDI */}
        <div
          className={`rounded-2xl p-4 flex flex-col justify-between shadow-xs relative ${
            isCard3Recommended
              ? 'bg-[#F0FDF4] border-2 border-[#16A34A]'
              : 'bg-white border border-[#E5E7EB]'
          }`}
        >
          {isCard3Recommended && (
            <div className="absolute -top-3 right-4 bg-[#16A34A] text-white text-[11px] font-extrabold px-3 py-0.5 rounded-full shadow-2xs flex items-center gap-1">
              <span>{t.recommended}</span>
            </div>
          )}

          <div>
            <div className="flex items-center gap-2.5 mb-3.5">
              <span className="text-lg">🏛️</span>
              <h4 className="text-sm sm:text-base font-extrabold text-[#1F2923] truncate">
                {mandi2Name || t.navsariMandi || 'Recommended Mandi'}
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

          <div className={`pt-3 border-t flex items-center justify-between ${
            isCard3Recommended ? 'border-[#BBF7D0]' : 'border-[#E5E7EB]'
          }`}>
            <span className={`text-xs sm:text-sm font-extrabold ${isCard3Recommended ? 'text-[#15803D]' : 'text-[#1F2923]'}`}>
              {t.netEarnings}
            </span>
            <span className={`text-base sm:text-lg font-black ${isCard3Recommended ? 'text-[#15803D]' : 'text-[#1F2923]'}`}>
              ₹{navsariNet.toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
