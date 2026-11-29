'use client';

import React, { useState } from 'react';
import { Sprout, Globe, ChevronDown, Home, BarChart2 } from 'lucide-react';
import { A2UISurfaceState } from '@/lib/agent-state';
import { getLanguageByCode } from '@/lib/languages';
import { VoiceHeroSection } from './VoiceHeroSection';
import { HarvestStrip } from './HarvestStrip';
import { getLandingTranslations } from './landing-translations';
import { getCropImage } from '@/lib/images';

interface KisanDecisionLandingOption1Props {
  surfaceState: A2UISurfaceState;
  onToggleMic: () => void;
  onSelectPrompt: (prompt: string) => void;
  onReplaySpeech: () => void;
  onPauseSpeech: () => void;
  onResumeSpeech: () => void;
  isAudioPaused: boolean;
  onOpenLanguageModal: () => void;
  onNavigateTab: (tab: string) => void;
  activeLanguage: string;
  onChangeLocation?: () => void;
}

export const KisanDecisionLandingOption1: React.FC<KisanDecisionLandingOption1Props> = ({
  surfaceState,
  onToggleMic,
  onSelectPrompt,
  onOpenLanguageModal,
  onNavigateTab,
  activeLanguage,
  onChangeLocation,
}) => {
  const { isListening, farmerState } = surfaceState;
  const [typedQuestion, setTypedQuestion] = useState('');

  const currentLang = getLanguageByCode(activeLanguage);
  const t = getLandingTranslations(activeLanguage, isListening);
  const dir = t.direction || 'ltr';

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedQuestion.trim()) return;
    onSelectPrompt(typedQuestion.trim());
    setTypedQuestion('');
  };

  const cropDisplayName =
    activeLanguage.startsWith('gu')
      ? farmerState?.cropNameGu || 'ભીંડી'
      : activeLanguage.startsWith('en')
      ? farmerState?.cropName || 'Bhindi'
      : farmerState?.cropNameHi || 'भिंडी';

  return (
    <div dir={dir} className="min-h-screen lg:h-screen w-full bg-[#FAF9F5] text-[#1F2923] flex flex-col justify-between font-sans selection:bg-[#E2EFE7] relative overflow-x-hidden overflow-y-auto lg:overflow-hidden select-none">
      {/* Background with Tree on Left and Distant Fields */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-3/5 bg-gradient-to-b from-[#FAF9F5] via-[#F4F7F1]/85 to-transparent" />
        <div
          className="absolute top-12 left-[-6%] sm:left-[-2%] md:left-2 w-[340px] sm:w-[440px] h-[340px] sm:h-[440px] opacity-45 bg-no-repeat bg-left-top bg-contain scale-x-[-1]"
          style={{
            backgroundImage: "url('/landing-tree-bg.jpg')",
            maskImage: 'radial-gradient(circle at 60% 50%, black 50%, rgba(0,0,0,0.5) 75%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(circle at 60% 50%, black 50%, rgba(0,0,0,0.5) 75%, transparent 100%)',
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-44 sm:h-52 bg-gradient-to-t from-[#EBF2E8]/90 via-[#F1F6EE]/45 to-transparent" />

        {/* Decorative corner leaves */}
        <div className="absolute bottom-[-15px] left-[-20px] w-28 sm:w-36 h-28 sm:h-36 opacity-75 pointer-events-none filter blur-[0.6px]">
          <svg viewBox="0 0 120 120" fill="none" className="w-full h-full text-[#40916C]">
            <path d="M10,110 C25,70 50,45 90,30 C65,65 45,90 10,110 Z" fill="currentColor" fillOpacity="0.85" />
            <path d="M25,120 C45,85 75,65 115,55 C85,85 60,105 25,120 Z" fill="#52B788" fillOpacity="0.75" />
            <path d="M0,85 C20,60 40,40 70,25 C50,55 35,75 0,85 Z" fill="#2D6A4F" fillOpacity="0.65" />
          </svg>
        </div>
        <div className="absolute bottom-[-15px] right-[-20px] w-28 sm:w-36 h-28 sm:h-36 opacity-75 pointer-events-none filter blur-[0.6px]">
          <svg viewBox="0 0 120 120" fill="none" className="w-full h-full text-[#40916C]">
            <path d="M110,110 C95,70 70,45 30,30 C55,65 75,90 110,110 Z" fill="currentColor" fillOpacity="0.85" />
            <path d="M95,120 C75,85 45,65 5,55 C35,85 60,105 95,120 Z" fill="#52B788" fillOpacity="0.75" />
            <path d="M120,85 C100,60 80,40 50,25 C70,55 85,75 120,85 Z" fill="#2D6A4F" fillOpacity="0.65" />
          </svg>
        </div>
      </div>

      {/* Header */}
      <header className="w-full max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between shrink-0 z-30">
        <div onClick={() => onNavigateTab('home')} className="flex items-center gap-2.5 cursor-pointer">
          <div className="w-8 h-8 flex items-center justify-center text-[#2D6A4F]">
            <Sprout className="w-6 h-6 text-[#2D6A4F] stroke-[2.2]" />
          </div>
          <span className="font-extrabold text-base sm:text-lg text-[#1E4630] tracking-tight">
            {t.brandName}
          </span>
        </div>

        <nav className="flex items-center gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => onNavigateTab('home')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#1F2923] hover:text-[#1E4630] transition-colors cursor-pointer"
          >
            <Home className="w-4 h-4 text-[#4B5563]" />
            <span>{t.home}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('dashboard')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold bg-[#E4EFE7] text-[#1E4630] cursor-pointer hover:bg-[#D5E6DA] transition-colors shadow-2xs"
          >
            <BarChart2 className="w-4 h-4 text-[#2D6A4F]" />
            <span>{t.dashboard}</span>
          </button>

          <button
            type="button"
            onClick={onOpenLanguageModal}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs sm:text-sm font-semibold text-[#1F2923] hover:bg-[#EBECE7] rounded-lg transition-colors cursor-pointer"
          >
            <Globe className="w-4 h-4 text-[#4B5563]" />
            <span>{currentLang?.nativeName || 'हिन्दी'}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#4B5563]" />
          </button>
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 flex-1 flex flex-col justify-center items-center text-center z-20 py-1 sm:py-3">
        <VoiceHeroSection
          isListening={isListening}
          transcript={surfaceState.transcript}
          onMicClick={onToggleMic}
          typedQuestion={typedQuestion}
          setTypedQuestion={setTypedQuestion}
          onTextSubmit={handleTextSubmit}
          onQuickPrompt={(prompt) => onSelectPrompt(prompt)}
          onNavigateDashboard={() => onNavigateTab('dashboard')}
          t={t}
        />

        <HarvestStrip
          cropDisplayName={cropDisplayName}
          quantityQuintals={farmerState?.quantityQuintals || 6}
          cropImage={getCropImage(farmerState?.cropKey)}
          district={farmerState?.district || 'Navsari'}
          harvestLabel={t.harvestLabel}
          quintalsSuffix={t.quintalsSuffix}
          onChangeLocation={onChangeLocation}
        />
      </main>

      <div className="h-2 sm:h-3" />
    </div>
  );
};
