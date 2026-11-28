import { NextRequest, NextResponse } from 'next/server';
import { extractAndSynthesizeFarmerState } from '@/lib/agent-extractor';
import { buildChannelResultsAndNarration } from '@/lib/agent-channels-builder';
import { A2UIMessage, A2UIComponentNode } from '@/lib/agent-state';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { transcript = '', previousState = null, action = 'analyze', lang = 'hi', city = '' } = body;

    // 1. Natural Language Extraction & State Synthesis
    const { extraction, cropProfile, farmerState } = await extractAndSynthesizeFarmerState(
      transcript,
      previousState,
      city
    );

    // 2. Deterministic Decision Engine & Narration Generation
    const {
      channelResults,
      storageBreakEven,
      voiceNarration,
      voiceNarrationHi,
      voiceNarrationEn,
      voiceNarrationGu,
      narrationProvider,
    } = await buildChannelResultsAndNarration(farmerState, cropProfile, lang);

    // 3. Declarative Protocol Message Stream
    const a2uiComponents: A2UIComponentNode[] = [
      {
        id: 'node-harvest-summary',
        component: 'HarvestSummaryCard',
        properties: { farmerState, activeLanguage: lang },
      },
      {
        id: 'node-agent-narration',
        component: 'AgentDialogueBubble',
        properties: { speechText: voiceNarration, isSpeaking: false },
      },
      {
        id: 'node-selling-channels',
        component: 'SellingChannelDeck',
        properties: {
          channels: channelResults,
          hasStorageOption: Boolean(storageBreakEven),
          activeLanguage: lang,
        },
      },
      {
        id: 'node-voice-controls',
        component: 'VoiceControlBar',
        properties: { isListening: false, hasActiveHarvest: true },
      },
    ];

    const a2uiMessages: A2UIMessage[] = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'kisan-main-surface',
          catalogId: 'kisan-farmer-catalog-v1',
        },
      },
      {
        version: '1.0',
        updateComponents: {
          surfaceId: 'kisan-main-surface',
          components: a2uiComponents,
        },
      },
      {
        version: '1.0',
        updateDataModel: {
          surfaceId: 'kisan-main-surface',
          dataModel: {
            farmerState,
            channelResults,
            storageBreakEven,
            voiceNarration,
            activeLanguage: lang,
          },
        },
      },
    ];

    return NextResponse.json({
      success: true,
      extraction,
      farmerState,
      channelResults,
      storageBreakEven,
      voiceNarration,
      voiceNarrationHi,
      voiceNarrationEn,
      voiceNarrationGu,
      narrationProvider,
      llmProvider: extraction.provider,
      a2uiMessages,
    });
  } catch (error: any) {
    console.error('API Error in /api/agent:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Internal error' },
      { status: 500 }
    );
  }
}
