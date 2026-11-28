export interface DataSourceInfo {
  sourceName: string;
  sourceType: 'AGMARKNET_HISTORICAL_BENCHMARK' | 'FARMGATE_SURVEY_SAMPLE' | 'FPO_LOGISTICS_MODEL' | 'WDRA_REGISTRY_MODEL';
  isLiveFeed: false;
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
  amount: number;
  rateDescription?: string;
  category: 'freight' | 'market_fee' | 'handling' | 'deduction' | 'storage_finance';
}

export interface ChannelCalculationInput {
  cropName?: string;
  channelType?: string;
  channelName?: string;
  channelNameHi?: string;
  channelNameGu?: string;
  distanceKm?: number;
  grossMandiRate?: number;
  vehicleType?: string;
  paymentSettlementDays?: number;
  paymentReliabilityScore?: number;
  traderOfferPerQuintal?: number;
  mandiCessPercent?: number;
  loadingUnloadingPerQuintal?: number;
  customFreightTotal?: number;
  dataFreshness?: any;
  harvestQuantityQuintals?: number;
  offeredPricePerQuintal?: number;
  localOfferBaselinePerQuintal?: number;
  shrinkagePercent?: number;
  freightCostTotal?: number;
  loadingUnloadingCost?: number;
  commissionFarmerPercent?: number;
  assayingWeighingFeeTotal?: number;
  isFpoPooled?: boolean;
  fpoMemberSavings?: number;
  dataSource?: DataSourceInfo;
  quantityQuintals?: number;
}

export interface ChannelResult {
  channelId: string;
  channelName: string;
  channelNameHi: string;
  channelNameGu?: string;
  channelType: string;
  grossRealization: number;
  grossMandiRate?: number;
  transportCostTotal?: number;
  mandiCessTotal?: number;
  loadingUnloadingTotal?: number;
  acceptedQuantityQuintals: number;
  totalExpenses: number;
  netRealization: number;
  netPricePerQuintal: number;
  varianceVsBaseline: number;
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
  currentNetFarmgatePrice: number;
  holdingDays: number;
  monthlyRentPerQuintal: number;
  shrinkagePercent: number;
  twoWayFreightTotal: number;
  handlingAssayingTotal: number;
  insuranceTotal: number;
  eNwrPledgeLoanLtvPercent: number;
  annualLoanInterestRatePercent: number;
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
