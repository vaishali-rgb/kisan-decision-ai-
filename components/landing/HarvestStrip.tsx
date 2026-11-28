'use client';

import React from 'react';
import { Scale, MapPin } from 'lucide-react';

interface HarvestStripProps {
  cropDisplayName: string;
  quantityQuintals: number;
  cropImage?: string;
  district: string;
  harvestLabel: string;
  quintalsSuffix: string;
  onChangeLocation?: () => void;
}

export const HarvestStrip: React.FC<HarvestStripProps> = ({
  cropDisplayName,
  quantityQuintals,
  cropImage,
  district,
  harvestLabel,
  quintalsSuffix,
  onChangeLocation,
}) => {
  return (
    <div className="w-full max-w-xl sm:max-w-2xl mx-auto bg-[#F0F6F1]/90 backdrop-blur-xs border border-[#DFECE0] rounded-2xl px-4 py-2 sm:py-2.5 mb-2.5 flex items-center justify-between text-xs sm:text-sm text-[#1F2923] shadow-2xs">
      {/* Left: Crop Image + Name */}
      <div className="flex items-center gap-2.5">
        <div className="w-12 h-8 sm:w-14 sm:h-9 rounded-lg overflow-hidden shrink-0 border border-[#DFECE0] bg-white">
          <img
            src={cropImage || '/crop-okra.jpg'}
            alt={`${cropDisplayName} harvest`}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="text-left font-bold text-xs sm:text-sm">
          <span className="text-[#555555] font-medium">{harvestLabel}</span>{' '}
          <span className="text-[#1E4630] font-extrabold">{cropDisplayName}</span>
        </div>
      </div>

      {/* Divider */}
      <div className="h-4 w-px bg-[#C9DEC9]" />

      {/* Quantity */}
      <div className="flex items-center gap-1.5 font-bold">
        <Scale className="w-4 h-4 text-[#2D6A4F]" />
        <span>
          {quantityQuintals || 6} {quintalsSuffix}
        </span>
      </div>

      {/* Divider */}
      <div className="h-4 w-px bg-[#C9DEC9]" />

      {/* Location */}
      <button
        type="button"
        onClick={onChangeLocation}
        className="flex items-center gap-1 font-bold text-[#1F2923] hover:text-[#2D6A4F] cursor-pointer"
      >
        <MapPin className="w-3.5 h-3.5 text-[#2D6A4F]" />
        <span>{district || 'Navsari'}</span>
      </button>
    </div>
  );
};
