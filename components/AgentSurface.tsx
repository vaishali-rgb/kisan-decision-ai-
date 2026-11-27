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
    <div className="w-full flex flex-col items-center pb-36">
      {/* Dynamic Google A2UI Declarative Component Catalog Renderer */}
      {surfaceState.components && surfaceState.components.length > 0 && phase !== 'WELCOME' ? (
        <>
          {surfaceState.components.map((node: any) => {
            const CatalogComponent = A2UI_COMPONENT_CATALOG[node.component as A2UIComponentType];
            if (!CatalogComponent) return null;

            // Wire reactive callbacks and dynamic props to catalog components
            const dynamicProps: Record<string, any> = {
              ...node.properties,
              activeLanguage,
              isSpeaking,
              isListening,
              onToggleMic,
              onStopListening,
              onSelectPrompt,
              onReplaySpeech,
              onReset,
              onOpenBreakdown: (chId: string) => setSelectedBreakdownChannelId(chId),
              onOpenStorageModal: () => setIsStorageModalOpen(true),
            };

            return <CatalogComponent key={node.id} {...dynamicProps} />;
          })}

          {/* Modal Overlay: DeductionBreakdownSheet */}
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
        </>
      ) : (
        /* Initial / Fallback Phase Components */
        <>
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
              activeLanguage={activeLanguage}
            />
          )}

          {/* 3. Catalog Component: ThinkingProgress (Deterministic decision solving) */}
          {phase === 'THINKING' && <ThinkingProgress activeLanguage={activeLanguage} />}
        </>
      )}
    </div>
  );
};
