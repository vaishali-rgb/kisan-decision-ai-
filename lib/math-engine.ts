/**
 * Deterministic Financial Math Engine for Agricultural Selling Decisions
 * 
 * CORE PRINCIPLE: LLMs orchestrate dialogue, deterministic software does the math.
 * Never let AI hallucinate rupees or deductions.
 * 
 * Based on empirical NSO 77th Round SAS & NABCONS 2022 Post-Harvest Loss data.
 */

export interface DataSourceInfo {
  sourceName: string;
  sourceType: 'AGMARKNET_HISTORICAL_BENCHMARK' | 'FARMGATE_SURVEY_SAMPLE' | 'FPO_LOGISTICS_MODEL' | 'WDRA_REGISTRY_MODEL';
  isLiveFeed: false; // Explicitly never claim sample data is live
  statusLabel: string;
  statusLabelHi: string;
  statusLabelGu: string;
  referenceDate: string;
  notes: string;
}

export interface ExpenseItem {
  id: string;
  name: string;
  nameHi: string;
  nameGu?: string;
  amount: number; // in Rupees
  rateDescription?: string;
  category: 'freight' | 'market_fee' | 'handling' | 'deduction' | 'storage_finance';
}

export interface ChannelCalculationInput {
  cropName: string;
  harvestQuantityQuintals: number;
  offeredPricePerQuintal: number;
  localOfferBaselinePerQuintal: number;
  shrinkagePercent: number; // Moisture refraction or transport loss %
  freightCostTotal: number;
  loadingUnloadingCost: number;
  mandiCessPercent?: number; // e.g. 1.0%
  commissionFarmerPercent?: number; // Where farmer-borne, else 0%
  assayingWeighingFeeTotal?: number;
  paymentSettlementDays: number; // 0 = same day, 1 = T+1, etc.
  isFpoPooled?: boolean;
  fpoMemberSavings?: number;
  dataSource?: DataSourceInfo;
}

export interface ChannelResult {
  channelId: string;
  channelName: string;
  channelNameHi: string;
  channelNameGu?: string;
  channelType: 'local_trader' | 'mandi_direct' | 'fpo_pooled' | 'wdra_warehouse';
  grossRealization: number;
  acceptedQuantityQuintals: number;
  totalExpenses: number;
  netRealization: number;
  netPricePerQuintal: number;
  varianceVsBaseline: number; // Net gain or loss compared to local farmgate trader
  paymentSettlementDays: number;
  paymentSettlementLabel: string;
  paymentSettlementLabelHi: string;
  paymentSettlementLabelGu?: string;
  isViableUnderDeadline: boolean;
  status: 'RECOMMENDED' | 'FEASIBLE_BASELINE' | 'REJECTED_DEADLINE' | 'REJECTED_FINANCIAL_LOSS' | 'STORAGE_ALTERNATIVE';
  statusReason: string;
  statusReasonHi: string;
  statusReasonGu?: string;
  expenses: ExpenseItem[];
  dataSource?: DataSourceInfo;
}

export interface StorageBreakEvenInput {
  quantityQuintals: number;
  currentNetFarmgatePrice: number; // Current baseline net/quintal
  holdingDays: number; // e.g. 60 days
  monthlyRentPerQuintal: number; // e.g. ₹15/q/mo
  shrinkagePercent: number; // e.g. 2.0%
  twoWayFreightTotal: number; // e.g. ₹1,200
  handlingAssayingTotal: number; // e.g. ₹450
  insuranceTotal: number; // e.g. ₹150
  eNwrPledgeLoanLtvPercent: number; // e.g. 70% LTV advance
  annualLoanInterestRatePercent: number; // e.g. 9.0% p.a.
}

export interface StorageBreakEvenResult {
  holdingDays: number;
  initialQuantity: number;
  expectedFinalQuantity: number;
  totalStorageAndFinanceCost: number;
  breakEvenFuturePricePerQuintal: number;
  baselineImmediateSaleProceeds: number;
  costBreakdown: ExpenseItem[];
  scenarios: {
    futurePrice: number;
    grossValue: number;
    netRealization: number;
    gainLossVsImmediate: number;
  }[];
}

/**
 * 1. Master Net Realization Equation:
 * Net Realization = [ Q_accepted * P_buyer ] - Sum(Marketing & Physical Expenses)
 */
