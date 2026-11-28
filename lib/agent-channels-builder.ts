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
import { FarmerHarvestState } from '@/lib/agent-state';

export function buildChannelResultsAndNarration(
  farmerState: FarmerHarvestState,
  cropProfile: any,
  lang: string
): {
  channelResults: ChannelResult[];
  storageBreakEven: StorageBreakEvenResult | null;
  voiceNarration: string;
  voiceNarrationHi: string;
  voiceNarrationEn: string;
  voiceNarrationGu: string;
} {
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

  // Channels 2+: APMC Mandis from Database
  cropProfile.nearbyMandis.forEach((mandi: any) => {
    channelResults.push(
      calculateChannelRealization(
        {
          channelType: 'apmc_mandi',
          channelName: mandi.mandiName,
          channelNameHi: mandi.mandiNameHi,
          channelNameGu: mandi.mandiNameGu,
          distanceKm: mandi.distanceKm,
          grossMandiRate: mandi.modalPricePerQuintal,
          vehicleType: mandi.typicalVehicle,
          paymentSettlementDays: mandi.typicalSettlementDays,
          paymentReliabilityScore: mandi.reliabilityScore,
          quantityQuintals: farmerState.quantityQuintals,
          traderOfferPerQuintal: farmerState.localOfferPerQuintal,
          mandiCessPercent: mandi.cessPercent,
          loadingUnloadingPerQuintal: mandi.loadingUnloadingPerQuintal,
          dataFreshness: mandi.dataFreshness,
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
            paymentSettlementDays: mandi.typicalSettlementDays + 1,
            paymentReliabilityScore: 9,
            quantityQuintals: farmerState.quantityQuintals,
            traderOfferPerQuintal: farmerState.localOfferPerQuintal,
            mandiCessPercent: mandi.cessPercent,
            loadingUnloadingPerQuintal: mandi.loadingUnloadingPerQuintal * 0.7,
            customFreightTotal: Math.round(mandi.distanceKm * 5 * 0.55),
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

  return {
    channelResults,
    storageBreakEven,
    voiceNarration,
    voiceNarrationHi,
    voiceNarrationEn,
    voiceNarrationGu,
  };
}
