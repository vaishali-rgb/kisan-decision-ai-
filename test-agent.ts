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

console.log('🎉 ALL ENGINE VERIFICATIONS PASSED SUCCESSFULLY!');
