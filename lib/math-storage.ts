import { StorageBreakEvenInput, StorageBreakEvenResult, ExpenseItem } from './math-types';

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

  const months = holdingDays / 30;
  const storageRentTotal = Math.round(quantityQuintals * monthlyRentPerQuintal * months);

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

  const breakEvenFuturePricePerQuintal = Math.round(
    ((baselineImmediateSaleProceeds + totalStorageAndFinanceCost) / expectedFinalQuantity) * 100
  ) / 100;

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
