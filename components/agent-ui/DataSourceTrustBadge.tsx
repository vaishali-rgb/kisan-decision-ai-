'use client';

import React, { useState } from 'react';
import { DataSourceInfo } from '@/lib/math-engine';
import { ShieldCheck, Info } from 'lucide-react';

interface DataSourceTrustBadgeProps {
  dataSource?: DataSourceInfo;
  lang?: 'gu' | 'hi' | 'en';
  activeLanguage?: 'gu' | 'hi' | 'en';
}

export const DataSourceTrustBadge: React.FC<DataSourceTrustBadgeProps> = ({
  dataSource,
  lang,
  activeLanguage = 'hi',
}) => {
  const [showDetails, setShowDetails] = useState(false);
  const effectiveLang = lang || activeLanguage;

  // Fallback if not populated
  const defaultInfo: DataSourceInfo = {
    sourceName:
      effectiveLang === 'gu'
        ? 'એગમાર્કનેટ સરકારી મોડેલ ભાવ'
        : effectiveLang === 'en'
        ? 'Agmarknet APMC Modal Benchmark (Govt. of India)'
        : 'एगमार्कनेट एपीएमसी मॉडल बेंचमार्क (भारत सरकार)',
    sourceType: 'AGMARKNET_HISTORICAL_BENCHMARK',
    isLiveFeed: false,
    statusLabel: 'BENCHMARK MODEL (NOT LIVE)',
    statusLabelHi: 'मॉडल बेंचमार्क (लाइव नहीं)',
    statusLabelGu: 'મોડેલ બેંચમાર્ક (લાઇવ નથી)',
    referenceDate: 'Nov 2026 Mandi Model',
    notes:
      'Modeled on official APMC modal rates, handling cess schedules, and transport quotes for South Gujarat.',
  };

  const info = dataSource || defaultInfo;

  const labelText =
    effectiveLang === 'gu'
      ? info.statusLabelGu || info.statusLabel
      : effectiveLang === 'en'
      ? info.statusLabel
      : info.statusLabelHi || info.statusLabel;

  return (
    <div className="mt-2.5 pt-2.5 border-t border-[#F1EFE5]">
      <div className="flex items-center justify-between gap-1 text-[11px]">
        {/* Badge Pill */}
        <div className="inline-flex items-center gap-1.5 text-slate-700 bg-[#FAF9F4] hover:bg-[#F1EFE5] rounded-lg px-2.5 py-1 border border-[#D9D5C5] transition-colors">
          <ShieldCheck className="w-3.5 h-3.5 text-[#145A3A] shrink-0" />
          <span className="font-bold text-[#172338] truncate max-w-[200px] md:max-w-[260px]">
            {info.sourceName}
          </span>
          <span className="text-[10px] text-[#78350F] font-black bg-[#FEF3C7] px-1.5 py-0.2 rounded border border-[#E9A23B]/30">
            {labelText}
          </span>
        </div>

        {/* Audit Disclosure Toggle */}
        <button
          type="button"
          onClick={() => setShowDetails(!showDetails)}
          className="text-slate-500 hover:text-[#172338] inline-flex items-center gap-1 text-[11px] font-bold transition-colors"
          title="Data provenance & audit info"
        >
          <Info className="w-3.5 h-3.5 text-slate-400" />
          <span>{lang === 'gu' ? 'વિગતો' : lang === 'en' ? 'Audit' : 'विवरण'}</span>
        </button>
      </div>

      {/* Expandable Transparency Card */}
      {showDetails && (
        <div className="mt-2 p-3 bg-[#FAF9F4] border border-[#D9D5C5] rounded-xl text-xs text-slate-600 space-y-1.5 animate-fade-up text-left">
          <div className="flex items-center justify-between font-bold text-[#172338]">
            <span>
              {lang === 'gu'
                ? 'ડેટા સ્ત્રોત અને સત્યતા જાહેરાત:'
                : lang === 'en'
                ? 'Data Provenance & Audit Disclosure:'
                : 'डेटा स्रोत एवं पारदर्शिता विवरण:'}
            </span>
            <span className="text-[10px] text-slate-500 font-mono">{info.referenceDate}</span>
          </div>
          <p className="text-[11px] leading-relaxed text-slate-600 font-medium">
            {info.notes ||
              'This calculation uses calibrated historical benchmark prices and physical logistics rates. It is strictly never misrepresented as a real-time live trading ticker.'}
          </p>
          <div className="text-[10px] text-[#145A3A] font-bold pt-0.5">
            {lang === 'gu'
              ? '✓ ગણિત 100% ચોક્કસ કોડ દ્વારા થાય છે, AI અનુમાન દ્વારા નહીં.'
              : lang === 'en'
              ? '✓ Financial math is 100% deterministic software code, not LLM estimation.'
              : '✓ वित्तीय गणना 100% सटीक सॉफ़्टवेयर कोड द्वारा होती है, AI अनुमान द्वारा नहीं।'}
          </div>
        </div>
      )}
    </div>
  );
};
