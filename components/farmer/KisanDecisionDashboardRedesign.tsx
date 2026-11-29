'use client';

import React from 'react';
import {
  Globe,
  Home,
  BarChart2,
  ChevronDown,
  Sprout,
} from 'lucide-react';
import { A2UISurfaceState, FarmerHarvestState } from '@/lib/agent-state';
import { getLanguageByCode } from '@/lib/languages';
import { getCropImage } from '@/lib/images';
import { MyHarvestSection } from './dashboard/MyHarvestSection';
import { MarketComparisonGrid } from './dashboard/MarketComparisonGrid';
import { RecommendationSection } from './dashboard/RecommendationSection';
import { SpeechAdvisorSection } from './dashboard/SpeechAdvisorSection';
import { getDashboardTranslations } from './dashboard/dashboard-translations';

interface KisanDecisionDashboardRedesignProps {
  surfaceState: A2UISurfaceState;
  farmerState?: FarmerHarvestState | null;
  onEditHarvest: () => void;
  onNavigateTab: (tab: string) => void;
  onOpenLanguageModal: () => void;
  speechLang?: string;
  activeLanguage?: string;
  activeTab?: string;
  isListening?: boolean;
  isSpeaking?: boolean;
  onToggleMic?: () => void;
  onReplaySpeech?: () => void;
  farmerCity?: string;
  farmerStateName?: string;
  onOpenCityModal?: () => void;
}

