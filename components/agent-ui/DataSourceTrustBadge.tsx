'use client';

import React, { useState } from 'react';
import { DataSourceInfo } from '@/lib/math-engine';
import { ShieldCheck, Info } from 'lucide-react';

interface DataSourceTrustBadgeProps {
  dataSource?: DataSourceInfo;
  lang?: 'gu' | 'hi' | 'en';
}

export const DataSourceTrustBadge: React.FC<DataSourceTrustBadgeProps> = ({
  dataSource,
  lang = 'hi',
}) => {
  const [showDetails, setShowDetails] = useState(false);

  // Fallback if not populated
  const defaultInfo: DataSourceInfo = {
    sourceName:
      lang === 'gu'
        ? 'એગમાર્કનેટ સરકારી મોડેલ ભાવ'
        : lang === 'en'
        ? 'Agmarknet APMC Modal Benchmark (Govt. of India)'
        : 'एगमार्कनेट एपीएमसी मॉडल बेंचमार्क (भारत सरकार)',
    sourceType: 'AGMARKNET_HISTORICAL_BENCHMARK',
    isLiveFeed: false,
    statusLabel: 'BENCHMARK MODEL (NOT LIVE)',
    statusLabelHi: 'मॉडल बेंचमार्क (लाइव टिकर नहीं)',
    statusLabelGu: 'મોડેલ બેંચમાર્ક (લાઇવ નથી)',
    referenceDate: 'Nov 2026 Mandi Model',
    notes:
      'Modeled on official APMC modal rates, handling cess schedules, and transport quotes for South Gujarat.',
  };

  const info = dataSource || defaultInfo;

  const labelText =
    lang === 'gu'
      ? info.statusLabelGu || info.statusLabel
      : lang === 'en'
      ? info.statusLabel
      : info.statusLabelHi || info.statusLabel;

  return (
    <div className="mt-2.5 pt-2.5 border-t border-white/10">
      <div className="flex items-center justify-between gap-1 text-[11px]">
        {/* Badge Pill */}
        <div className="inline-flex items-center gap-1.5 text-slate-300 bg-[#08120d] hover:bg-[#0c1a13] rounded-lg px-2.5 py-1 border border-emerald-500/30 transition-colors">
          <ShieldCheck className="w-3.5 h-3.5 text-lime-400 shrink-0" />
          <span className="font-bold text-slate-200 truncate max-w-[200px] md:max-w-[260px]">
            {info.sourceName}
          </span>
          <span className="text-[10px] text-lime-400 font-black bg-lime-400/10 px-1.5 py-0.2 rounded border border-lime-400/30">
            {labelText}
          </span>
        </div>

        {/* Audit Disclosure Toggle */}
        <button
          type="button"
          onClick={() => setShowDetails(!showDetails)}
          className="text-slate-400 hover:text-white inline-flex items-center gap-1 text-[11px] font-bold transition-colors"
          title="Data provenance & audit info"
        >
          <Info className="w-3.5 h-3.5 text-slate-400" />
          <span>{lang === 'gu' ? 'વિગતો' : lang === 'en' ? 'Audit' : 'विवरण'}</span>
        </button>
      </div>

      {/* Expandable Transparency Card */}
      {showDetails && (
        <div className="mt-2 p-3 bg-[#08120d] border border-emerald-500/30 rounded-xl text-xs text-slate-300 space-y-1.5 animate-fade-up">
          <div className="flex items-center justify-between font-bold text-white">
            <span>
              {lang === 'gu'
                ? 'ડેટા સ્ત્રોત અને સત્યતા જાહેરાત:'
                : lang === 'en'
                ? 'Data Provenance & Audit Disclosure:'
                : 'डेटा स्रोत एवं पारदर्शिता विवरण:'}
            </span>
            <span className="text-[10px] text-lime-400 font-mono">{info.referenceDate}</span>
          </div>
          <p className="text-[11px] leading-relaxed text-slate-300">
            {info.notes ||
              'This calculation uses calibrated historical benchmark prices and physical logistics rates. It is strictly never misrepresented as a real-time live trading ticker.'}
          </p>
          <div className="text-[10px] text-lime-300 font-bold pt-0.5">
            {lang === 'gu'
              ? '✓ ગણિત 100% ચોક્કસ કોડ દ્વારા થાય છે, AI અનુમાન દ્વારા નહીં.'
              : lang === 'en'
              ? '✓ Financial math is 100% deterministic software code, not LLM estimation.'
              : '✓ वित्तीय गणना 100% सटीक सॉफ़્ટवेयर कोड द्वारा होती है, AI अनुमान द्वारा नहीं।'}
          </div>
        </div>
      )}
    </div>
  );
};
