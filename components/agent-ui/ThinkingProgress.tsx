'use client';

import React from 'react';
import { Cpu, Scale, Truck, Sparkles } from 'lucide-react';

interface ThinkingProgressProps {
  activeLanguage?: 'gu' | 'hi' | 'en';
}

export const ThinkingProgress: React.FC<ThinkingProgressProps> = ({
  activeLanguage = 'hi',
}) => {
  const steps = [
    {
      icon: Cpu,
      labelGu: 'એગમાર્કનેટ અને સ્થાનિક મંડી ભાવ સરખામણી...',
      labelHi: 'AGMARKNET व स्थानीय मंडी भाव मिलान...',
      labelEn: 'Matching Agmarknet APMC benchmark prices...',
    },
    {
      icon: Truck,
      labelGu: 'વાહન ભાડું, હમાલી અને મંડી સેસની વાસ્તવિક ગણતરી...',
      labelHi: 'गाड़ी भाड़ा, लोडिंग व मंडी सेस की वास्तविक गणना...',
      labelEn: 'Calculating freight, hamali, and APMC cess...',
    },
    {
      icon: Scale,
      labelGu: 'રોકડ ચૂકવણી સમય-મર્યાદા (Cash Deadline) ની ચકાસણી...',
      labelHi: 'नकद भुगतान समय-सीमा (Cash Deadline) का सत्यापन...',
      labelEn: 'Validating farmer cash deadline constraints...',
    },
  ];

  return (
    <div className="w-full max-w-md mx-auto my-8 p-6 bg-white border border-emerald-900/10 rounded-3xl shadow-lg shadow-emerald-700/5 text-center animate-fade-up">
      <div className="w-14 h-14 bg-gradient-to-tr from-emerald-600 to-teal-400 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md shadow-emerald-600/20 ring-4 ring-emerald-500/10 animate-bounce">
        <Sparkles className="w-7 h-7 text-white" />
      </div>

      <h3 className="font-black text-slate-900 text-base md:text-lg mb-1">
        {activeLanguage === 'gu'
          ? 'ગણતરી ચાલુ છે...'
          : activeLanguage === 'en'
          ? 'Solving Optimal Selling Decision...'
          : 'हिसाब लगाया जा रहा है...'}
      </h3>
      <p className="text-xs text-slate-500 mb-5">
        {activeLanguage === 'gu'
          ? 'ગણિતીય એન્જિન (Deterministic Math) દ્વારા ચોખ્ખા નફાની ગણતરી'
          : activeLanguage === 'en'
          ? 'Deterministic math engine computing net realization without hallucinations'
          : 'गणितीय सूत्र (Deterministic Math Engine) से शुद्ध मुनाफे की जांच जारी है'}
      </p>

      <div className="space-y-2.5 text-left">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          const label =
            activeLanguage === 'gu' ? s.labelGu : activeLanguage === 'en' ? s.labelEn : s.labelHi;

          return (
            <div
              key={idx}
              className="flex items-center gap-3 text-xs text-slate-700 bg-slate-50/80 p-3 rounded-2xl border border-slate-100"
            >
              <div className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-emerald-600" />
              </div>
              <span className="flex-1 font-medium">{label}</span>
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            </div>
          );
        })}
      </div>
    </div>
  );
};