export function calculateChannelRealization(
  channelId: string,
  channelName: string,
  channelNameHi: string,
  channelType: 'local_trader' | 'mandi_direct' | 'fpo_pooled' | 'wdra_warehouse',
  input: ChannelCalculationInput,
  farmerMaxPaymentDays?: number | null,
  channelNameGu?: string
): ChannelResult {
  const {
    harvestQuantityQuintals,
    offeredPricePerQuintal,
    localOfferBaselinePerQuintal,
    shrinkagePercent,
    freightCostTotal,
    loadingUnloadingCost,
    mandiCessPercent = 0,
    commissionFarmerPercent = 0,
    assayingWeighingFeeTotal = 0,
    paymentSettlementDays,
    dataSource,
  } = input;

  // Calculate accepted quantity after physical transit shrinkage / assay refraction
  const acceptedQuantityQuintals = Math.round(
    harvestQuantityQuintals * (1 - shrinkagePercent / 100) * 100
  ) / 100;

  const grossRealization = Math.round(acceptedQuantityQuintals * offeredPricePerQuintal);

  // Itemized expenses
  const expenses: ExpenseItem[] = [];

  if (freightCostTotal > 0) {
    expenses.push({
      id: 'freight',
      name: 'Transportation & Freight',
      nameHi: 'गाड़ी भाड़ा (परिवहन)',
      nameGu: 'વાહન ભાડું (પરિવહન)',
      amount: Math.round(freightCostTotal),
      rateDescription: input.isFpoPooled ? 'Shared FPO mini-truck' : 'Dedicated vehicle hire',
      category: 'freight',
    });
  }

  if (loadingUnloadingCost > 0) {
    expenses.push({
      id: 'handling',
      name: 'Loading & Unloading Hamali',
      nameHi: 'हमाली व उतराई खर्च',
      nameGu: 'હમાલી અને ઉતરાઈ ખર્ચ',
      amount: Math.round(loadingUnloadingCost),
      category: 'handling',
    });
  }

  if (mandiCessPercent > 0) {
    const cessAmount = Math.round((grossRealization * mandiCessPercent) / 100);
    expenses.push({
      id: 'mandi_cess',
      name: `Mandi Cess (${mandiCessPercent}%)`,
      nameHi: `मंडी शुल्क (${mandiCessPercent}%)`,
      nameGu: `મંડી સેસ / શુલ્ક (${mandiCessPercent}%)`,
      amount: cessAmount,
      category: 'market_fee',
    });
  }

  if (commissionFarmerPercent > 0) {
    const commAmount = Math.round((grossRealization * commissionFarmerPercent) / 100);
    expenses.push({
      id: 'commission',
      name: `Agent Commission (${commissionFarmerPercent}%)`,
      nameHi: `कमीशन / दलाली (${commissionFarmerPercent}%)`,
      nameGu: `દલાલી / કમિશન (${commissionFarmerPercent}%)`,
      amount: commAmount,
      category: 'market_fee',
    });
  }

  if (assayingWeighingFeeTotal > 0) {
    expenses.push({
      id: 'weighing',
      name: 'Weighbridge & Assaying',
      nameHi: 'तुलाई व गुणवत्ता जांच',
      nameGu: 'તોલાઈ અને ગુણવત્તા ચકાસણી',
      amount: Math.round(assayingWeighingFeeTotal),
      category: 'handling',
    });
  }

  if (shrinkagePercent > 0) {
    const lossValue = Math.round(
      (harvestQuantityQuintals - acceptedQuantityQuintals) * offeredPricePerQuintal
    );
    expenses.push({
      id: 'shrinkage',
      name: `Physical Shrinkage / Refraction (${shrinkagePercent}%)`,
      nameHi: `वजन घट / सूख (${shrinkagePercent}%)`,
      nameGu: `વજન ઘટ / સુકવણી (${shrinkagePercent}%)`,
      amount: lossValue,
      rateDescription: `${(harvestQuantityQuintals - acceptedQuantityQuintals).toFixed(2)} quintals`,
      category: 'deduction',
    });
  }

  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
  const netRealization = grossRealization - totalExpenses;
  const netPricePerQuintal = Math.round((netRealization / harvestQuantityQuintals) * 100) / 100;

  // Baseline calculation (Farmgate sale with zero deductions)
  const baselineGross = harvestQuantityQuintals * localOfferBaselinePerQuintal;
  const varianceVsBaseline = netRealization - baselineGross;

  // Deadline viability check (flexible if no urgency stated; strict if farmer specified deadline)
  const isViableUnderDeadline =
    farmerMaxPaymentDays === undefined || farmerMaxPaymentDays === null
      ? true
      : paymentSettlementDays <= farmerMaxPaymentDays;

  // Determine status
  let status: ChannelResult['status'] = 'FEASIBLE_BASELINE';
  let statusReason = '';
  let statusReasonHi = '';
  let statusReasonGu = '';

  if (channelType === 'local_trader') {
    status = 'FEASIBLE_BASELINE';
    statusReason = 'Immediate same-day cash baseline at farmgate. Trader absorbs all transit and handling.';
    statusReasonHi = 'खेत पर तुरंत नकद भुगतान का आधार। गाड़ी और मंडी का कोई खर्च नहीं।';
    statusReasonGu = 'ખેતર પર જ તાત્કાલિક રોકડ ચૂકવણી. વાહન કે મંડીનો કોઈ ખર્ચ નહીં.';
  } else if (!isViableUnderDeadline) {
    status = 'REJECTED_DEADLINE';
    statusReason = `Payment takes ${paymentSettlementDays} day(s), but you strictly need cash in ${farmerMaxPaymentDays} day(s). Higher nominal price cannot offset urgent liquidity distress.`;
    statusReasonHi = `भुगतान में ${paymentSettlementDays} दिन लगेंगे, जबकि आपको ${farmerMaxPaymentDays} दिन में नकद चाहिए। देर से मिलने वाला पैसा आपकी ज़रूरत पूरी नहीं कर सकता।`;
    statusReasonGu = `ચૂકવણીમાં ${paymentSettlementDays} દિવસ થશે, જ્યારે તમારે ${farmerMaxPaymentDays} દિવસમાં રોકડ જોઈએ છે. મોડા મળતા નાણાં તમારી જરૂરિયાત પૂરી નહીં કરી શકે.`;
  } else if (varianceVsBaseline < 0) {
    status = 'REJECTED_FINANCIAL_LOSS';
    statusReason = `Despite a higher quoted price, transport and market deductions cause a net loss of ₹${Math.abs(varianceVsBaseline).toLocaleString('en-IN')} compared to selling locally.`;
    statusReasonHi = `मंडी का भाव ऊंचा दिखने के बावजूद भाड़ा और खर्च कटने के बाद खेत पर बेचने से ₹${Math.abs(varianceVsBaseline).toLocaleString('en-IN')} का नुकसान है।`;
    statusReasonGu = `મંડીનો ભાવ ઊંચો હોવા છતાં ભાડું અને ખર્ચ કપાતા સ્થાનિક વેચવા કરતાં ₹${Math.abs(varianceVsBaseline).toLocaleString('gu-IN')} ની ખોટ જાય છે.`;
  } else {
    status = 'RECOMMENDED';
    statusReason = `Calculated net gain of +₹${varianceVsBaseline.toLocaleString('en-IN')} after transport & market deductions (Benchmark Model).`;
    statusReasonHi = `सारे अनुमानित खर्च काटने के बाद +₹${varianceVsBaseline.toLocaleString('en-IN')} का शुद्ध लाभ (मॉडल बेंचमार्क आधार)।`;
    statusReasonGu = `તમામ અંદાજિત ખર્ચ બાદ કર્યા પછી +₹${varianceVsBaseline.toLocaleString('gu-IN')} નો ચોખ્ખો વધારાનો નફો (મોડેલ બેંચમાર્ક આધાર).`;
  }

  const paymentSettlementLabel =
    paymentSettlementDays === 0
      ? 'Same Day (Immediate Cash)'
      : paymentSettlementDays === 1
      ? 'Next Day (T+1 Bank Transfer)'
      : `${paymentSettlementDays} Days (Delayed Clearance)`;

  const paymentSettlementLabelHi =
    paymentSettlementDays === 0
      ? 'उसी दिन (तुरंत नकद)'
      : paymentSettlementDays === 1
      ? 'अगले दिन (T+1 बैंक खाता)'
      : `${paymentSettlementDays} दिन में भुगतान`;

  const paymentSettlementLabelGu =
    paymentSettlementDays === 0
      ? 'આજે જ (તાત્કાલિક રોકડ)'
      : paymentSettlementDays === 1
      ? 'આવતીકાલે (T+1 બેંક ખાતામાં)'
      : `${paymentSettlementDays} દિવસમાં ચૂકવણી`;

  return {
    channelId,
    channelName,
    channelNameHi,
    channelNameGu: channelNameGu || channelName,
    channelType,
    grossRealization,
    acceptedQuantityQuintals,
    totalExpenses,
    netRealization,
    netPricePerQuintal,
    varianceVsBaseline,
    paymentSettlementDays,
    paymentSettlementLabel,
    paymentSettlementLabelHi,
    paymentSettlementLabelGu,
    isViableUnderDeadline,
    status,
    statusReason,
    statusReasonHi,
    statusReasonGu,
    expenses,
    dataSource,
  };
}

