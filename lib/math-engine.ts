/**
 * Deterministic Financial Math Engine for Agricultural Selling Decisions
 * Based on empirical NSO 77th Round SAS & NABCONS 2022 Post-Harvest Loss data.
 */

import {
  DataSourceInfo,
  ExpenseItem,
  ChannelCalculationInput,
  ChannelResult,
} from './math-types';

export * from './math-types';
export * from './math-storage';

export function calculateChannelRealization(
  channelInputOrId: ChannelCalculationInput | string,
  farmerMaxPaymentDaysOrName?: number | null | string,
  channelNameHiParam?: string,
  channelTypeParam?: string,
  inputParam?: ChannelCalculationInput,
  farmerMaxPaymentDaysParam?: number | null,
  channelNameGuParam?: string
): ChannelResult {
  // Support both object-based and positional arguments
  let input: ChannelCalculationInput;
  let farmerMaxPaymentDays: number | null = null;
  let channelNameGu: string | undefined = undefined;

  if (typeof channelInputOrId === 'object') {
    input = channelInputOrId;
    farmerMaxPaymentDays = typeof farmerMaxPaymentDaysOrName === 'number' ? farmerMaxPaymentDaysOrName : null;
    channelNameGu = typeof channelNameHiParam === 'string' ? channelNameHiParam : undefined;
  } else {
    input = {
      ...(inputParam || {}),
      channelName: typeof farmerMaxPaymentDaysOrName === 'string' ? farmerMaxPaymentDaysOrName : '',
      channelNameHi: channelNameHiParam || '',
      channelNameGu: channelNameGuParam || '',
      channelType: channelTypeParam || 'local_trader',
    };
    farmerMaxPaymentDays = farmerMaxPaymentDaysParam ?? null;
    channelNameGu = channelNameGuParam;
  }

  const quantity = input.harvestQuantityQuintals ?? input.quantityQuintals ?? 6;
  const offeredPrice = input.offeredPricePerQuintal ?? input.grossMandiRate ?? 2550;
  const localBaseline = input.localOfferBaselinePerQuintal ?? input.traderOfferPerQuintal ?? 2550;
  const baselineNetRealization = quantity * localBaseline;

  const shrinkagePct = input.shrinkagePercent ?? 0.5;
  const acceptedQuantityQuintals = Math.round(quantity * (1 - shrinkagePct / 100) * 100) / 100;
  const grossRealization = Math.round(acceptedQuantityQuintals * offeredPrice);

  const freight = input.customFreightTotal ?? input.freightCostTotal ?? 250;
  const mandiCess = Math.round(grossRealization * ((input.mandiCessPercent ?? 0) / 100));
  const loading = Math.round((input.loadingUnloadingCost ?? (input.loadingUnloadingPerQuintal ?? 0)) * quantity);
  const totalExpenses = freight + mandiCess + loading;

  const netRealization = grossRealization - totalExpenses;
  const netPricePerQuintal = Math.round((netRealization / quantity) * 100) / 100;
  const varianceVsBaseline = netRealization - baselineNetRealization;

  const settlementDays = input.paymentSettlementDays ?? 0;
  const isViableUnderDeadline =
    farmerMaxPaymentDays === null || farmerMaxPaymentDays === undefined
      ? true
      : settlementDays <= farmerMaxPaymentDays;

  const expenses: ExpenseItem[] = [
    { id: 'freight', name: 'Transport / Freight', nameHi: 'गाड़ी भाड़ा', amount: freight, category: 'freight' },
    { id: 'mandi_cess', name: 'Mandi Cess / Market Fee', nameHi: 'मंडी उपकर', amount: mandiCess, category: 'market_fee' },
    { id: 'loading', name: 'Loading / Unloading (Hamali)', nameHi: 'हमाली / पल्लेदारी', amount: loading, category: 'handling' },
  ];

  let status: ChannelResult['status'] = 'FEASIBLE_BASELINE';
  let statusReason = '';
  let statusReasonHi = '';
  let statusReasonGu = '';

  const chType = input.channelType || 'local_trader';

  if (chType === 'local_trader') {
    status = 'FEASIBLE_BASELINE';
    statusReason = 'Immediate same-day cash baseline at farmgate. Trader absorbs all transit and handling.';
    statusReasonHi = 'खेत पर तुरंत नकद भुगतान का आधार। गाड़ी और मंडी का कोई खर्च नहीं।';
    statusReasonGu = 'ખેતર પર જ તાત્કાલિક રોકડ ચૂકવણી. વાહન કે મંડીનો કોઈ ખર્ચ નહીં.';
  } else if (!isViableUnderDeadline) {
    status = 'REJECTED_DEADLINE';
    statusReason = `Payment takes ${settlementDays} day(s), but you strictly need cash in ${farmerMaxPaymentDays} day(s).`;
    statusReasonHi = `भुगतान में ${settlementDays} दिन लगेंगे, जबकि आपको ${farmerMaxPaymentDays} दिन में नकद चाहिए।`;
    statusReasonGu = `ચૂકવણીમાં ${settlementDays} દિવસ થશે, જ્યારે તમારે ${farmerMaxPaymentDays} દિવસમાં રોકડ જોઈએ છે.`;
  } else if (varianceVsBaseline < 0) {
    status = 'REJECTED_FINANCIAL_LOSS';
    statusReason = `Transport and market deductions cause a net loss of ₹${Math.abs(varianceVsBaseline).toLocaleString('en-IN')}`;
    statusReasonHi = `भाड़ा और खर्च कटने के बाद खेत पर बेचने से ₹${Math.abs(varianceVsBaseline).toLocaleString('en-IN')} का नुकसान है।`;
    statusReasonGu = `ભાડું અને ખર્ચ કપાતા ₹${Math.abs(varianceVsBaseline).toLocaleString('gu-IN')} ની ખોટ જાય છે.`;
  } else {
    status = 'RECOMMENDED';
    statusReason = `Calculated net gain of +₹${varianceVsBaseline.toLocaleString('en-IN')} after transport & market deductions.`;
    statusReasonHi = `सारे खर्च काटने के बाद +₹${varianceVsBaseline.toLocaleString('en-IN')} का शुद्ध लाभ।`;
    statusReasonGu = `તમામ ખર્ચ બાદ કર્યા પછી +₹${varianceVsBaseline.toLocaleString('gu-IN')} નો ચોખ્ખો વધારાનો નફો.`;
  }

  const paymentSettlementLabel = settlementDays === 0 ? 'Same Day' : settlementDays === 1 ? 'Next Day (T+1)' : `${settlementDays} Days`;
  const paymentSettlementLabelHi = settlementDays === 0 ? 'उसी दिन (तुरंत नकद)' : `${settlementDays} दिन में भुगतान`;
  const paymentSettlementLabelGu = settlementDays === 0 ? 'આજે જ (તાત્કાલિક રોકડ)' : `${settlementDays} દિવસમાં ચૂકવણી`;

  return {
    channelId: input.channelName?.toLowerCase().replace(/\s+/g, '_') || 'channel',
    channelName: input.channelName || 'Mandi',
    channelNameHi: input.channelNameHi || 'मंडी',
    channelNameGu: channelNameGu || input.channelNameGu || input.channelName,
    channelType: chType,
    grossRealization,
    grossMandiRate: offeredPrice,
    transportCostTotal: freight,
    mandiCessTotal: mandiCess,
    loadingUnloadingTotal: loading,
    acceptedQuantityQuintals,
    totalExpenses,
    netRealization,
    netPricePerQuintal,
    varianceVsBaseline,
    paymentSettlementDays: settlementDays,
    paymentSettlementLabel,
    paymentSettlementLabelHi,
    paymentSettlementLabelGu,
    isViableUnderDeadline,
    status,
    statusReason,
    statusReasonHi,
    statusReasonGu,
    expenses,
    dataSource: input.dataSource,
  };
}