export const KisanDecisionDashboardRedesign: React.FC<KisanDecisionDashboardRedesignProps> = ({
  surfaceState,
  farmerState,
  onEditHarvest,
  onNavigateTab,
  onOpenLanguageModal,
  speechLang,
  activeLanguage,
  isListening = false,
  isSpeaking = false,
  onToggleMic,
  onReplaySpeech,
  farmerCity,
  farmerStateName,
  onOpenCityModal,
}) => {
  const effectiveLang = activeLanguage || speechLang || 'hi-IN';
  const effectiveFarmerState = farmerState || surfaceState.farmerState;
  const { channelResults } = surfaceState;
  const currentLang = getLanguageByCode(effectiveLang);
  const t = getDashboardTranslations(effectiveLang);
  const dir = t.direction || 'ltr';

  const quantity = effectiveFarmerState?.quantityQuintals || 6;
  const localOffer = effectiveFarmerState?.localOfferPerQuintal || 2550;
  const localNet = quantity * localOffer;

  const nonLocalChannels = channelResults?.filter((c) => c.channelType !== 'local_trader') || [];
  const recommendedChannel = channelResults?.find((c) => c.status === 'RECOMMENDED') || nonLocalChannels[1] || nonLocalChannels[0];
  const alternateChannel = nonLocalChannels.find((c) => c !== recommendedChannel) || nonLocalChannels[0];

  const mandi1Name = effectiveLang.startsWith('gu')
    ? (alternateChannel?.channelNameGu || alternateChannel?.channelName)
    : effectiveLang.startsWith('en')
    ? (alternateChannel?.channelName || alternateChannel?.channelNameHi || 'Nearby Mandi')
    : (alternateChannel?.channelNameHi || alternateChannel?.channelName || 'Nearby Mandi');

  const mandi2Name = effectiveLang.startsWith('gu')
    ? (recommendedChannel?.channelNameGu || recommendedChannel?.channelName)
    : effectiveLang.startsWith('en')
    ? (recommendedChannel?.channelName || recommendedChannel?.channelNameHi || 'Recommended Mandi')
    : (recommendedChannel?.channelNameHi || recommendedChannel?.channelName || 'Recommended Mandi');

  const suratPrice = alternateChannel?.grossMandiRate || 2580;
  const suratTransport = alternateChannel?.transportCostTotal || 250;
  const suratOther = (alternateChannel?.mandiCessTotal || 50) + (alternateChannel?.loadingUnloadingTotal || 50);
  const suratNet = alternateChannel?.netRealization || (quantity * suratPrice - suratTransport - suratOther);

  const navsariPrice = recommendedChannel?.grossMandiRate || 2820;
  const navsariTransport = recommendedChannel?.transportCostTotal || 250;
  const navsariOther = (recommendedChannel?.mandiCessTotal || 50) + (recommendedChannel?.loadingUnloadingTotal || 50);
  const navsariNet = recommendedChannel?.netRealization || (quantity * navsariPrice - navsariTransport - navsariOther);

  const isLocalBest = localNet >= Math.max(suratNet, navsariNet);
  const bestMandiNet = Math.max(suratNet, navsariNet);
  const bestMandiName = navsariNet >= suratNet ? mandi2Name : mandi1Name;
  const bestName = isLocalBest ? t.localTrader : bestMandiName;
  const bestNet = isLocalBest ? localNet : bestMandiNet;
  const extraVsLocal = isLocalBest ? 0 : bestMandiNet - localNet;

  const cropName =
    effectiveLang.startsWith('gu')
      ? effectiveFarmerState?.cropNameGu || 'ભીંડી'
      : effectiveLang.startsWith('en')
      ? effectiveFarmerState?.cropName || 'Bhindi'
      : effectiveFarmerState?.cropNameHi || 'भिंडी';

  return (
    <div dir={dir} className="min-h-screen w-full bg-[#FAF9F5] text-[#1F2923] flex flex-col font-sans selection:bg-[#E2EFE7] relative select-none">
      {/* Top Navigation Bar */}
      <header className="w-full bg-[#FAF9F5]/95 backdrop-blur-xs border-b border-[#E5E7EB] sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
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
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#1F2923] hover:text-[#2D6A4F] transition-colors cursor-pointer"
            >
              <Home className="w-4 h-4 text-[#4B5563]" />
              <span>{t.home}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateTab('dashboard')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold bg-[#E4EFE7] text-[#1F2923] cursor-pointer"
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
        </div>
      </header>

      {/* Landscape Background & Main Content */}
      <div className="relative w-full">
        <div
          className="absolute top-0 left-0 right-0 h-64 sm:h-76 pointer-events-none opacity-80 bg-no-repeat bg-right-top sm:bg-[right_15%_top_20%] bg-cover"
          style={{
            backgroundImage: "url('/dashboard-tree-bg.jpg')",
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.95) 45%, rgba(0,0,0,0.15) 85%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.95) 45%, rgba(0,0,0,0.15) 85%, transparent 100%)',
          }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-3 z-10">
          {/* Greeting Section */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl sm:text-3xl">👋</span>
                <h1 className="text-2xl sm:text-3xl font-black text-[#1E4630] tracking-tight">
                  {t.greeting}
                </h1>
              </div>
              <p className="text-xs sm:text-sm text-[#4B5563] font-medium mt-1">
                {t.subtitle}
              </p>
            </div>
          </div>

          {/* Speech-to-Text & Live Agent Advice Section */}
          <SpeechAdvisorSection
            transcript={surfaceState.transcript || effectiveFarmerState?.rawTranscript || ''}
            agentSpeechText={surfaceState.agentSpeechText || ''}
            isListening={isListening || surfaceState.isListening}
            isSpeaking={isSpeaking || surfaceState.isSpeaking}
            onToggleMic={onToggleMic || (() => {})}
            onReplaySpeech={onReplaySpeech || (() => {})}
            langCode={effectiveLang}
          />

          {/* Subcomponents */}
          <MyHarvestSection
            cropName={cropName}
            quantity={quantity}
            cropImage={getCropImage(effectiveFarmerState?.cropKey)}
            onEditHarvest={onEditHarvest}
            locationCity={farmerCity || effectiveFarmerState?.district || 'Navsari'}
            locationState={farmerStateName || 'Gujarat'}
            onChangeLocation={onOpenCityModal}
            t={t}
          />

          <MarketComparisonGrid
            localOffer={localOffer}
            localNet={localNet}
            mandi1Name={mandi1Name}
            suratPrice={suratPrice}
            suratTransport={suratTransport}
            suratOther={suratOther}
            suratNet={suratNet}
            mandi2Name={mandi2Name}
            navsariPrice={navsariPrice}
            navsariTransport={navsariTransport}
            navsariOther={navsariOther}
            navsariNet={navsariNet}
            t={t}
          />

          <RecommendationSection
            navsariMandiName={bestName}
            navsariNet={bestNet}
            extraVsLocal={extraVsLocal}
            t={t}
          />
        </div>
      </div>
    </div>
  );
};
