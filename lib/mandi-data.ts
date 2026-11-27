/**
 * Grounded Agricultural Market Data Layer
 * Modeled for real APMCs, Local Village Traders, and FPOs across India
 * (Focusing on South Gujarat corridor: Surat, Navsari, Bardoli, Vyara)
 */

export interface CropMarketProfile {
  cropKey: string;
  nameEn: string;
  nameHi: string;
  nameGu: string;
  hindiAliases: string[];
  isPerishable: boolean;
  perishabilityDays: number;
  typicalLocalTraderOffer: number;
  nearbyMandis: {
    mandiName: string;
    mandiNameHi: string;
    distanceKm: number;
    modalPricePerQuintal: number;
    transitShrinkagePercent: number;
    soloDedicatedFreight: number; // for small lot
    pooledFpoFreight: number; // when 3+ farmers pool
    handlingCostPerQuintal: number;
    mandiCessPercent: number;
    settlementDays: number; // Days to clear cash into farmer account
  }[];
  wdraWarehouseOption?: {
    warehouseName: string;
    warehouseNameHi: string;
    monthlyRentPerQuintal: number;
    shrinkagePercent60Days: number;
    handlingAssaying: number;
    twoWayFreight: number;
    insurance: number;
    isEligible: boolean;
  };
}

