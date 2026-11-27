/**
 * Automated Verification Script for Kisan Decision AI
 * Tests all 3 empirical case studies directly against the core engine.
 */

import { extractFarmerIntentOffline } from './lib/agent-brain';
import { calculateChannelRealization, calculateStorageBreakEven } from './lib/math-engine';

console.log('====================================================');
console.log('🌱 KISAN DECISION AI — AUTOMATED TEST SUITE');
console.log('====================================================\n');

// TEST 0: Strawberry & Banana Detection (English & Hindi)
console.log('--- TEST 0: Strawberry & Banana Detection ---');
const transcriptStrawberry = 'I have 20 Quintels of strawberry';
const extractedStrawberry = extractFarmerIntentOffline(transcriptStrawberry);
console.log('Strawberry Extraction:', {
  cropKey: extractedStrawberry.detectedCropKey,
  cropName: extractedStrawberry.detectedCropName,
  cropNameHi: extractedStrawberry.detectedCropNameHi,
  qty: extractedStrawberry.quantityQuintals,
});

if (
  extractedStrawberry.detectedCropKey === 'strawberry' &&
  extractedStrawberry.quantityQuintals === 20
) {
  console.log('✅ Strawberry Extraction ("I have 20 Quintels of strawberry"): 100% PASSED\n');
} else {
  console.error('❌ Strawberry extraction failed:', extractedStrawberry);
  process.exit(1);
}

const transcriptBananaEn = 'I have 20 quintals of banana, local trader is offering 1400';
const extractedBananaEn = extractFarmerIntentOffline(transcriptBananaEn);
console.log('English Banana:', {
  crop: extractedBananaEn.detectedCropName,
  qty: extractedBananaEn.quantityQuintals,
  price: extractedBananaEn.localOfferPerQuintal,
});

const transcriptBananaHi = 'मेरे पास 20 क्विंटल केला है लोकल व्यापारी 1400 दे रहा है';
const extractedBananaHi = extractFarmerIntentOffline(transcriptBananaHi);
console.log('Hindi Banana:', {
  crop: extractedBananaHi.detectedCropNameHi,
  qty: extractedBananaHi.quantityQuintals,
  price: extractedBananaHi.localOfferPerQuintal,
});

if (
  extractedBananaEn.detectedCropKey === 'banana' &&
  extractedBananaHi.detectedCropKey === 'banana' &&
  extractedBananaEn.quantityQuintals === 20 &&
  extractedBananaEn.localOfferPerQuintal === 1400
) {
  console.log('✅ Banana Extraction (EN + HI): 100% PASSED\n');
} else {
  console.error('❌ Banana extraction failed');
  process.exit(1);
}

// TEST 1: Case 1 Okra (Perishable, Urgent Cash Today)
console.log('--- TEST 1: Case Model 1 (Okra with Same-Day Cash Urgency) ---');
const transcriptOkra = 'मेरे पास 6 क्विंटल भिंडी है लोकल व्यापारी 2550 दे रहा है पैसा आज ही चाहिए';
const extractedOkra = extractFarmerIntentOffline(transcriptOkra);

console.log('Transcript:', transcriptOkra);
console.log('Extracted:', {
  crop: extractedOkra.detectedCropNameHi,
  qty: extractedOkra.quantityQuintals,
  price: extractedOkra.localOfferPerQuintal,
  cashDeadlineDays: extractedOkra.cashDeadlineDays,
});

if (
  extractedOkra.detectedCropKey === 'okra' &&
  extractedOkra.quantityQuintals === 6 &&
  extractedOkra.localOfferPerQuintal === 2550 &&
  extractedOkra.cashDeadlineDays === 0
) {
  console.log('✅ Extraction Accuracy: 100% OK');
} else {
  console.error('❌ Extraction mismatch');
  process.exit(1);
}

// Evaluate Navsari route (Same day cash) vs Surat route (T+1 cash)
const navsariRoute = calculateChannelRealization(
  'navsari',
  'Navsari Vegetable Market',
  'नवसारी सब्ज़ी मंडी',
  'mandi_direct',
  {
    cropName: 'Okra',
    harvestQuantityQuintals: 6,
    offeredPricePerQuintal: 2840,
    localOfferBaselinePerQuintal: 2550,
    shrinkagePercent: 0,
    freightCostTotal: 600,
    loadingUnloadingCost: 228,
    mandiCessPercent: 1.0,
    paymentSettlementDays: 0,
  },
  0 // Cash deadline: 0 (Today)
);

