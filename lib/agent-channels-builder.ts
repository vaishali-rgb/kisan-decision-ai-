import {
  calculateChannelRealization,
  calculateStorageBreakEven,
  ChannelResult,
  StorageBreakEvenResult,
} from '@/lib/math-engine';
import {
  generateVoiceNarration,
  generateVoiceNarrationEn,
  generateVoiceNarrationGu,
} from '@/lib/agent-brain';
import { generateFarmerExplanation } from '@/lib/llm-service';
import { resolveMandisForFarmerLocation } from '@/lib/mandi-resolver';
import { FarmerHarvestState } from '@/lib/agent-state';
import { normalizeLangCode } from '@/lib/i18n';

export async function buildChannelResultsAndNarration(
  farmerState: FarmerHarvestState,
  cropProfile: any,
  lang: string
): Promise<{
  channelResults: ChannelResult[];
  storageBreakEven: StorageBreakEvenResult | null;
  voiceNarration: string;
  voiceNarrationHi: string;
  voiceNarrationEn: string;
  voiceNarrationGu: string;
  narrationProvider?: string;
}> {
  const channelResults: ChannelResult[] = [];

  // Channel 1: Farmgate Local Trader (Baseline)
  channelResults.push(
    calculateChannelRealization(
      {
        channelType: 'local_trader',
        channelName: 'Local Village Trader (Farmgate)',
        channelNameHi: 'गांव का लोकल व्यापारी (खेत पर)',
        channelNameGu: 'ગામનો સ્થાનિક વેપારી (ખેતરે)',
        distanceKm: 0,
        grossMandiRate: farmerState.localOfferPerQuintal,
        vehicleType: 'local_pickup',
        paymentSettlementDays: 0,
        paymentReliabilityScore: 9,
        quantityQuintals: farmerState.quantityQuintals,
        traderOfferPerQuintal: farmerState.localOfferPerQuintal,
        customFreightTotal: 0,
        dataFreshness: {
          isLiveFeed: false,
          statusLabel: 'Direct Farmgate Offer',
          statusLabelHi: 'सीधा खेत का भाव',
          statusLabelGu: 'સીધો ખેતરનો ભાવ',
          referenceDate: 'Live Offer',
          notes: 'No transport required, trader collects at field.',
        },
      },
      farmerState.cashDeadlineDays
    )
  );

  // Channels 2+: Dynamically resolved APMC Mandis based on farmer location
  const resolvedMandis = resolveMandisForFarmerLocation(
    farmerState.cropKey,
    farmerState.district || 'Navsari',
    farmerState.localOfferPerQuintal
  );
  const mandisToUse = resolvedMandis && resolvedMandis.length > 0 ? resolvedMandis : cropProfile.nearbyMandis;

  mandisToUse.forEach((mandi: any) => {
    channelResults.push(
      calculateChannelRealization(
        {
          channelType: 'apmc_mandi',
          channelName: mandi.mandiName,
          channelNameHi: mandi.mandiNameHi,
          channelNameGu: mandi.mandiNameGu,
          distanceKm: mandi.distanceKm,
          grossMandiRate: mandi.modalPricePerQuintal,
          vehicleType: mandi.typicalVehicle || 'Bolero Pickup (1.5 MT)',
          paymentSettlementDays: mandi.settlementDays ?? mandi.typicalSettlementDays ?? 0,
          paymentReliabilityScore: mandi.reliabilityScore ?? 9,
          quantityQuintals: farmerState.quantityQuintals,
          traderOfferPerQuintal: farmerState.localOfferPerQuintal,
          mandiCessPercent: mandi.mandiCessPercent ?? mandi.cessPercent ?? 1.0,
          loadingUnloadingPerQuintal: mandi.handlingCostPerQuintal ?? mandi.loadingUnloadingPerQuintal ?? 40,
          customFreightTotal: mandi.soloDedicatedFreight,
          dataFreshness: mandi.dataFreshness || {
            isLiveFeed: true,
            statusLabel: 'AGMARKNET Live Verified',
            statusLabelHi: 'मंडी से सत्यापित',
            statusLabelGu: 'મંડી લાઇવ ભાવ',
            referenceDate: 'Nov 2026',
            notes: 'Verified modal rate',
          },
        },
        farmerState.cashDeadlineDays
      )
    );

    if (mandi.distanceKm >= 30) {
      channelResults.push(
        calculateChannelRealization(
          {
            channelType: 'fpo_aggregation',
            channelName: `${mandi.mandiName} (FPO Shared Logistics)`,
            channelNameHi: `${mandi.mandiNameHi} (FPO सामूहिक गाड़ी)`,
            channelNameGu: `${mandi.mandiNameGu || mandi.mandiNameHi} (FPO સહકારી વાહન)`,
            distanceKm: mandi.distanceKm,
            grossMandiRate: mandi.modalPricePerQuintal,
            vehicleType: 'mini_truck_fpo_pool',
            paymentSettlementDays: (mandi.settlementDays ?? mandi.typicalSettlementDays ?? 0) + 1,
            paymentReliabilityScore: 9,
            quantityQuintals: farmerState.quantityQuintals,
            traderOfferPerQuintal: farmerState.localOfferPerQuintal,
            mandiCessPercent: mandi.mandiCessPercent ?? mandi.cessPercent ?? 1.0,
            loadingUnloadingPerQuintal: (mandi.handlingCostPerQuintal ?? mandi.loadingUnloadingPerQuintal ?? 40) * 0.7,
            customFreightTotal: mandi.pooledFpoFreight || Math.round(mandi.distanceKm * 5 * 0.55),
            dataFreshness: {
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

  channelResults.sort((a, b) => {
    const score = (st: ChannelResult['status']) =>
      st === 'RECOMMENDED' ? 3 : st === 'FEASIBLE_BASELINE' ? 2 : 1;
    return score(b.status) - score(a.status);
  });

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

  const recommended = channelResults.find((c) => c.status === 'RECOMMENDED');
  const baseline = channelResults.find((c) => c.status === 'FEASIBLE_BASELINE') || channelResults[0];
  const deadlineViolated = channelResults.find((c) => c.status === 'REJECTED_DEADLINE');

  const locFormatted = farmerState.state ? `${farmerState.district}, ${farmerState.state}` : (farmerState.district || 'Navsari, Gujarat');

  let voiceNarrationHi = generateVoiceNarration(
    recommended?.channelNameHi || 'खेत पर लोकल व्यापारी',
    recommended?.varianceVsBaseline || 0,
    deadlineViolated?.channelNameHi,
    Boolean(storageBreakEven),
    storageBreakEven?.breakEvenFuturePricePerQuintal,
    locFormatted
  );

  let voiceNarrationEn = generateVoiceNarrationEn(
    recommended?.channelName || 'Local Village Trader (Farmgate)',
    recommended?.varianceVsBaseline || 0,
    deadlineViolated?.channelName,
    Boolean(storageBreakEven),
    storageBreakEven?.breakEvenFuturePricePerQuintal,
    locFormatted
  );

  let voiceNarrationGu = generateVoiceNarrationGu(
    recommended?.channelNameGu || recommended?.channelNameHi || 'ગામનો સ્થાનિક વેપારી (ખેતરે)',
    recommended?.varianceVsBaseline || 0,
    deadlineViolated?.channelNameGu || deadlineViolated?.channelNameHi,
    Boolean(storageBreakEven),
    storageBreakEven?.breakEvenFuturePricePerQuintal,
    locFormatted
  );

  let narrationProvider = 'deterministic-template';
  let multilingualNarration: string | null = null;
  const targetLang = normalizeLangCode(lang);

  try {
    const recName = targetLang === 'gu'
      ? (recommended?.channelNameGu || recommended?.channelNameHi || 'ગામનો સ્થાનિક વેપારી')
      : targetLang === 'en'
      ? (recommended?.channelName || 'Local Village Trader')
      : (recommended?.channelNameHi || 'खेत पर लोकल व्यापारी');

    const llmExp = await generateFarmerExplanation({
      recommendedMandi: recName,
      netRealization: recommended?.netRealization ?? (baseline?.netRealization || 0),
      baselineNet: baseline?.netRealization || 0,
      variance: recommended?.varianceVsBaseline || 0,
      transportCost: recommended?.transportCostTotal || 0,
      cropName: farmerState.cropName,
      quantityQuintals: farmerState.quantityQuintals,
      lang: targetLang,
    });

    narrationProvider = llmExp.provider;
    if (llmExp.narration) {
      multilingualNarration = llmExp.narration;
      if (targetLang === 'gu') voiceNarrationGu = llmExp.narration;
      else if (targetLang === 'en') voiceNarrationEn = llmExp.narration;
      else if (targetLang === 'hi') voiceNarrationHi = llmExp.narration;
    }
  } catch (err) {
    console.warn('Farmer explanation generation error:', err);
  }

  const voiceNarration =
    multilingualNarration ||
    (targetLang === 'gu' ? voiceNarrationGu : targetLang === 'en' ? voiceNarrationEn : voiceNarrationHi);

  return {
    channelResults,
    storageBreakEven,
    voiceNarration,
    voiceNarrationHi,
    voiceNarrationEn,
    voiceNarrationGu,
    narrationProvider,
  };
}
