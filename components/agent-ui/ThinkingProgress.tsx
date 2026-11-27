'use client';

import React from 'react';
import { Cpu, Scale, Truck, Check } from 'lucide-react';

export const ThinkingProgress: React.FC = () => {
  const steps = [
    { icon: Cpu, label: 'AGMARKNET व स्थानीय मंडी भाव मिलान...' },
    { icon: Truck, label: 'गाड़ी भाड़ा, लोडिंग व मंडी सेस की वास्तविक गणना...' },
    { icon: Scale, label: 'नकद भुगतान समय-सीमा (Cash Deadline) का सत्यापन...' },
  ];

  return (
    <div className="w-full max-w-md mx-auto my-8 p-6 bg-white border border-slate-200 rounded-2xl shadow-sm text-center animate-fade-up">
      <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-4 animate-spin">
        <Cpu className="w-6 h-6" />
      </div>

      <h3 className="font-bold text-slate-900 text-base mb-1">
        हिसाब लगाया जा रहा है...
      </h3>
      <p className="text-xs text-slate-500 mb-5">
        गणितीय सूत्र (Deterministic Math Engine) से शुद्ध मुनाफे की जांच जारी है
      </p>

      <div className="space-y-3 text-left">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div key={idx} className="flex items-center gap-3 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <Icon className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="flex-1">{s.label}</span>
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            </div>
          );
        })}
      </div>
    </div>
  );
};
