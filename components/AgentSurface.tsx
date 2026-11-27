'use client';

import React, { useState } from 'react';
import { A2UISurfaceState, A2UIComponentType } from '@/lib/agent-state';
import { ChannelResult } from '@/lib/math-engine';
import { ProgressStepper, StepId } from './ProgressStepper';
import { WelcomeBanner } from './agent-ui/WelcomeBanner';
import { VoicePulseIndicator } from './agent-ui/VoicePulseIndicator';
import { HarvestSummaryCard } from './agent-ui/HarvestSummaryCard';
import { AgentDialogueBubble } from './agent-ui/AgentDialogueBubble';
import { ThinkingProgress } from './agent-ui/ThinkingProgress';
import { SellingChannelDeck } from './agent-ui/SellingChannelDeck';
import { DeductionBreakdownSheet } from './agent-ui/DeductionBreakdownSheet';
import { StorageBreakEvenModal } from './agent-ui/StorageBreakEvenCard';
import { VoiceControlBar } from './agent-ui/VoiceControlBar';
import { DataSourceTrustBadge } from './agent-ui/DataSourceTrustBadge';
import { NetRealizationBarChart } from './agent-ui/NetRealizationBarChart';
import { RecommendationHeroCard } from './agent-ui/RecommendationHeroCard';
import { ArrowLeft, TrendingUp, Sparkles, Sprout, Edit3 } from 'lucide-react';

/**
 * Google A2UI Declarative Component Catalog Registry
 * Each trusted UI component is mapped to its catalog identifier.
 */
export const A2UI_COMPONENT_CATALOG: Record<
  A2UIComponentType | 'NetRealizationBarChart' | 'RecommendationHeroCard',
  React.ComponentType<any>
> = {
  WelcomeBanner,
  VoicePulseIndicator,
  HarvestSummaryCard,
  AgentDialogueBubble,
  DataSourceTrustBadge,
  MissingParamQuickChips: AgentDialogueBubble,
  ThinkingProgress,
  SellingChannelDeck,
  DeductionBreakdownSheet,
  StorageBreakEvenCard: StorageBreakEvenModal,
  VoiceControlBar,
  NetRealizationBarChart,
  RecommendationHeroCard,
};

interface AgentSurfaceProps {
  surfaceState: A2UISurfaceState;
  isConfirmed?: boolean;
  onConfirmHarvest?: () => void;
  onEditHarvest: () => void;
  onBackToEdit?: () => void;
  onToggleMic: () => void;
  onStopListening: () => void;
  onSelectPrompt: (promptText: string) => void;
  onReplaySpeech: () => void;
  onReset: () => void;
}

