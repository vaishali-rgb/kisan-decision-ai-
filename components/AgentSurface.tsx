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
import { ArrowLeft, TrendingUp, Sparkles, Sprout } from 'lucide-react';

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
  isConfirmed: boolean;
  onConfirmHarvest: () => void;
  onEditHarvest: () => void;
  onBackToEdit: () => void;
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

  // Determine current 4-stage stepper state
  const currentStep: StepId =
    phase === 'WELCOME' || (phase === 'LISTENING' && !farmerState)
      ? 'voice_input'
      : !isConfirmed && farmerState
      ? 'confirm_details'
      : 'recommendation';

  return (
    <div className="w-full flex flex-col items-center pb-44">
      {/* 4-Stage Progress Stepper (Section 3.F) */}
      <ProgressStepper currentStep={currentStep} activeLanguage={activeLanguage} />

      {/* =========================================================================
          PAGE 1: VOICE-FIRST FARMER ASSISTANT
          Active when: No harvest details yet, OR awaiting farmer confirmation
         ========================================================================= */}
      {(!isConfirmed || !farmerState) && (
        <div className="w-full flex flex-col items-center">
          {/* A. If no harvest extracted yet, or listening */}
          {!farmerState && (
            <>
              {phase === 'WELCOME' && (
                <WelcomeBanner
                  onStartListening={onToggleMic}
                  onSelectSamplePrompt={onSelectPrompt}
                  isListening={isListening}
                  activeLanguage={activeLanguage}
                />
              )}

              {isListening && (
                <VoicePulseIndicator
                  transcript={transcript}
                  onStopListening={onStopListening}
                  activeLanguage={activeLanguage}
                />
              )}

              {phase === 'THINKING' && <ThinkingProgress activeLanguage={activeLanguage} />}
            </>
          )}

          {/* B. Once harvest parameters are extracted: Stage 2 Confirmation */}
          {farmerState && (
            <>
              {/* Voice Guidance Cue */}
              <div className="w-full max-w-xl mx-auto mb-3 bg-[#172338] text-white p-3.5 rounded-2xl flex items-center justify-between text-xs border border-[#299B62]/40 shadow-xs animate-fade-up">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#299B62] animate-pulse"></span>
                  <span className="font-semibold text-slate-200">
                    {activeLanguage === 'gu'
                      ? 'પાકની વિગતો નોંધી લીધી છે. ચકાસીને નીચે પુષ્ટિ કરો.'
                      : activeLanguage === 'en'
                      ? 'Harvest details recognized. Review & confirm below to compare markets.'
                      : 'फसल का विवरण पहचान लिया गया है। जांच कर नीचे पुष्टि करें।'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onReplaySpeech}
                  className="text-[#299B62] hover:text-white font-bold flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-full transition-all text-[11px]"
                >
                  <span>{activeLanguage === 'gu' ? 'સાંભળો' : activeLanguage === 'en' ? 'Listen' : 'सुनें'}</span>
                </button>
              </div>

              {/* 4 Harvest Metric Cards with Confirmation Actions */}
              <HarvestSummaryCard
                farmerState={farmerState}
                activeLanguage={activeLanguage}
                showConfirmationActions={true}
                onConfirm={onConfirmHarvest}
                onEdit={onEditHarvest}
                onRetry={onReset}
              />
            </>
          )}
        </div>
      )}

      {/* =========================================================================
          PAGE 2: SMART MARKET DECISION DASHBOARD (Fintech Analytics)
          Active when: Farmer has confirmed their details and proceeds to compare markets
         ========================================================================= */}
      {isConfirmed && farmerState && channelResults && (
        <div className="w-full flex flex-col items-center">
          {/* Section 4.A: DASHBOARD HEADER */}
          <div className="w-full max-w-xl mx-auto mb-4 bg-white border border-[#D9D5C5] rounded-3xl p-4 md:p-5 shadow-xs text-left animate-fade-up">
            <div className="flex items-center justify-between gap-2 mb-2">
              {/* Back / Edit Button */}
              <button
                onClick={onBackToEdit}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#145A3A] hover:text-[#0C3D2B] bg-[#F1EFE5] hover:bg-[#E2DFD2] px-3 py-1.5 rounded-full transition-all active:scale-95 border border-[#D9D5C5]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>
                  {activeLanguage === 'gu'
                    ? 'પાક વિગતો બદલો'
                    : activeLanguage === 'en'
                    ? 'Edit Harvest Details'
                    : 'फसल विवरण बदलें'}
                </span>
              </button>

              {/* Active Harvest Chip */}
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
            <h1 className="text-xl md:text-2xl font-black text-[#172338] tracking-tight">
              {activeLanguage === 'gu'
                ? 'તમારો સ્માર્ટ વેચાણ નિર્ણય'
                : activeLanguage === 'en'
                ? 'Your Smart Selling Decision'
                : 'आपका स्मार्ट बिक्री निर्णय'}
            </h1>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              {activeLanguage === 'gu'
                ? 'વાસ્તવિક પરિવહન, હમાલી અને મંડી સેસ ગણતરી આધારિત નિર્ણય'
                : activeLanguage === 'en'
                ? 'Precision fintech decision model factoring transport, handling, and market fees'
                : 'वाहन भाड़ा, मजदूरी व मंडी शुल्क काट कर शुद्ध मुनाफे का पारदर्शी विश्लेषण'}
            </p>
          </div>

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

          {/* Section 4.G: AI ASSISTANT EXPLANATION PANEL ("निर्णय साथी") */}
          <AgentDialogueBubble
            speechText={agentSpeechText}
            isSpeaking={isSpeaking}
            onReplaySpeech={onReplaySpeech}
            activeLanguage={activeLanguage}
          />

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
