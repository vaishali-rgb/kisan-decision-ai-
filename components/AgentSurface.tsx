'use client';

import React, { useState } from 'react';
import { A2UISurfaceState, A2UIComponentType } from '@/lib/agent-state';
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

/**
 * Google A2UI Declarative Component Catalog Registry
 * Each trusted UI component is mapped to its catalog identifier.
 * The Agent generates UI declaratively via A2UI messages rather than hardcoded forms.
 */
export const A2UI_COMPONENT_CATALOG: Record<A2UIComponentType, React.ComponentType<any>> = {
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
};

interface AgentSurfaceProps {
  surfaceState: A2UISurfaceState;
  onToggleMic: () => void;
  onStopListening: () => void;
  onSelectPrompt: (promptText: string) => void;
  onReplaySpeech: () => void;
  onReset: () => void;
}

export const AgentSurface: React.FC<AgentSurfaceProps> = ({
  surfaceState,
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

  return (
    <div className="w-full flex flex-col items-center pb-24">
      {/* 1. Catalog Component: WELCOME (Active when awaiting farmer voice) */}
      {phase === 'WELCOME' && (
        <WelcomeBanner
          onStartListening={onToggleMic}
          onSelectSamplePrompt={onSelectPrompt}
          isListening={isListening}
          activeLanguage={activeLanguage}
        />
      )}

      {/* 2. Catalog Component: VoicePulseIndicator (Reactive audio capture waveform) */}
      {isListening && (
        <VoicePulseIndicator
          transcript={transcript}
          onStopListening={onStopListening}
        />
      )}

      {/* 3. Catalog Component: HarvestSummaryCard (Agent-extracted parameters) */}
      {farmerState && phase !== 'WELCOME' && (
        <HarvestSummaryCard
          farmerState={farmerState}
          activeLanguage={activeLanguage}
        />
      )}

      {/* 4. Catalog Component: AgentDialogueBubble (Spoken agent explanation & advice) */}
      {agentSpeechText && phase !== 'WELCOME' && (
        <AgentDialogueBubble
          speechText={agentSpeechText}
          onReplaySpeech={onReplaySpeech}
          isSpeaking={isSpeaking}
          quickChips={
            phase === 'EXTRACTED'
              ? activeLanguage === 'gu'
                ? [
                    { label: '⚡ આજે જ જોઈએ રોકડ', textToSubmit: 'પૈસા આજે જ જોઈએ' },
                    { label: '📅 1-2 દિવસમાં ચાલશે', textToSubmit: 'બે દિવસમાં પૈસા ચાલશે' },
                    { label: '🌾 10 ક્વિન્ટલ ઘઉં', textToSubmit: '10 ક્વિન્ટલ ઘઉં છે' },
                  ]
                : [
                    { label: '⚡ आज ही चाहिए नकद', textToSubmit: 'पैसा आज ही चाहिए' },
                    { label: '📅 1-2 दिन में चलेगा', textToSubmit: 'दो दिन में पैसा चलेगा' },
                    { label: '🌾 10 क्विंटल गेहूं', textToSubmit: '10 क्विंटल गेहूं है' },
                  ]
              : undefined
          }
          onSelectChip={(chipText) => onSelectPrompt(chipText)}
        />
      )}

      {/* 5. Catalog Component: ThinkingProgress (Deterministic decision solving) */}
      {phase === 'THINKING' && <ThinkingProgress />}

      {/* 6. Catalog Component: SellingChannelDeck (A2UI comparison surface) */}
      {(phase === 'RESULTS' || phase === 'EXPLANATION') && channelResults && (
        <SellingChannelDeck
          channels={channelResults}
          onOpenBreakdown={(chId) => setSelectedBreakdownChannelId(chId)}
          onOpenStorageModal={() => setIsStorageModalOpen(true)}
          hasStorageOption={Boolean(storageBreakEven)}
          activeLanguage={activeLanguage}
        />
      )}

      {/* 7. Catalog Modal: DeductionBreakdownSheet */}
      {activeBreakdownChannel && (
        <DeductionBreakdownSheet
          channel={activeBreakdownChannel}
          onClose={() => setSelectedBreakdownChannelId(null)}
          activeLanguage={activeLanguage}
        />
      )}

      {/* 8. Catalog Modal: StorageBreakEvenModal */}
      {isStorageModalOpen && storageBreakEven && (
        <StorageBreakEvenModal
          storageData={storageBreakEven}
          onClose={() => setIsStorageModalOpen(false)}
        />
      )}

      {/* 9. Catalog Component: VoiceControlBar (Always accessible persistent control) */}
      {phase !== 'WELCOME' && (
        <VoiceControlBar
          isListening={isListening}
          isSpeaking={isSpeaking}
          onToggleMic={onToggleMic}
          onReplaySpeech={onReplaySpeech}
          onReset={onReset}
        />
      )}
    </div>
  );
};
