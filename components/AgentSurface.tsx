'use client';

import React, { useState } from 'react';
import { A2UISurfaceState, ConversationPhase } from '@/lib/agent-state';
import { WelcomeBanner } from './agent-ui/WelcomeBanner';
import { VoicePulseIndicator } from './agent-ui/VoicePulseIndicator';
import { HarvestSummaryCard } from './agent-ui/HarvestSummaryCard';
import { AgentDialogueBubble } from './agent-ui/AgentDialogueBubble';
import { ThinkingProgress } from './agent-ui/ThinkingProgress';
import { SellingChannelDeck } from './agent-ui/SellingChannelDeck';
import { DeductionBreakdownSheet } from './agent-ui/DeductionBreakdownSheet';
import { StorageBreakEvenModal } from './agent-ui/StorageBreakEvenCard';
import { VoiceControlBar } from './agent-ui/VoiceControlBar';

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
      {/* 1. Phase: WELCOME */}
      {phase === 'WELCOME' && (
        <WelcomeBanner
          onStartListening={onToggleMic}
          onSelectSamplePrompt={onSelectPrompt}
          isListening={isListening}
        />
      )}

      {/* 2. Active Audio Capture Pulse */}
      {isListening && (
        <VoicePulseIndicator
          transcript={transcript}
          onStopListening={onStopListening}
        />
      )}

      {/* 3. Farmer Extracted Harvest Card (Shown when info is recognized) */}
      {farmerState && phase !== 'WELCOME' && (
        <HarvestSummaryCard farmerState={farmerState} />
      )}

      {/* 4. Agent Dialogue Bubble (Spoken question / recommendation explanation) */}
      {agentSpeechText && phase !== 'WELCOME' && (
        <AgentDialogueBubble
          speechText={agentSpeechText}
          onReplaySpeech={onReplaySpeech}
          isSpeaking={isSpeaking}
          quickChips={
            phase === 'EXTRACTED'
              ? [
                  { label: '⚡ आज ही चाहिए नकद', textToSubmit: 'पैसा आज ही चाहिए' },
                  { label: '📅 1-2 दिन में चलेगा', textToSubmit: 'दो दिन में पैसा चलेगा' },
                  { label: '🌾 10 क्विंटल गेहूं', textToSubmit: '10 क्विंटल गेहूं है' },
                ]
              : undefined
          }
          onSelectChip={(chipText) => onSelectPrompt(chipText)}
        />
      )}

      {/* 5. Phase: THINKING (Deterministic calculations running) */}
      {phase === 'THINKING' && <ThinkingProgress />}

      {/* 6. Phase: RESULTS (Agent-rendered comparison deck) */}
      {(phase === 'RESULTS' || phase === 'EXPLANATION') && channelResults && (
        <SellingChannelDeck
          channels={channelResults}
          onOpenBreakdown={(chId) => setSelectedBreakdownChannelId(chId)}
          onOpenStorageModal={() => setIsStorageModalOpen(true)}
          hasStorageOption={Boolean(storageBreakEven)}
        />
      )}

      {/* 7. Modal: Deduction Breakdown Sheet */}
      {activeBreakdownChannel && (
        <DeductionBreakdownSheet
          channel={activeBreakdownChannel}
          onClose={() => setSelectedBreakdownChannelId(null)}
        />
      )}

      {/* 8. Modal: Storage Break-Even Calculator */}
      {isStorageModalOpen && storageBreakEven && (
        <StorageBreakEvenModal
          storageData={storageBreakEven}
          onClose={() => setIsStorageModalOpen(false)}
        />
      )}

      {/* 9. Floating Voice Bar (Always accessible when past welcome screen) */}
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