/**
 * 2. WDRA Warehouse Storage & eNWR Break-Even Calculator
 * Computes exact future price required to break even after storage rent, shrinkage, and pledge interest.
 */
export function calculateStorageBreakEven(input: StorageBreakEvenInput): StorageBreakEvenResult {
  const {
    quantityQuintals,
    currentNetFarmgatePrice,
    holdingDays,
    monthlyRentPerQuintal,
    shrinkagePercent,
    twoWayFreightTotal,
    handlingAssayingTotal,
    insuranceTotal,
    eNwrPledgeLoanLtvPercent,
    annualLoanInterestRatePercent,
  } = input;

  const baselineImmediateSaleProceeds = quantityQuintals * currentNetFarmgatePrice;
  const expectedFinalQuantity = Math.round(
    quantityQuintals * (1 - shrinkagePercent / 100) * 100
  ) / 100;

  // Storage rent for N days
  const months = holdingDays / 30;
  const storageRentTotal = Math.round(quantityQuintals * monthlyRentPerQuintal * months);

  // Pledge loan calculation (70% LTV of baseline produce value)
  const pledgeLoanPrincipal = (baselineImmediateSaleProceeds * eNwrPledgeLoanLtvPercent) / 100;
  const dailyInterestRate = (annualLoanInterestRatePercent / 100) / 365;
  const pledgeInterestTotal = Math.round(pledgeLoanPrincipal * dailyInterestRate * holdingDays);

  const costBreakdown: ExpenseItem[] = [
    {
      id: 'warehouse_rent',
      name: `WDRA Storage Rent (${holdingDays} days @ ₹${monthlyRentPerQuintal}/q/mo)`,
      nameHi: `वेयरहाउस किराया (${holdingDays} दिन)`,
      amount: storageRentTotal,
      category: 'storage_finance',
    },
    {
      id: 'two_way_freight',
      name: 'Two-Way Transport & Loading',
      nameHi: 'वेयरहाउस तक व मंडी तक ढुलाई',
      amount: twoWayFreightTotal,
      category: 'freight',
    },
    {
      id: 'handling_assaying',
      name: 'Assaying, Weighing & eNWR Generation',
      nameHi: 'गुणवत्ता जांच व ई-एनडब्ल्यूआर शुल्क',
      amount: handlingAssayingTotal,
      category: 'handling',
    },
    {
      id: 'insurance',
      name: 'Fire & Theft Warehouse Insurance',
      nameHi: 'गोदाम बीमा शुल्क',
      amount: insuranceTotal,
      category: 'storage_finance',
    },
    {
      id: 'pledge_interest',
      name: `eNWR Pledge Loan Interest (${annualLoanInterestRatePercent}% p.a. on 70% advance)`,
      nameHi: `गिरवी लोन ब्याज (${annualLoanInterestRatePercent}% दर)`,
      amount: pledgeInterestTotal,
      category: 'storage_finance',
    },
  ];

  const totalStorageAndFinanceCost = costBreakdown.reduce((sum, item) => sum + item.amount, 0);

  // Break-even future price equation:
  // Q_final * P_future - TotalExpenses = BaselineSaleProceeds
  // P_future = (BaselineSaleProceeds + TotalExpenses) / Q_final
  const breakEvenFuturePricePerQuintal = Math.round(
    ((baselineImmediateSaleProceeds + totalStorageAndFinanceCost) / expectedFinalQuantity) * 100
  ) / 100;

  // Scenario modeling for Day N
  const testPrices = [
    Math.round(breakEvenFuturePricePerQuintal * 0.95),
    breakEvenFuturePricePerQuintal,
    Math.round(breakEvenFuturePricePerQuintal * 1.05),
    Math.round(breakEvenFuturePricePerQuintal * 1.12),
  ];

  const scenarios = testPrices.map((futurePrice) => {
    const grossValue = Math.round(expectedFinalQuantity * futurePrice);
    const netRealization = grossValue - totalStorageAndFinanceCost;
    const gainLossVsImmediate = netRealization - baselineImmediateSaleProceeds;
    return {
      futurePrice,
      grossValue,
      netRealization,
      gainLossVsImmediate,
    };
  });

  return {
    holdingDays,
    initialQuantity: quantityQuintals,
    expectedFinalQuantity,
    totalStorageAndFinanceCost,
    breakEvenFuturePricePerQuintal,
    baselineImmediateSaleProceeds,
    costBreakdown,
    scenarios,
  };
}
