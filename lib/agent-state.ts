/**
 * Google A2UI (Agent-to-User Interface) Specification & Reactive State Machine
 * 
 * CORE CONTRACT: The agent controls the UI surface via declarative component messages.
 * The farmer NEVER navigates. The agent materializes components dynamically.
 */

import { ChannelResult, StorageBreakEvenResult } from './math-engine';

export type LanguageCode =
  | 'hi' | 'gu' | 'en' | 'mr' | 'bn' | 'ta' | 'te' | 'kn' | 'ml'
  | 'pa' | 'ur' | 'ks' | 'doi' | 'ne' | 'sa' | 'or' | 'as' | 'mai'
  | 'sat' | 'mni' | 'brx' | 'sd' | 'kok'
  | string;

export type ConversationPhase =
  | 'WELCOME'         // Big accessible microphone + friendly Indian greeting
  | 'LISTENING'       // Actively capturing audio stream with live transcript preview
  | 'EXTRACTED'       // Live harvest badge visible; confirming or clarifying missing fields
  | 'THINKING'        // Agent orchestrates: fetching mandi rates, applying math engine
  | 'RESULTS'         // Agent dynamically renders channel comparison cards with voice narration
  | 'EXPLANATION'     // Rupee-by-rupee deduction breakdown for transparency
  | 'STORAGE_BREAKEVEN'; // Deep-dive into WDRA pledge loan and 60-day holding math

export interface FarmerHarvestState {
  cropKey: string;
  cropName: string;
  cropNameHi: string;
  cropNameGu?: string;
  quantityQuintals: number;
  localOfferPerQuintal: number;
  cashDeadlineDays?: number | null; // 0 = today, 1 = tomorrow, 2 = 2 days, null/undefined = flexible
  cashDeadlineLabel: string;
  cashDeadlineLabelHi: string;
  cashDeadlineLabelGu?: string;
  district: string;
  state?: string;
  rawTranscript?: string; // What the farmer actually spoke
}

/**
 * Official Google A2UI (Agent-to-User Interface) Protocol Types
 * Spec: Declarative, streaming component updates bound to an agreed catalog.
 */
export type A2UIComponentType =
  | 'WelcomeBanner'
  | 'VoicePulseIndicator'
  | 'HarvestSummaryCard'
  | 'AgentDialogueBubble'
  | 'DataSourceTrustBadge'
  | 'MissingParamQuickChips'
  | 'ThinkingProgress'
  | 'SellingChannelDeck'
  | 'DeductionBreakdownSheet'
  | 'StorageBreakEvenCard'
  | 'VoiceControlBar';

export interface A2UIComponentNode {
  id: string;
  component: A2UIComponentType;
  properties: Record<string, any>;
  children?: string[];
}

export interface A2UICreateSurfaceMessage {
  version: '1.0';
  createSurface: {
    surfaceId: string;
    catalogId: string;
  };
}

export interface A2UIUpdateComponentsMessage {
  version: '1.0';
  updateComponents: {
    surfaceId: string;
    components: A2UIComponentNode[];
  };
}

export interface A2UIUpdateDataModelMessage {
  version: '1.0';
  updateDataModel: {
    surfaceId: string;
    dataModel: Record<string, any>;
  };
}

export type A2UIMessage =
  | A2UICreateSurfaceMessage
  | A2UIUpdateComponentsMessage
  | A2UIUpdateDataModelMessage;

export interface A2UIComponent {
  id: string;
  type: A2UIComponentType;
  props: Record<string, any>;
}

export interface A2UISurfaceState {
  surfaceId: string;
  phase: ConversationPhase;
  activeLanguage: LanguageCode;
  isListening: boolean;
  isSpeaking: boolean;
  transcript: string;
  sttStatus?: {
    state: 'idle' | 'recording' | 'transcribing_sarvam' | 'switching_openai' | 'completed' | 'failed';
    message: string;
    provider?: string;
  };
  agentSpeechText: string;
  farmerState: FarmerHarvestState | null;
  channelResults: ChannelResult[] | null;
  storageBreakEven: StorageBreakEvenResult | null;
  activeExplanationChannelId?: string;
  components: A2UIComponent[];
}

export const INITIAL_HARVEST_STATE: FarmerHarvestState = {
  cropKey: 'okra',
  cropName: 'Okra (Ladyfinger)',
  cropNameHi: 'भिंडी',
  quantityQuintals: 6,
  localOfferPerQuintal: 2550,
  cashDeadlineDays: 0, // Today
  cashDeadlineLabel: 'Today (Immediate Need)',
  cashDeadlineLabelHi: 'आज ही चाहिए (अति आवश्यक)',
  district: 'Navsari / Surat Corridor',
};
