'use client';

import React from 'react';
import { CheckCircle2, Info, Sprout } from 'lucide-react';

interface RecommendationSectionProps {
  navsariMandiName: string;
  navsariNet: number;
  extraVsLocal: number;
  t: {
    ourRecommendation: string;
    navsariMandi: string;
    estimatedNetLabel: string;
    moreThanLocal: (amount: number) => string;
    recommendationReason: string;
    disclaimer: string;
  };
}

export const RecommendationSection: React.FC<RecommendationSectionProps> = ({
  navsariMandiName,
  navsariNet,
  extraVsLocal,
  t,
}) => {
  return (
    <>
      <div className="bg-[#FAF9F5] rounded-2xl border border-[#E5E7EB] p-4 shadow-2xs mb-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-left">
          {/* Left: Trophy & Market Name */}
          <div className="flex items-center gap-3">
            <span className="text-2xl">🏆</span>
            <div>
              <div className="text-[10px] font-bold text-[#15803D] uppercase tracking-wider">
                {t.ourRecommendation}
              </div>
              <h4 className="text-base sm:text-lg font-black text-[#1F2923]">
                {navsariMandiName || t.navsariMandi}
              </h4>
            </div>
          </div>

          {/* Middle: Net Earnings & Extra Profit Badge */}
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <div className="text-[10px] text-[#6B7280] font-medium">
                {t.estimatedNetLabel}
              </div>
              <div className="text-xl sm:text-2xl font-black text-[#15803D]">
                ₹{navsariNet.toLocaleString('en-IN')}
              </div>
            </div>

            <div className="px-3 py-1.5 rounded-lg bg-[#EBF3ED] text-[#15803D] font-bold text-xs">
              {t.moreThanLocal(extraVsLocal)}
            </div>
          </div>

          {/* Right: Recommendation Reason with Checkmark */}
          <div className="flex items-center gap-2 text-xs text-[#374151] font-medium max-w-sm">
            <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
            <span>{t.recommendationReason}</span>
          </div>
        </div>
      </div>

      {/* Bottom Disclaimer & Leaf Mark */}
      <div className="flex items-center justify-between text-[11px] text-[#6B7280] font-medium px-1">
        <div className="flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-[#9CA3AF]" />
          <span>{t.disclaimer}</span>
        </div>
        <div className="flex items-center text-[#2D6A4F] opacity-75">
          <Sprout className="w-4 h-4" />
        </div>
      </div>
    </>
  );
};
