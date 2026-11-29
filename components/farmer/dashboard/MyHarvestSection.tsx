'use client';

import React from 'react';
import { Sprout, Package, Calendar, MapPin, Edit3 } from 'lucide-react';

interface MyHarvestSectionProps {
  cropName: string;
  quantity: number;
  cropImage?: string;
  onEditHarvest: () => void;
  locationCity?: string;
  locationState?: string;
  onChangeLocation?: () => void;
  t: {
    myHarvest: string;
    quantity: string;
    harvestDate: string;
    location: string;
    editDetails: string;
    changeCity?: string;
  };
}

export const MyHarvestSection: React.FC<MyHarvestSectionProps> = ({
  cropName,
  quantity,
  cropImage,
  onEditHarvest,
  locationCity,
  locationState,
  onChangeLocation,
  t,
}) => {
  const currentDateFormatted = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  return (
    <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-xs p-3.5 sm:p-4 mb-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Left: Crop Image & Info */}
        <div className="flex items-center gap-3.5">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 border border-[#E5E7EB] bg-[#F9FAFB] shadow-2xs">
            <img
              src={cropImage || '/crop-okra.jpg'}
              alt={`${cropName} harvest`}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/crop-okra.jpg';
              }}
            />
          </div>

          <div className="text-left">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#2D6A4F] mb-0.5">
              <Sprout className="w-3.5 h-3.5 text-[#2D6A4F]" />
              <span>{t.myHarvest}</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-[#1F2923] leading-tight mb-1.5">
              {cropName}
            </h2>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#4B5563]">
              <div className="flex items-center gap-1.5 font-medium">
                <Package className="w-3.5 h-3.5 text-[#6B7280]" />
                <span>
                  <span className="text-[#6B7280]">{t.quantity}</span>{' '}
                  <strong className="text-[#1F2923]">{quantity} Quintals</strong>
                </span>
              </div>

              <div className="flex items-center gap-1.5 font-medium">
                <Calendar className="w-3.5 h-3.5 text-[#6B7280]" />
                <span>
                  <span className="text-[#6B7280]">{t.harvestDate}</span>{' '}
                  <strong className="text-[#1F2923]">{currentDateFormatted}</strong>
                </span>
              </div>

              <div className="flex items-center gap-1.5 font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#2D6A4F]" />
                <span>
                  <span className="text-[#6B7280]">{t.location}</span>{' '}
                  <strong className="text-[#1F2923]">{locationCity || 'Navsari'}, {locationState || 'Gujarat'}</strong>
                </span>
                {onChangeLocation && (
                  <button
                    type="button"
                    onClick={onChangeLocation}
                    className="ml-1 px-1.5 py-0.5 rounded text-[11px] font-bold text-[#2D6A4F] bg-[#E8F3EB] hover:bg-[#D5E7DA] cursor-pointer inline-flex items-center gap-1"
                    aria-label="Change City Location"
                  >
                    <span>{t.changeCity || 'शहर बदलें'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Edit Details Button */}
        <div className="self-end sm:self-center shrink-0">
          <button
            type="button"
            onClick={onEditHarvest}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#2D6A4F] text-[#2D6A4F] hover:bg-[#F0FDF4] text-xs sm:text-sm font-bold transition-colors cursor-pointer bg-white"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>{t.editDetails}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
