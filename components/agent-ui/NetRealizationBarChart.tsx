'use client';

import React from 'react';
import { ChannelResult } from '@/lib/math-engine';
import { BarChart3, TrendingUp, Award, AlertCircle } from 'lucide-react';

interface NetRealizationBarChartProps {
  channels: ChannelResult[];
  activeLanguage?: 'gu' | 'hi' | 'en';
}

export const NetRealizationBarChart: React.FC<NetRealizationBarChartProps> = ({
  channels,
  activeLanguage = 'hi',
}) => {
  if (!channels || channels.length === 0) return null;

  // Find max realization for proportional width scaling
  const maxNet = Math.max(...channels.map((c) => Math.max(c.netRealization, 1)));

  return (
    <div className="w-full max-w-xl mx-auto my-5 bg-white border border-[#D9D5C5] rounded-3xl p-5 shadow-sm text-left animate-fade-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 border-b border-[#F1EFE5] pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#FAF9F4] border border-[#D9D5C5] text-[#145A3A] flex items-center justify-center">
            <BarChart3 className="w-4 h-4 text-[#299B62]" />
          </div>
          <div>
            <h3 className="font-bold text-[#172338] text-sm md:text-base leading-tight">
              {activeLanguage === 'gu'
                ? 'ચોખ્ખો નફો સરખામણી ચાર્ટ (Net Realization Chart)'
                : activeLanguage === 'en'
                ? 'Net Realization Comparison'
                : 'शुद्ध कमाई तुलना चार्ट (Net Realization Chart)'}
            </h3>
            <p className="text-[11px] text-slate-500 font-medium">
              {activeLanguage === 'gu'
                ? 'બધા ખર્ચા બાદ કર્યા પછી વાસ્તવિક હાથમાં મળતી રકમ'
                : activeLanguage === 'en'
                ? 'Actual in-pocket cash after deducting transport, handling, and cess'
                : 'सारे खर्चे काटने के बाद वास्तविक शुद्ध हाथ में आने वाली रकम'}
            </p>
          </div>
        </div>
      </div>

      {/* Horizontal Bar Items */}
      <div className="space-y-3.5">
        {channels.map((ch) => {
          const isRecommended = ch.status === 'RECOMMENDED';
          const isBaseline = ch.status === 'FEASIBLE_BASELINE';
          const isLoss = ch.status === 'REJECTED_FINANCIAL_LOSS' || ch.varianceVsBaseline < 0;
          const isDeadlineRejected = ch.status === 'REJECTED_DEADLINE';

          const title =
            activeLanguage === 'gu'
              ? ch.channelNameGu || ch.channelNameHi
              : activeLanguage === 'en'
              ? ch.channelName
              : ch.channelNameHi;

          const widthPercent = Math.max(12, Math.min(100, Math.round((ch.netRealization / maxNet) * 100)));

          return (
            <div key={ch.channelId} className="group">
              {/* Top row: Label & Amount */}
              <div className="flex items-baseline justify-between text-xs mb-1">
                <div className="flex items-center gap-1.5 truncate max-w-[70%]">
                  {isRecommended && (
                    <Award className="w-3.5 h-3.5 text-[#299B62] shrink-0" />
                  )}
                  {isDeadlineRejected && (
                    <AlertCircle className="w-3.5 h-3.5 text-[#D9534F] shrink-0" />
                  )}
                  <span
                    className={`font-bold truncate ${
                      isRecommended
                        ? 'text-[#145A3A]'
                        : isDeadlineRejected
                        ? 'text-slate-400 line-through'
                        : 'text-slate-700'
                    }`}
                  >
                    {title}
                  </span>
                  {isRecommended && (
                    <span className="hidden sm:inline-block bg-[#145A3A] text-white text-[9px] font-black px-1.5 py-0.2 rounded-full uppercase">
                      {activeLanguage === 'gu' ? 'શ્રેષ્ઠ' : activeLanguage === 'en' ? 'Best' : 'सर्वश्रेष्ठ'}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`font-black text-sm ${
                      isRecommended
                        ? 'text-[#145A3A]'
                        : isDeadlineRejected
                        ? 'text-slate-400 line-through'
                        : 'text-[#172338]'
                    }`}
                  >
                    ₹{ch.netRealization.toLocaleString('en-IN')}
                  </span>
                  <span
                    className={`text-[11px] font-bold ${
                      ch.varianceVsBaseline > 0
                        ? 'text-[#299B62]'
                        : ch.varianceVsBaseline < 0
                        ? 'text-[#D9534F]'
                        : 'text-slate-400'
                    }`}
                  >
                    {ch.varianceVsBaseline > 0
                      ? `(+₹${ch.varianceVsBaseline.toLocaleString('en-IN')})`
                      : ch.varianceVsBaseline < 0
                      ? `(-₹${Math.abs(ch.varianceVsBaseline).toLocaleString('en-IN')})`
                      : '(₹0)'}
                  </span>
                </div>
              </div>

              {/* Horizontal Bar Graphic */}
              <div className="w-full bg-[#F1EFE5] rounded-full h-3 overflow-hidden p-0.5">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    isRecommended
                      ? 'bg-gradient-to-r from-[#145A3A] to-[#299B62]'
                      : isBaseline
                      ? 'bg-[#172338]'
                      : isDeadlineRejected
                      ? 'bg-[#E2DFD2]'
                      : isLoss
                      ? 'bg-[#D9534F]'
                      : 'bg-[#299B62]/70'
                  }`}
                  style={{ width: `${widthPercent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