export const AgentSurface: React.FC<AgentSurfaceProps> = ({
  surfaceState,
  isConfirmed,
  onConfirmHarvest,
  onEditHarvest,
  onBackToEdit,
  onToggleMic,
  onStopListening,
  onSelectPrompt,
  onReplaySpeech,
  onReset,
}) => {
  const [selectedBreakdownChannelId, setSelectedBreakdownChannelId] = useState<string | null>(null);
  const [isStorageModalOpen, setIsStorageModalOpen] = useState<boolean>(false);

  const {
    phase,
    activeLanguage,
    isListening,
    isSpeaking,
    transcript,
    agentSpeechText,
    farmerState,
    channelResults,
    storageBreakEven,
  } = surfaceState;

  // Active channel for breakdown sheet
  const activeBreakdownChannel = channelResults?.find(
    (c) => c.channelId === selectedBreakdownChannelId
  );

  // Best recommended channel
  const recommendedChannel = channelResults?.find((c) => c.status === 'RECOMMENDED') || channelResults?.[0];

  // Determine current 4-stage stepper state for single-page flow
  const currentStep: StepId = channelResults
    ? 'recommendation'
    : farmerState
    ? 'confirm_details'
    : 'voice_input';

  return (
    <div className="w-full flex flex-col items-center pb-32">
      {/* 4-Stage Progress Stepper (Section 3.F) */}
      <ProgressStepper currentStep={currentStep} activeLanguage={activeLanguage} />

      {/* =========================================================================
          HERO SECTION: VOICE-FIRST FARMER ASSISTANT (Section 3.B & 3.C)
          Always accessible on the single page so farmer can speak or tap any crop
         ========================================================================= */}
      <WelcomeBanner
        onStartListening={onToggleMic}
        onSelectSamplePrompt={onSelectPrompt}
        isListening={isListening}
        activeLanguage={activeLanguage}
      />

      {/* Spoken Voice Pulse / Listening Indicator (Section 3.C) */}
      {isListening && (
        <VoicePulseIndicator
          transcript={transcript}
          onStopListening={onStopListening}
          activeLanguage={activeLanguage}
        />
      )}

      {/* AI Reasoning / Math Engine Progress (Section 3.C) */}
      {phase === 'THINKING' && <ThinkingProgress activeLanguage={activeLanguage} />}

      {/* =========================================================================
          EXTRACTED HARVEST INFORMATION (Section 3.D)
         ========================================================================= */}
      {farmerState && (
        <div id="harvest-summary-section" className="w-full flex flex-col items-center">
          <HarvestSummaryCard
            farmerState={farmerState}
            activeLanguage={activeLanguage}
            showConfirmationActions={true}
            onConfirm={onConfirmHarvest}
            onEdit={onEditHarvest}
            onRetry={onReset}
          />
        </div>
      )}

      {/* =========================================================================
          SMART MARKET DECISION INTELLIGENCE DASHBOARD (Section 4)
          Flows seamlessly directly below harvest information on ONE single page
         ========================================================================= */}
      {farmerState && channelResults && (
        <div id="market-decision-section" className="w-full flex flex-col items-center mt-2">
          {/* Section 4.A: DASHBOARD SECTION HEADER */}
          <div className="w-full max-w-xl mx-auto mb-4 bg-white/90 backdrop-blur-sm border border-[#D9D5C5] rounded-3xl p-4 md:p-5 shadow-xs text-left animate-fade-up">
            <div className="flex items-center justify-between gap-2 mb-2">
              {/* Quick Edit Details Action */}
              <button
                onClick={onEditHarvest}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#145A3A] hover:text-[#0C3D2B] bg-[#F1EFE5] hover:bg-[#E2DFD2] px-3 py-1.5 rounded-full transition-all active:scale-95 border border-[#D9D5C5]"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>
                  {activeLanguage === 'gu'
                    ? 'પાક વિગતો બદલો'
                    : activeLanguage === 'en'
                    ? 'Edit Harvest Details'
                    : 'फसल विवरण बदलें'}
                </span>
              </button>

              {/* Active Harvest Indicator Badge */}
              <div className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#FAF9F4] text-[#172338] px-3 py-1 rounded-full border border-[#D9D5C5]">
                <span>
                  {activeLanguage === 'gu'
                    ? farmerState.cropNameGu || farmerState.cropName
                    : activeLanguage === 'en'
                    ? farmerState.cropName
                    : farmerState.cropNameHi || farmerState.cropName} · {farmerState.quantityQuintals}{' '}
                  {activeLanguage === 'gu' ? 'ક્વિન્ટલ' : activeLanguage === 'en' ? 'qtl' : 'क्विंटल'}
                </span>
              </div>
            </div>

            {/* Dashboard Title */}
            <h2 className="text-xl md:text-2xl font-black text-[#172338] tracking-tight">
              {activeLanguage === 'gu'
                ? 'તમારો સ્માર્ટ વેચાણ નિર્ણય'
                : activeLanguage === 'en'
                ? 'Your Smart Selling Decision'
                : 'आपका स्मार्ट बिक्री निर्णय'}
            </h2>
            <p className="text-xs text-slate-600 font-medium mt-0.5">
              {activeLanguage === 'gu'
                ? 'વાસ્તવિક પરિવહન, હમાલી અને મંડી સેસ ગણતરી આધારિત નિર્ણય'
                : activeLanguage === 'en'
                ? 'Precision fintech decision model factoring transport, handling, and market fees'
                : 'वाहन भाड़ा, मजदूरी व मंडी शुल्क काट कर शुद्ध मुनाफे का पारदर्शी विश्लेषण'}
            </p>
          </div>

          {/* Section 4.G: AI ASSISTANT EXPLANATION PANEL ("निर्णय साथी") */}
          <AgentDialogueBubble
            speechText={agentSpeechText}
            isSpeaking={isSpeaking}
            onReplaySpeech={onReplaySpeech}
            activeLanguage={activeLanguage}
          />

          {/* Section 4.B: RECOMMENDATION HERO CARD */}
          {recommendedChannel && (
            <RecommendationHeroCard
              recommendedChannel={recommendedChannel}
              onReplaySpeech={onReplaySpeech}
              isSpeaking={isSpeaking}
              activeLanguage={activeLanguage}
            />
          )}

          {/* Section 4.D: NET REALIZATION HORIZONTAL BAR CHART */}
          <NetRealizationBarChart channels={channelResults} activeLanguage={activeLanguage} />

          {/* Section 4.C: MARKET COMPARISON CARDS DECK */}
          <SellingChannelDeck
            channels={channelResults}
            onOpenBreakdown={(chId) => setSelectedBreakdownChannelId(chId)}
            onOpenStorageModal={() => setIsStorageModalOpen(true)}
            hasStorageOption={Boolean(storageBreakEven)}
            activeLanguage={activeLanguage}
          />

          {/* Data Provenance Trust Badge */}
          <DataSourceTrustBadge activeLanguage={activeLanguage} />

          {/* Modal Overlay: DeductionBreakdownSheet (Section 4.E) */}
          {activeBreakdownChannel && (
            <DeductionBreakdownSheet
              channel={activeBreakdownChannel}
              onClose={() => setSelectedBreakdownChannelId(null)}
              activeLanguage={activeLanguage}
            />
          )}

          {/* Modal Overlay: StorageBreakEvenModal */}
          {isStorageModalOpen && storageBreakEven && (
            <StorageBreakEvenModal
              storageData={storageBreakEven}
              onClose={() => setIsStorageModalOpen(false)}
              activeLanguage={activeLanguage}
            />
          )}
        </div>
      )}

      {/* Floating Bottom Voice Control Bar (Section 5) */}
      <VoiceControlBar
        isListening={isListening}
        isSpeaking={isSpeaking}
        onToggleMic={onToggleMic}
        onReplaySpeech={onReplaySpeech}
        onReset={onReset}
        activeLanguage={activeLanguage}
      />
    </div>
  );
};