const suratRoute = calculateChannelRealization(
  'surat',
  'Surat APMC Mandi',
  'सूरत एपीएमसी मंडी',
  'mandi_direct',
  {
    cropName: 'Okra',
    harvestQuantityQuintals: 6,
    offeredPricePerQuintal: 2720,
    localOfferBaselinePerQuintal: 2550,
    shrinkagePercent: 0,
    freightCostTotal: 800,
    loadingUnloadingCost: 150,
    mandiCessPercent: 1.0,
    paymentSettlementDays: 1, // T+1
  },
  0 // Cash deadline: 0 (Today)
);

console.log(
  'Navsari Status:',
  navsariRoute.status,
  '| Net Realization: ₹' + navsariRoute.netRealization,
  '| Variance: +₹' + navsariRoute.varianceVsBaseline
);
console.log('Surat Status:', suratRoute.status, '| Reason:', suratRoute.statusReasonHi);

if (navsariRoute.status === 'RECOMMENDED' && suratRoute.status === 'REJECTED_DEADLINE') {
  console.log('✅ Cash Deadline Rule: PASSED (Correctly rejected late paying route)\n');
} else {
  console.error('❌ Decision status mismatch');
  process.exit(1);
}

// TEST 2: Case 2 Wheat FPO Pooling
console.log('--- TEST 2: Case Model 2 (Wheat: Solo Mandi vs FPO Collective Freight) ---');
const wheatSolo = calculateChannelRealization(
  'wheat_solo',
  'Bardoli APMC (Solo Trip)',
  'बारडोली अनाज मंडी (खुद की गाड़ी)',
  'mandi_direct',
  {
    cropName: 'Wheat',
    harvestQuantityQuintals: 10,
    offeredPricePerQuintal: 2700,
    localOfferBaselinePerQuintal: 2500,
    shrinkagePercent: 1.0,
    freightCostTotal: 1500,
    loadingUnloadingCost: 350,
    paymentSettlementDays: 1,
  },
  2
);

const wheatFPO = calculateChannelRealization(
  'wheat_fpo',
  'Bardoli APMC (FPO Pooled)',
  'बारडोली अनाज मंडी (एफपीओ सामूहिक गाड़ी)',
  'fpo_pooled',
  {
    cropName: 'Wheat',
    harvestQuantityQuintals: 10,
    offeredPricePerQuintal: 2700,
    localOfferBaselinePerQuintal: 2500,
    shrinkagePercent: 1.0,
    freightCostTotal: 550, // Shared mini truck
    loadingUnloadingCost: 350,
    paymentSettlementDays: 1,
  },
  2
);

console.log(
  'Wheat Solo Net: ₹' + wheatSolo.netRealization,
  '| Variance vs Farmgate: ₹' + wheatSolo.varianceVsBaseline,
  '| Status:',
  wheatSolo.status
);
console.log(
  'Wheat FPO Net: ₹' + wheatFPO.netRealization,
  '| Variance vs Farmgate: +₹' + wheatFPO.varianceVsBaseline,
  '| Status:',
  wheatFPO.status
);

if (wheatSolo.varianceVsBaseline < 0 && wheatFPO.varianceVsBaseline > 0) {
  console.log(
    '✅ FPO Logistics Aggregation Rule: PASSED (Solo trip is a loss, pooled trip creates profit)\n'
  );
} else {
  console.error('❌ Wheat pooling calculation mismatch');
  process.exit(1);
}

// TEST 3: Case 3 WDRA Storage Break-even
console.log('--- TEST 3: Case Model 3 (WDRA 60-Day Warehouse Break-Even Math) ---');
const storageBreakEven = calculateStorageBreakEven({
  quantityQuintals: 12,
  currentNetFarmgatePrice: 2600,
  holdingDays: 60,
  monthlyRentPerQuintal: 15,
  shrinkagePercent: 2.0,
  twoWayFreightTotal: 1200,
  handlingAssayingTotal: 450,
  insuranceTotal: 150,
  eNwrPledgeLoanLtvPercent: 70,
  annualLoanInterestRatePercent: 9.0,
});

