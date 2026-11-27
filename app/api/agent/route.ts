import { NextRequest, NextResponse } from 'next/server';
import {
  extractFarmerIntentOffline,
  generateVoiceNarration,
  generateVoiceNarrationEn,
  generateVoiceNarrationGu,
} from '@/lib/agent-brain';
import { CROP_MARKET_DATABASE, createDynamicCropProfile, identifyCropFromTranscript } from '@/lib/mandi-data';
import {
  calculateChannelRealization,
  calculateStorageBreakEven,
  ChannelResult,
  StorageBreakEvenResult,
} from '@/lib/math-engine';
import { FarmerHarvestState, A2UIMessage, A2UIComponentNode } from '@/lib/agent-state';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { transcript = '', previousState = null, action = 'analyze', lang = 'hi' } = body;

    // 1. Natural Language Extraction (offline first, with Groq optional upgrade)
    let extraction = extractFarmerIntentOffline(transcript, previousState);

    // If GROQ_API_KEY is configured in the environment, try using Groq for deeper understanding
    if (process.env.GROQ_API_KEY && transcript.trim().length > 3) {
      try {
        const Groq = (await import('groq-sdk')).default;
        const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
        const completion = await groq.chat.completions.create({
          model: 'llama-3.3-70b-versatile',
          response_format: { type: 'json_object' },
          messages: [
            {
              role: 'system',
              content: `You are an Indian agricultural voice assistant extracting structured harvest parameters from Hindi, Gujarati, English, or mixed farmer speech.
Output valid JSON only with keys:
- cropName: name of the crop in English, Hindi, or Gujarati (e.g. "banana", "okra", "wheat", "strawberry", "tomato", "onion", "potato", etc.) or null
- cropKey: normalized lowercase single-word key (e.g. "banana", "okra", "wheat", "strawberry") or null
- quantityQuintals: number or null
- localOfferPerQuintal: number or null
- cashDeadlineDays: number (0 for today, 1 for tomorrow, 2 for 2 days, etc.) or null`,
            },
            {
              role: 'user',
              content: transcript,
            },
          ],
          temperature: 0.1,
        });

        const groqParsed = JSON.parse(completion.choices[0]?.message?.content || '{}');
        const detectedName = groqParsed.cropName || groqParsed.cropKey;
        if (detectedName) {
          const directMatch = identifyCropFromTranscript(detectedName) || CROP_MARKET_DATABASE[detectedName.toLowerCase()];
          if (directMatch) {
            extraction.detectedCropKey = directMatch.cropKey;
            extraction.detectedCropName = directMatch.nameEn;
            extraction.detectedCropNameHi = directMatch.nameHi;
          } else {
            const dynamic = createDynamicCropProfile(detectedName, groqParsed.localOfferPerQuintal);
            extraction.detectedCropKey = dynamic.cropKey;
            extraction.detectedCropName = dynamic.nameEn;
            extraction.detectedCropNameHi = dynamic.nameHi;
          }
        }
        if (typeof groqParsed.quantityQuintals === 'number') {
          extraction.quantityQuintals = groqParsed.quantityQuintals;
        }
        if (typeof groqParsed.localOfferPerQuintal === 'number') {
          extraction.localOfferPerQuintal = groqParsed.localOfferPerQuintal;
        }
        if (typeof groqParsed.cashDeadlineDays === 'number') {
          extraction.cashDeadlineDays = groqParsed.cashDeadlineDays;
        }
      } catch (groqErr) {
        console.warn('Groq API call skipped, using local offline NLU engine:', groqErr);
      }
    }

    // 2. Synthesize Active State (NEVER silently replace a spoken crop with Okra)
    let cropProfile = null;
    if (extraction.detectedCropKey) {
      cropProfile = CROP_MARKET_DATABASE[extraction.detectedCropKey] || createDynamicCropProfile(extraction.detectedCropName || extraction.detectedCropKey);
    } else if (previousState?.cropKey) {
      cropProfile = CROP_MARKET_DATABASE[previousState.cropKey] || createDynamicCropProfile(previousState.cropName || previousState.cropKey);
    } else {
      // Default fallback if transcript has no crop mentioned (Round 2 Primary Case: Okra)
      cropProfile = CROP_MARKET_DATABASE.okra;
    }

    const quantity = extraction.quantityQuintals ?? previousState?.quantityQuintals ?? (cropProfile.cropKey === 'okra' ? 6 : 10);
    const localOffer =
      extraction.localOfferPerQuintal ??
      previousState?.localOfferPerQuintal ??
      cropProfile.typicalLocalTraderOffer;
    const cashDeadlineDays =
      extraction.cashDeadlineDays !== undefined
        ? extraction.cashDeadlineDays
        : previousState?.cashDeadlineDays !== undefined
        ? previousState.cashDeadlineDays
        : null;

    const cashDeadlineLabel =
      cashDeadlineDays === null || cashDeadlineDays === undefined
        ? 'Flexible (No Urgency)'
        : cashDeadlineDays === 0
        ? 'Today (Immediate Cash)'
        : cashDeadlineDays === 1
        ? 'Tomorrow (T+1)'
        : `${cashDeadlineDays} Days`;

    const cashDeadlineLabelHi =
      cashDeadlineDays === null || cashDeadlineDays === undefined
        ? 'कोई जल्दी नहीं (लचीला)'
        : cashDeadlineDays === 0
        ? 'आज ही (अति आवश्यक)'
        : cashDeadlineDays === 1
        ? 'कल तक (T+1)'
        : `${cashDeadlineDays} दिन में चलेगा`;

    const cashDeadlineLabelGu =
      cashDeadlineDays === null || cashDeadlineDays === undefined
        ? 'કોઈ ઉતાવળ નથી (સામાન્ય)'
        : cashDeadlineDays === 0
        ? 'આજે જ (તાત્કાલિક જરૂર)'
        : cashDeadlineDays === 1
        ? 'આવતીકાલે (T+1)'
        : `${cashDeadlineDays} દિવસમાં ચાલશે`;

    const farmerState: FarmerHarvestState = {
      cropKey: cropProfile.cropKey,
      cropName: cropProfile.nameEn,
      cropNameHi: cropProfile.nameHi,
      cropNameGu: cropProfile.nameGu || cropProfile.nameEn,
      quantityQuintals: quantity,
      localOfferPerQuintal: localOffer,
      cashDeadlineDays: cashDeadlineDays,
      cashDeadlineLabel,
      cashDeadlineLabelHi,
      cashDeadlineLabelGu,
      district: 'Navsari / Surat Corridor',
      rawTranscript: transcript,
    };

    // 3. Deterministic Decision Engine (Math Execution)
    const channelResults: ChannelResult[] = [];

    // Channel 1: Farmgate Local Trader (Baseline)
    channelResults.push(
      calculateChannelRealization(
        'local_trader',
        'Local Village Trader (Farmgate)',
        'गांव का लोकल व्यापारी (खेत पर)',
        'local_trader',
        {
          cropName: farmerState.cropName,
          harvestQuantityQuintals: farmerState.quantityQuintals,
          offeredPricePerQuintal: farmerState.localOfferPerQuintal,
          localOfferBaselinePerQuintal: farmerState.localOfferPerQuintal,
          shrinkagePercent: 0,
          freightCostTotal: 0,
          loadingUnloadingCost: 0,
          paymentSettlementDays: 0,
          dataSource: {
            sourceName: 'Farmgate Village Survey Benchmark',
            sourceType: 'FARMGATE_SURVEY_SAMPLE',
            isLiveFeed: false,
            statusLabel: 'Sample Baseline (Not Live Feed)',
            statusLabelHi: 'खेत सर्वेक्षण नमूना (लाइव फीड नहीं)',
            statusLabelGu: 'ગામ મોડેલ સર્વે (લાઇવ ફીડ નથી)',
            referenceDate: 'Nov 2026 Model Benchmark',
            notes: 'Calculated baseline cash price offered by village aggregators in South Gujarat corridor.',
          },
        },
        farmerState.cashDeadlineDays,
        'ગામનો સ્થાનિક વેપારી (ખેતરે)'
      )
    );

    // Channels from Nearby Mandis
    cropProfile.nearbyMandis.forEach((mandi, idx) => {
      // Option A: Solo / Individual Trip
      channelResults.push(
        calculateChannelRealization(
          `mandi_solo_${idx}`,
          `${mandi.mandiName} (Solo Vehicle)`,
          `${mandi.mandiNameHi} (खुद की गाड़ी)`,
          'mandi_direct',
          {
            cropName: farmerState.cropName,
            harvestQuantityQuintals: farmerState.quantityQuintals,
            offeredPricePerQuintal: mandi.modalPricePerQuintal,
            localOfferBaselinePerQuintal: farmerState.localOfferPerQuintal,
            shrinkagePercent: mandi.transitShrinkagePercent,
            freightCostTotal: mandi.soloDedicatedFreight,
            loadingUnloadingCost: Math.round(mandi.handlingCostPerQuintal * farmerState.quantityQuintals),
            mandiCessPercent: mandi.mandiCessPercent,
            paymentSettlementDays: mandi.settlementDays,
            dataSource: {
              sourceName: 'Agmarknet APMC Modal Benchmark (Govt. of India)',
              sourceType: 'AGMARKNET_HISTORICAL_BENCHMARK',
              isLiveFeed: false,
              statusLabel: 'Benchmark Model (Not Live Feed)',
              statusLabelHi: 'एगमार्कनेट बेंचमार्क मॉडल (लाइव नहीं)',
              statusLabelGu: 'એગમાર્કનેટ મોડેલ ભાવ (લાઇવ નથી)',
              referenceDate: 'Nov 2026 APMC Model Data',
              notes: 'Illustrative modal auction price and transport freight quotes for South Gujarat APMCs.',
            },
          },
          farmerState.cashDeadlineDays,
          `${mandi.mandiNameGu || mandi.mandiNameHi} (પોતાનું વાહન)`
        )
      );

      // Option B: FPO Pooled Logistics (when available)
      if (mandi.pooledFpoFreight < mandi.soloDedicatedFreight) {
        channelResults.push(
          calculateChannelRealization(
            `mandi_fpo_${idx}`,
            `${mandi.mandiName} (FPO Shared Logistics)`,
            `${mandi.mandiNameHi} (एफपीओ सामूहिक गाड़ी)`,
            'fpo_pooled',
            {
              cropName: farmerState.cropName,
              harvestQuantityQuintals: farmerState.quantityQuintals,
              offeredPricePerQuintal: mandi.modalPricePerQuintal,
              localOfferBaselinePerQuintal: farmerState.localOfferPerQuintal,
              shrinkagePercent: mandi.transitShrinkagePercent,
              freightCostTotal: mandi.pooledFpoFreight,
              loadingUnloadingCost: Math.round(
                mandi.handlingCostPerQuintal * farmerState.quantityQuintals
              ),
              mandiCessPercent: mandi.mandiCessPercent,
              paymentSettlementDays: mandi.settlementDays,
              isFpoPooled: true,
              dataSource: {
                sourceName: 'FPO Collective Logistics & Freight Model',
                sourceType: 'FPO_LOGISTICS_MODEL',
                isLiveFeed: false,
                statusLabel: 'FPO Pooling Model (Shared)',
                statusLabelHi: 'सामूहिक परिवहन मॉडल (अनुमानित)',
                statusLabelGu: 'સહકારી વાહન વ્યવસ્થા (અંદાજિત)',
                referenceDate: 'Nov 2026 FPO Schedule',
                notes: 'Shared mini-truck logistics pooling savings when 3+ farmers consolidate produce.',
              },
            },
            farmerState.cashDeadlineDays,
            `${mandi.mandiNameGu || mandi.mandiNameHi} (FPO સહકારી વાહન)`
          )
        );
      }
    });

    // Sort channels so RECOMMENDED is top, followed by BASELINE, then others
    channelResults.sort((a, b) => {
      const score = (st: ChannelResult['status']) =>
        st === 'RECOMMENDED' ? 3 : st === 'FEASIBLE_BASELINE' ? 2 : 1;
      return score(b.status) - score(a.status);
    });

    // 4. Storage Break-Even Calculation (for dry grains / eligible crops)
    let storageBreakEven: StorageBreakEvenResult | null = null;
    if (cropProfile.wdraWarehouseOption?.isEligible) {
      const opt = cropProfile.wdraWarehouseOption;
      storageBreakEven = calculateStorageBreakEven({
        quantityQuintals: farmerState.quantityQuintals,
        currentNetFarmgatePrice: farmerState.localOfferPerQuintal,
        holdingDays: 60,
        monthlyRentPerQuintal: opt.monthlyRentPerQuintal,
        shrinkagePercent: opt.shrinkagePercent60Days,
        twoWayFreightTotal: opt.twoWayFreight,
        handlingAssayingTotal: opt.handlingAssaying,
        insuranceTotal: opt.insurance,
        eNwrPledgeLoanLtvPercent: 70,
        annualLoanInterestRatePercent: 9.0,
      });
    }

    // 5. Generate Natural Narration (Gujarati, Hindi + English)
    const recommended = channelResults.find((c) => c.status === 'RECOMMENDED');
    const deadlineViolated = channelResults.find((c) => c.status === 'REJECTED_DEADLINE');

    const voiceNarrationHi = generateVoiceNarration(
      recommended?.channelNameHi || 'खेत पर लोकल व्यापारी',
      recommended?.varianceVsBaseline || 0,
      deadlineViolated?.channelNameHi,
      Boolean(storageBreakEven),
      storageBreakEven?.breakEvenFuturePricePerQuintal
    );

    const voiceNarrationEn = generateVoiceNarrationEn(
      recommended?.channelName || 'Local Village Trader (Farmgate)',
      recommended?.varianceVsBaseline || 0,
      deadlineViolated?.channelName,
      Boolean(storageBreakEven),
      storageBreakEven?.breakEvenFuturePricePerQuintal
    );

    const voiceNarrationGu = generateVoiceNarrationGu(
      recommended?.channelNameGu || recommended?.channelNameHi || 'ગામનો સ્થાનિક વેપારી (ખેતરે)',
      recommended?.varianceVsBaseline || 0,
      deadlineViolated?.channelNameGu || deadlineViolated?.channelNameHi,
      Boolean(storageBreakEven),
      storageBreakEven?.breakEvenFuturePricePerQuintal
    );

    const voiceNarration =
      lang === 'gu' ? voiceNarrationGu : lang === 'en' ? voiceNarrationEn : voiceNarrationHi;

    // 6. Formal Google A2UI Declarative Protocol Message Stream
    const a2uiComponents: A2UIComponentNode[] = [
      {
        id: 'node-harvest-summary',
        component: 'HarvestSummaryCard',
        properties: { farmerState, activeLanguage: lang },
      },
      {
        id: 'node-agent-narration',
        component: 'AgentDialogueBubble',
        properties: {
          speechText: voiceNarration,
          isSpeaking: false,
        },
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
        properties: {
          isListening: false,
          hasActiveHarvest: true,
        },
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
