'use client';

import React, { useEffect, useState } from 'react';
import { CloudSun, CloudRain, Sun, ShieldCheck, AlertTriangle, Droplets, Thermometer, Info } from 'lucide-react';
import { WeatherAdvisoryData } from '@/app/api/weather/route';

interface WeatherAdvisoryCardProps {
  district?: string;
  cropName?: string;
  activeLanguage?: 'gu' | 'hi' | 'en';
}

export const WeatherAdvisoryCard: React.FC<WeatherAdvisoryCardProps> = ({
  district = 'Navsari',
  cropName = 'Okra',
  activeLanguage = 'hi',
}) => {
  const [weather, setWeather] = useState<WeatherAdvisoryData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;
    async function fetchWeather() {
      try {
        setLoading(true);
        const res = await fetch(`/api/weather?district=${encodeURIComponent(district)}&crop=${encodeURIComponent(cropName)}`);
        if (res.ok) {
          const data: WeatherAdvisoryData = await res.json();
          if (isMounted) {
            setWeather(data);
          }
        }
      } catch (err) {
        console.error('Failed to load weather advisory:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    fetchWeather();
    return () => {
      isMounted = false;
    };
  }, [district, cropName]);

  if (loading) {
    return (
      <div className="w-full bg-[#FAF9F4] rounded-2xl border border-[#D9D5C5] p-4 animate-pulse flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#E2DFD2]"></div>
          <div className="space-y-1.5">
            <div className="w-32 h-3.5 bg-[#E2DFD2] rounded"></div>
            <div className="w-48 h-2.5 bg-[#E2DFD2] rounded"></div>
          </div>
        </div>
        <div className="w-24 h-6 bg-[#E2DFD2] rounded-full"></div>
      </div>
    );
  }

  if (!weather) return null;

  const isLowRisk = weather.spoilageRisk === 'LOW';
  const isMedRisk = weather.spoilageRisk === 'MEDIUM';

  const riskBadgeClasses = isLowRisk
    ? 'bg-[#EBF7EE] text-[#145A3A] border-[#299B62]/30'
    : isMedRisk
    ? 'bg-[#FEF7EC] text-[#B45309] border-[#E9A23B]/40'
    : 'bg-[#FAF0EF] text-[#D9534F] border-[#D9534F]/30';

  const riskIcon = isLowRisk ? (
    <ShieldCheck className="w-4 h-4 text-[#299B62] shrink-0" />
  ) : (
    <AlertTriangle className="w-4 h-4 text-[#E9A23B] shrink-0" />
  );

  const WeatherIcon =
    weather.condition === 'Rain' || weather.condition === 'Thunderstorm'
      ? CloudRain
      : weather.condition === 'Partly Cloudy'
      ? CloudSun
      : Sun;

  return (
    <div className="w-full bg-white/95 rounded-2xl border border-[#D9D5C5] p-4 shadow-sm mb-4 transition-all">
      {/* Top Row: Weather Station Info & Spoilage Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-[#F1EFE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#FAF9F4] border border-[#E2DFD2] flex items-center justify-center text-[#145A3A]">
            <WeatherIcon className="w-5 h-5 text-[#299B62]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-black text-[#172338]">
                {activeLanguage === 'gu'
                  ? `${weather.district} મંડી પરિવહન હવામાન`
                  : activeLanguage === 'en'
                  ? `${weather.district} Mandi Transit Weather`
                  : `${weather.district} मंडी मार्ग मौसम परामर्श`}
              </span>
              <span className="text-[10px] bg-[#FAF9F4] text-[#145A3A] font-bold px-1.5 py-0.2 rounded border border-[#D9D5C5]">
                {weather.conditionLabel[activeLanguage]}
              </span>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-slate-600 font-medium mt-0.5">
              <span className="flex items-center gap-1">
                <Thermometer className="w-3 h-3 text-[#145A3A]" />
                <strong className="text-[#172338]">{weather.temperatureC}°C</strong>
              </span>
              <span className="flex items-center gap-1">
                <Droplets className="w-3 h-3 text-[#299B62]" />
                <span>{activeLanguage === 'gu' ? 'ભેજ:' : activeLanguage === 'en' ? 'Humidity:' : 'नमी:'} {weather.humidityPercent}%</span>
              </span>
              <span>
                {activeLanguage === 'gu' ? 'વરસાદ સંભાવના:' : activeLanguage === 'en' ? 'Rain Risk:' : 'बारिश:'}{' '}
                <strong className={weather.rainfallProbability > 40 ? 'text-[#D9534F]' : 'text-[#145A3A]'}>
                  {weather.rainfallProbability}%
                </strong>
              </span>
            </div>
          </div>
        </div>

        {/* Spoilage Risk Badge */}
        <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black border ${riskBadgeClasses} self-start sm:self-center shadow-2xs`}>
          {riskIcon}
          <span>{weather.spoilageRiskLabel[activeLanguage]}</span>
        </div>
      </div>

      {/* Bottom Advice Row */}
      <div className="pt-2.5 flex items-start gap-2">
        <Info className="w-4 h-4 text-[#145A3A] shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="text-xs text-[#172338] font-semibold leading-relaxed">
            {weather.transitImpact[activeLanguage]}
          </p>
          <div className="flex items-center justify-between text-[10px] text-slate-500 font-medium mt-1.5">
            <span>
              {activeLanguage === 'gu'
                ? 'સ્રોત: ભારત સરકાર data.gov.in / IMD ગ્રીડ મોડેલ'
                : activeLanguage === 'en'
                ? 'Source: Govt of India data.gov.in / IMD Meteorological Grid'
                : 'डेटा स्रोत: भारत सरकार data.gov.in / IMD मौसम ग्रिड'}
            </span>
            <span>{weather.updatedAt}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