export const CROP_MARKET_DATABASE: Record<string, CropMarketProfile> = {
  okra: {
    cropKey: 'okra',
    nameEn: 'Okra (Ladyfinger)',
    nameHi: 'भिंडी',
    nameGu: 'ભીંડા',
    hindiAliases: [
      'bhindi',
      'okra',
      'ladyfinger',
      'bhendi',
      'bhindiya',
      'भिंडी',
      'भिन्डी',
      'भेंडी',
      'ओकरा',
      'लेडीफिंगर',
      'ભીંડા',
    ],
    isPerishable: true,
    perishabilityDays: 1, // Rapid respiration; must clear in 24-36 hours
    typicalLocalTraderOffer: 2550,
    nearbyMandis: [
      {
        mandiName: 'Surat APMC Mandi',
        mandiNameHi: 'सूरत एपीएमसी मंडी',
        distanceKm: 42,
        modalPricePerQuintal: 2720,
        transitShrinkagePercent: 0,
        soloDedicatedFreight: 800,
        pooledFpoFreight: 350,
        handlingCostPerQuintal: 25,
        mandiCessPercent: 1.0,
        settlementDays: 1, // T+1 clearance (Bank RTGS next afternoon)
      },
      {
        mandiName: 'Navsari Vegetable Market',
        mandiNameHi: 'नवसारी सब्ज़ी मंडी',
        distanceKm: 18,
        modalPricePerQuintal: 2840,
        transitShrinkagePercent: 0,
        soloDedicatedFreight: 600,
        pooledFpoFreight: 280,
        handlingCostPerQuintal: 38,
        mandiCessPercent: 1.0,
        settlementDays: 0, // Same-day cash settlement!
      },
    ],
  },
  wheat: {
    cropKey: 'wheat',
    nameEn: 'Wheat (Sharbati / Lokwan)',
    nameHi: 'गेहूं',
    nameGu: 'ઘઉં',
    hindiAliases: [
      'gehun',
      'gehu',
      'wheat',
      'kanak',
      'lokwan',
      'sharbati',
      'गेहूं',
      'गेहू',
      'गैहूं',
      'कनक',
      'लोकवान',
      'शरबती',
      'ઘઉં',
    ],
    isPerishable: false,
    perishabilityDays: 365,
    typicalLocalTraderOffer: 2500,
    nearbyMandis: [
      {
        mandiName: 'Bardoli Grain APMC',
        mandiNameHi: 'बारडोली अनाज मंडी',
        distanceKm: 28,
        modalPricePerQuintal: 2700,
        transitShrinkagePercent: 1.0, // Assaying and refraction loss
        soloDedicatedFreight: 1500, // Small tempo hire
        pooledFpoFreight: 550, // Shared 15q pickup with 2 neighbor farmers
        handlingCostPerQuintal: 35,
        mandiCessPercent: 0.8,
        settlementDays: 1,
      },
      {
        mandiName: 'Surat Central APMC',
        mandiNameHi: 'सूरत मुख्य एपीएमसी',
        distanceKm: 55,
        modalPricePerQuintal: 2780,
        transitShrinkagePercent: 1.2,
        soloDedicatedFreight: 2200,
        pooledFpoFreight: 750,
        handlingCostPerQuintal: 40,
        mandiCessPercent: 1.0,
        settlementDays: 2,
      },
    ],
    wdraWarehouseOption: {
      warehouseName: 'Navsari WDRA Registered Grain Godown',
      warehouseNameHi: 'नवसारी डब्ल्यूडीआरए अनाज भंडार',
      monthlyRentPerQuintal: 15,
      shrinkagePercent60Days: 2.0,
      handlingAssaying: 450,
      twoWayFreight: 1200,
      insurance: 150,
      isEligible: true,
    },
  },
  tomato: {
    cropKey: 'tomato',
    nameEn: 'Tomato',
    nameHi: 'टमाटर',
    nameGu: 'ટામેટા',
    hindiAliases: ['tamatar', 'tomato', 'tamatat', 'टमाटर', 'ટામેટા'],
    isPerishable: true,
    perishabilityDays: 3,
    typicalLocalTraderOffer: 1800,
    nearbyMandis: [
      {
        mandiName: 'Surat Wholesale Veg Mandi',
        mandiNameHi: 'सूरत थोक सब्ज़ी मंडी',
        distanceKm: 35,
        modalPricePerQuintal: 2150,
        transitShrinkagePercent: 1.5,
        soloDedicatedFreight: 900,
        pooledFpoFreight: 380,
        handlingCostPerQuintal: 30,
        mandiCessPercent: 1.0,
        settlementDays: 0,
      },
      {
        mandiName: 'Vapi Sub-Yard Mandi',
        mandiNameHi: 'वापी यार्ड मंडी',
        distanceKm: 60,
        modalPricePerQuintal: 2300,
        transitShrinkagePercent: 2.0,
        soloDedicatedFreight: 1400,
        pooledFpoFreight: 500,
        handlingCostPerQuintal: 35,
        mandiCessPercent: 1.0,
        settlementDays: 1,
      },
    ],
  },
  arhar: {
    cropKey: 'arhar',
    nameEn: 'Pigeon Pea (Arhar / Tur)',
    nameHi: 'तुअर (अरहर दाल)',
    nameGu: 'તુવેર',
    hindiAliases: [
      'arhar',
      'tur',
      'toor',
      'tuvar',
      'tuar',
      'तुअर',
      'अरहर',
      'तुवर',
      'तूर',
      'તુવેર',
    ],
    isPerishable: false,
    perishabilityDays: 300,
    typicalLocalTraderOffer: 6800,
    nearbyMandis: [
      {
        mandiName: 'Vyara APMC Pulse Market',
        mandiNameHi: 'व्यारा दलहन मंडी',
        distanceKm: 30,
        modalPricePerQuintal: 7450,
        transitShrinkagePercent: 0.8,
        soloDedicatedFreight: 1600,
        pooledFpoFreight: 600,
        handlingCostPerQuintal: 50,
        mandiCessPercent: 1.0,
        settlementDays: 1,
      },
    ],
    wdraWarehouseOption: {
      warehouseName: 'Surat District Central WDRA Warehouse',
      warehouseNameHi: 'सूरत केंद्रीय डब्ल्यूडीआरए वेयरहाउस',
      monthlyRentPerQuintal: 18,
      shrinkagePercent60Days: 1.5,
      handlingAssaying: 500,
      twoWayFreight: 1400,
      insurance: 200,
      isEligible: true,
    },
  },
  cotton: {
    cropKey: 'cotton',
    nameEn: 'Cotton (Kapas)',
    nameHi: 'कपास (कॉटन)',
    nameGu: 'કપાસ',
    hindiAliases: ['kapas', 'cotton', 'kapaas', 'rui', 'कपास', 'रूई', 'કપાસ'],
    isPerishable: false,
    perishabilityDays: 200,
    typicalLocalTraderOffer: 7100,
    nearbyMandis: [
      {
        mandiName: 'Bharuch Cotton Ginning APMC',
        mandiNameHi: 'भरूच कपास यार्ड',
        distanceKm: 65,
        modalPricePerQuintal: 7750,
        transitShrinkagePercent: 1.0,
        soloDedicatedFreight: 2400,
        pooledFpoFreight: 900,
        handlingCostPerQuintal: 60,
        mandiCessPercent: 1.0,
        settlementDays: 2,
      },
    ],
  },
};

/**
 * Match crop key from user voice transcript
 */
export function identifyCropFromTranscript(text: string): CropMarketProfile | null {
  const normalized = text.toLowerCase();
  for (const crop of Object.values(CROP_MARKET_DATABASE)) {
    if (crop.hindiAliases.some((alias) => normalized.includes(alias))) {
      return crop;
    }
  }
  // Default fallback to wheat if agricultural context is detected
  if (normalized.includes('fasal') || normalized.includes('khet') || normalized.includes('quintal')) {
    return CROP_MARKET_DATABASE.wheat;
  }
  return null;
}