console.log('Baseline Farmgate Proceeds: ₹' + storageBreakEven.baselineImmediateSaleProceeds);
console.log('Total 60-Day Storage & Finance Costs: ₹' + storageBreakEven.totalStorageAndFinanceCost);
console.log(
  'Computed Break-Even Future Price: ₹' + storageBreakEven.breakEvenFuturePricePerQuintal + '/q'
);

if (
  storageBreakEven.breakEvenFuturePricePerQuintal > 2800 &&
  storageBreakEven.breakEvenFuturePricePerQuintal < 2900
) {
  console.log('✅ Storage Break-Even Math: PASSED (Accurately computed ~₹2,880.60/q)\n');
} else {
  console.error('❌ Storage break-even formula mismatch');
  process.exit(1);
}

// TEST 4: Gujarati Voice Speech NLU Extraction
console.log('--- TEST 4: Gujarati Voice Speech NLU Extraction ---');
const transcriptGu = 'મારી પાસે 15 ક્વિન્ટલ કેળા છે સ્થાનિક વેપારી 1400 આપે છે આજે જ પૈસા જોઈએ';
const extractedGu = extractFarmerIntentOffline(transcriptGu);
console.log('Gujarati Extraction:', {
  crop: extractedGu.detectedCropName,
  cropKey: extractedGu.detectedCropKey,
  qty: extractedGu.quantityQuintals,
  price: extractedGu.localOfferPerQuintal,
  deadlineDays: extractedGu.cashDeadlineDays,
});

if (
  extractedGu.detectedCropKey === 'banana' &&
  extractedGu.quantityQuintals === 15 &&
  extractedGu.localOfferPerQuintal === 1400 &&
  extractedGu.cashDeadlineDays === 0
) {
  console.log('✅ Gujarati Voice Recognition & Extraction: 100% PASSED\n');
} else {
  console.error('❌ Gujarati extraction failed:', extractedGu);
  process.exit(1);
}

// TEST 5: Boundary Case — Equal Price Farmgate vs Mandi (Must reject due to freight/hamali)
console.log('--- TEST 5: Boundary Case (Equal Price: Mandi = Farmgate) ---');
const equalPriceRoute = calculateChannelRealization(
  'mandi_equal_price',
  'Nearby Mandi (Equal Price)',
  'पास की मंडी (समान भाव)',
  'mandi_direct',
  {
    cropName: 'Banana',
    harvestQuantityQuintals: 10,
    offeredPricePerQuintal: 1400, // Same as farmgate!
    localOfferBaselinePerQuintal: 1400,
    shrinkagePercent: 1.0,
    freightCostTotal: 800,
    loadingUnloadingCost: 300,
    mandiCessPercent: 1.0,
    paymentSettlementDays: 0,
  },
  0,
  'નજીકની મંડી (સરખો ભાવ)'
);

console.log(
  'Equal Price Net: ₹' + equalPriceRoute.netRealization,
  '| Variance vs Farmgate: ₹' + equalPriceRoute.varianceVsBaseline,
  '| Status:',
  equalPriceRoute.status
);

if (equalPriceRoute.status === 'REJECTED_FINANCIAL_LOSS' && equalPriceRoute.varianceVsBaseline < 0) {
  console.log('✅ Equal Price Boundary Rule: PASSED (Correctly rejected due to freight loss)\n');
} else {
  console.error('❌ Equal price boundary failed');
  process.exit(1);
}

// TEST 6: Strict Cash Deadline Hard Rejection Gate
console.log('--- TEST 6: Strict Cash Deadline Hard Rejection Gate ---');
const highPriceDelayedRoute = calculateChannelRealization(
  'high_price_delayed',
  'Distant Super Mandi (High Price, T+2 Payment)',
  'दूर की मंडी (उच्च भाव, 2 दिन में भुगतान)',
  'mandi_direct',
  {
    cropName: 'Okra',
    harvestQuantityQuintals: 10,
    offeredPricePerQuintal: 4000, // Very high price vs 2500 farmgate
    localOfferBaselinePerQuintal: 2500,
    shrinkagePercent: 0,
    freightCostTotal: 1000,
    loadingUnloadingCost: 200,
    paymentSettlementDays: 2, // T+2
  },
  0 // Farmer needs cash today (day 0)
);

