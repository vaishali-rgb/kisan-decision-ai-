export interface TranslationDictionary {
  code: string;
  langName: string;
  direction: 'ltr' | 'rtl';

  // Navigation
  brandName: string;
  home: string;
  dashboard: string;
  selectLanguage: string;

  // Landing Page
  greeting1: string;
  greeting2: string;
  heroSubtitle: string;
  tapToSpeak: string;
  listeningPrompt: string;
  searchPlaceholder: string;
  askButton: string;
  quickMandiPrices: string;
  quickCropAdvice: string;
  quickSellingRec: string;
  harvestLabel: string;
  quintalsSuffix: string;
  viewBreakdown: string;
  listen: string;
  close: string;
  extraProfitText: string;

  // Dashboard
  greeting: string;
  subtitle: string;
  myHarvest: string;
  quantity: string;
  harvestDate: string;
  location: string;
  changeCity: string;
  editDetails: string;
  comparisonHeading: string;
  comparisonSub: string;
  localTrader: string;
  pricePerQtl: string;
  transportCost: string;
  otherCosts: string;
  netEarnings: string;
  recommended: string;
  ourRecommendation: string;
  estimatedNetLabel: string;
  moreThanLocal: (amt: number) => string;
  recommendationReason: string;

  // Speech Advisor
  userQueryLabel: string;
  agentAdviceLabel: string;
  speakingBadge: string;
  listenButton: string;
  stopButton: string;
  speakButton: string;
  defaultFarmerQuery: string;
  defaultAgentAdvice: string;

  // Modals
  editHarvestTitle: string;
  cropQuantityLabel: string;
  localOfferLabel: string;
  saveChanges: string;
  cancel: string;
  selectCityTitle: string;
  selectCitySubtitle: string;
  detectGpsButton: string;
  gpsSearching: string;
  searchCityPlaceholder: string;
  popularCities: string;
  useThisCity: string;
}
