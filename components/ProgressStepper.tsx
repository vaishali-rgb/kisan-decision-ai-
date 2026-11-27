'use client';

import React from 'react';
import { Mic, CheckCircle2, TrendingUp, Award } from 'lucide-react';

export type StepId = 'voice_input' | 'confirm_details' | 'compare_markets' | 'recommendation';

interface ProgressStepperProps {
  currentStep: StepId;
  activeLanguage?: 'gu' | 'hi' | 'en';
}

export const ProgressStepper: React.FC<ProgressStepperProps> = ({
  currentStep,
  activeLanguage = 'hi',
}) => {
  const steps: { id: StepId; number: number; label: { gu: string; hi: string; en: string }; icon: React.ComponentType<any> }[] = [
    {
      id: 'voice_input',
      number: 1,
      label: {
        gu: 'અવાજ ઇનપુટ',
        hi: 'आवाज़ इनपुट',
        en: 'Voice Input',
      },
      icon: Mic,
    },
    {
      id: 'confirm_details',
      number: 2,
      label: {
        gu: 'વિગતો ચકાસો',
        hi: 'विवरण पुष्टि',
        en: 'Confirm Details',
      },
      icon: CheckCircle2,
    },
    {
      id: 'compare_markets',
      number: 3,
      label: {
        gu: 'બજાર સરખામણી',
        hi: 'मंडी तुलना',
        en: 'Compare Markets',
      },
      icon: TrendingUp,
    },
    {
      id: 'recommendation',
      number: 4,
      label: {
        gu: 'શ્રેષ્ઠ ભલામણ',
        hi: 'सर्वश्रेष्ठ सलाह',
        en: 'Recommendation',
      },
      icon: Award,
    },
  ];

  const getStepStatus = (stepId: StepId) => {
    const stepOrder: StepId[] = ['voice_input', 'confirm_details', 'compare_markets', 'recommendation'];
    const currentIndex = stepOrder.indexOf(currentStep);
    const stepIndex = stepOrder.indexOf(stepId);

    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'current';
    return 'upcoming';
  };

  return (
    <div className="w-full max-w-xl mx-auto mb-6 px-2">
      <div className="flex items-center justify-between relative">
        {/* Background Connecting Line */}
        <div className="absolute top-4 left-6 right-6 h-0.5 bg-[#E2DFD2] -z-0" />

        {steps.map((st) => {
          const status = getStepStatus(st.id);
          const Icon = st.icon;
          const label = st.label[activeLanguage];

          return (
            <div key={st.id} className="flex flex-col items-center relative z-10">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 shadow-sm ${
                  status === 'completed'
                    ? 'bg-[#145A3A] text-white'
                    : status === 'current'
                    ? 'bg-[#299B62] text-white ring-4 ring-[#299B62]/20 scale-105'
                    : 'bg-[#FAF9F4] text-slate-400 border border-[#D9D5C5]'
                }`}
              >
                {status === 'completed' ? (
                  <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
                ) : (
                  <span>{st.number}</span>
                )}
              </div>

              <span
                className={`text-[10px] sm:text-[11px] font-bold mt-1.5 transition-colors text-center max-w-[70px] sm:max-w-none leading-tight ${
                  status === 'current'
                    ? 'text-[#145A3A] font-black'
                    : status === 'completed'
                    ? 'text-slate-700 font-semibold'
                    : 'text-slate-400'
                }`}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