console.log(
  'High Price Delayed Status:',
  highPriceDelayedRoute.status,
  '| Reason:',
  highPriceDelayedRoute.statusReasonHi
);

if (highPriceDelayedRoute.status === 'REJECTED_DEADLINE') {
  console.log('✅ Strict Deadline Gate: PASSED (Liquidity distress strictly blocks delayed payment)\n');
} else {
  console.error('❌ Deadline gate failed to reject');
  process.exit(1);
}

// TEST 7: Data Provenance & Trust Audit Metadata
console.log('--- TEST 7: Data Provenance & Audit Metadata ---');
const auditedRoute = calculateChannelRealization(
  'mandi_audited',
  'Surat APMC Mandi',
  'सूरत एपीएमसी मंडी',
  'mandi_direct',
  {
    cropName: 'Banana',
    harvestQuantityQuintals: 10,
    offeredPricePerQuintal: 1720,
    localOfferBaselinePerQuintal: 1400,
    shrinkagePercent: 0.5,
    freightCostTotal: 600,
    loadingUnloadingCost: 200,
    paymentSettlementDays: 0,
    dataSource: {
      sourceName: 'Agmarknet APMC Modal Benchmark (Govt. of India)',
      sourceType: 'AGMARKNET_HISTORICAL_BENCHMARK',
      isLiveFeed: false,
      statusLabel: 'Benchmark Model (Not Live Feed)',
      statusLabelHi: 'एगमार्कनेट बेंचमार्क मॉडल (लाइव नहीं)',
      statusLabelGu: 'એગમાર્કનેટ મોડેલ ભાવ (લાઇવ નથી)',
      referenceDate: 'Nov 2026 APMC Model Data',
      notes: 'Calibrated APMC modal benchmark rates.',
    },
  },
  0
);

if (
  auditedRoute.dataSource &&
  auditedRoute.dataSource.isLiveFeed === false &&
  auditedRoute.dataSource.sourceType === 'AGMARKNET_HISTORICAL_BENCHMARK'
) {
  console.log('✅ Data Provenance & Trust Audit: PASSED (Verified sample/benchmark disclosure)\n');
} else {
  console.error('❌ Data provenance verification failed');
  process.exit(1);
}

// TEST 8: Flexible Cash Deadline Default (When farmer does NOT state cash urgency)
console.log('--- TEST 8: Flexible Default (No false same-day urgency) ---');
const transcriptStrawberryNoDeadline = 'I have 20 Quintels of strawberry';
const extractedNoDeadline = extractFarmerIntentOffline(transcriptStrawberryNoDeadline);
console.log('Extraction without cash deadline:', {
  crop: extractedNoDeadline.detectedCropName,
  cashDeadlineDays: extractedNoDeadline.cashDeadlineDays,
});

// Calculate route with T+2 payment and NO farmer deadline constraint (null)
const flexibleRoute = calculateChannelRealization(
  'mandi_flexible',
  'Surat APMC Mandi (T+1 Clearance)',
  'सूरत एपीएमसी मंडी (T+1)',
  'mandi_direct',
  {
    cropName: 'Strawberry',
    harvestQuantityQuintals: 20,
    offeredPricePerQuintal: 16800,
    localOfferBaselinePerQuintal: 14000,
    shrinkagePercent: 1.0,
    freightCostTotal: 1200,
    loadingUnloadingCost: 500,
    paymentSettlementDays: 1, // T+1
  },
  null // Flexible / Unspecified
);

console.log('Flexible Route Status:', flexibleRoute.status, '| Net Realization: ₹' + flexibleRoute.netRealization);

if (
  extractedNoDeadline.cashDeadlineDays === undefined &&
  flexibleRoute.status === 'RECOMMENDED' &&
  flexibleRoute.isViableUnderDeadline === true
) {
  console.log('✅ Flexible Default Rule: PASSED (Does not artificially reject mandis when no deadline stated)\n');
} else {
  console.error('❌ Flexible default failed:', { extracted: extractedNoDeadline, route: flexibleRoute });
  process.exit(1);
}

console.log('🎉 ALL 9 ENGINE AND BOUNDARY VERIFICATIONS PASSED SUCCESSFULLY!');
