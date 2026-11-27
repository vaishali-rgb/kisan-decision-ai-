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
    mandiNameGu?: string;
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
    warehouseNameGu?: string;
    monthlyRentPerQuintal: number;
    shrinkagePercent60Days: number;
    handlingAssaying: number;
    twoWayFreight: number;
    insurance: number;
    isEligible: boolean;
  };
}

export const CROP_MARKET_DATABASE: Record<string, CropMarketProfile> = {
  strawberry: {
    cropKey: 'strawberry',
    nameEn: 'Strawberry',
    nameHi: 'स्ट्रॉबेरी',
    nameGu: 'સ્ટ્રોબેરી',
    hindiAliases: ['strawberry', 'strawberries', 'स्ट्रॉबेरी', 'स्ट्रॉबेरीस', 'સ્ટ્રોબેરી'],
    isPerishable: true,
    perishabilityDays: 2,
    typicalLocalTraderOffer: 14000, // ₹140/kg
    nearbyMandis: [
      {
        mandiName: 'Surat Premium Fruit Yard',
        mandiNameHi: 'सूरत फल मंडी',
        mandiNameGu: 'સુરત ફ્રુટ માર્કેટ',
        distanceKm: 38,
        modalPricePerQuintal: 16800,
        transitShrinkagePercent: 1.5,
        soloDedicatedFreight: 1200,
        pooledFpoFreight: 500,
        handlingCostPerQuintal: 45,
        mandiCessPercent: 1.0,
        settlementDays: 0,
      },
      {
        mandiName: 'Navsari Market Yard',
        mandiNameHi: 'नवसारी फल यार्ड',
        mandiNameGu: 'નવસારી માર્કેટ યાર્ડ',
        distanceKm: 18,
        modalPricePerQuintal: 15900,
        transitShrinkagePercent: 1.0,
        soloDedicatedFreight: 700,
        pooledFpoFreight: 300,
        handlingCostPerQuintal: 40,
        mandiCessPercent: 1.0,
        settlementDays: 0,
      },
    ],
  },
  banana: {
    cropKey: 'banana',
    nameEn: 'Banana',
    nameHi: 'केला',
    nameGu: 'કેળા',
    hindiAliases: [
      'banana',
      'kela',
      'kele',
      'kelaa',
      'केला',
      'केले',
      'केलों',
      'केळ',
      'કેળા',
      'કેળ',
      'બનાના',
      'बनना',
      'बनाना',
    ],
    isPerishable: true,
    perishabilityDays: 4, // Ripening curve
    typicalLocalTraderOffer: 1400, // ₹14/kg farmgate typical
    nearbyMandis: [
      {
        mandiName: 'Surat Wholesale Fruit Yard',
        mandiNameHi: 'सूरत थोक फल मंडी',
        mandiNameGu: 'સુરત જથ્થાબંધ ફળ બજાર',
        distanceKm: 38,
        modalPricePerQuintal: 1720,
        transitShrinkagePercent: 1.0,
        soloDedicatedFreight: 1000,
        pooledFpoFreight: 420,
        handlingCostPerQuintal: 35,
        mandiCessPercent: 1.0,
        settlementDays: 0, // Same-day fruit auction cash
      },
      {
        mandiName: 'Navsari Fruit Market',
        mandiNameHi: 'नवसारी फल मंडी',
        mandiNameGu: 'નવસારી ફળ બજાર',
        distanceKm: 18,
        modalPricePerQuintal: 1650,
        transitShrinkagePercent: 0.5,
        soloDedicatedFreight: 600,
        pooledFpoFreight: 260,
        handlingCostPerQuintal: 30,
        mandiCessPercent: 1.0,
        settlementDays: 0, // Same-day cash settlement
      },
    ],
  },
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
      'ભીંડી',
    ],
    isPerishable: true,
    perishabilityDays: 1, // Rapid respiration; must clear in 24-36 hours
    typicalLocalTraderOffer: 2550,
    nearbyMandis: [
      {
        mandiName: 'Surat APMC Mandi',
        mandiNameHi: 'सूरत एपीएमसी मंडी',
        mandiNameGu: 'સુરત એપીએમસી માર્કેટ',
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
        mandiNameGu: 'નવસારી શાકભાજી માર્કેટ',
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
        mandiNameGu: 'બારડોલી અનાજ માર્કેટ',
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
        mandiNameGu: 'સુરત સેન્ટ્રલ એપીએમસી',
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
      warehouseNameGu: 'નવસારી WDRA માન્ય અનાજ ગોડાઉન',
      monthlyRentPerQuintal: 15,
      shrinkagePercent60Days: 2.0,
      handlingAssaying: 450,
      twoWayFreight: 1200,
      insurance: 150,
      isEligible: true,
    },
  },
  onion: {
    cropKey: 'onion',
    nameEn: 'Onion (Pyaaz)',
    nameHi: 'प्याज़',
    nameGu: 'ડુંગળી',
    hindiAliases: ['onion', 'pyaaz', 'pyaj', 'kanda', 'प्याज़', 'प्याज', 'कांदा', 'ડુંગળી'],
    isPerishable: true,
    perishabilityDays: 30,
    typicalLocalTraderOffer: 1600,
    nearbyMandis: [
      {
        mandiName: 'Surat APMC Veg Yard',
        mandiNameHi: 'सूरत एपीएमसी मंडी',
        distanceKm: 40,
        modalPricePerQuintal: 1950,
        transitShrinkagePercent: 2.0,
        soloDedicatedFreight: 1100,
        pooledFpoFreight: 480,
        handlingCostPerQuintal: 30,
        mandiCessPercent: 1.0,
        settlementDays: 0,
      },
      {
        mandiName: 'Navsari Vegetable Market',
        mandiNameHi: 'नवसारी सब्ज़ी मंडी',
        distanceKm: 18,
        modalPricePerQuintal: 1820,
        transitShrinkagePercent: 1.0,
        soloDedicatedFreight: 600,
        pooledFpoFreight: 260,
        handlingCostPerQuintal: 28,
        mandiCessPercent: 1.0,
        settlementDays: 0,
      },
    ],
  },
  potato: {
    cropKey: 'potato',
    nameEn: 'Potato (Aloo)',
    nameHi: 'आलू',
    nameGu: 'બટાકા',
    hindiAliases: ['potato', 'aloo', 'alu', 'batata', 'आलू', 'बटाटा', 'બટાકા'],
    isPerishable: false,
    perishabilityDays: 90,
    typicalLocalTraderOffer: 1200,
    nearbyMandis: [
      {
        mandiName: 'Surat APMC Mandi',
        mandiNameHi: 'सूरत एपीएमसी मंडी',
        distanceKm: 42,
        modalPricePerQuintal: 1480,
        transitShrinkagePercent: 1.0,
        soloDedicatedFreight: 1000,
        pooledFpoFreight: 420,
        handlingCostPerQuintal: 28,
        mandiCessPercent: 1.0,
        settlementDays: 1,
      },
    ],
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
  paddy: {
    cropKey: 'paddy',
    nameEn: 'Paddy / Rice (Dhan)',
    nameHi: 'धान (चावल)',
    nameGu: 'ડાંગર',
    hindiAliases: ['paddy', 'rice', 'dhan', 'chawal', 'धान', 'चावल', 'ડાંગર'],
    isPerishable: false,
    perishabilityDays: 365,
    typicalLocalTraderOffer: 2183,
    nearbyMandis: [
      {
        mandiName: 'Bardoli Rice Mandi',
        mandiNameHi: 'बारडोली धान मंडी',
        distanceKm: 25,
        modalPricePerQuintal: 2450,
        transitShrinkagePercent: 1.0,
        soloDedicatedFreight: 1200,
        pooledFpoFreight: 500,
        handlingCostPerQuintal: 35,
        mandiCessPercent: 0.8,
        settlementDays: 1,
      },
    ],
  },
  soybean: {
    cropKey: 'soybean',
    nameEn: 'Soybean',
    nameHi: 'सोयाबीन',
    nameGu: 'સોયાબીન',
    hindiAliases: ['soybean', 'soya', 'soyabean', 'सोयाबीन', 'સોયાબીન'],
    isPerishable: false,
    perishabilityDays: 300,
    typicalLocalTraderOffer: 4600,
    nearbyMandis: [
      {
        mandiName: 'Navsari APMC Yard',
        mandiNameHi: 'नवसारी एपीएमसी यार्ड',
        distanceKm: 22,
        modalPricePerQuintal: 5050,
        transitShrinkagePercent: 0.8,
        soloDedicatedFreight: 1300,
        pooledFpoFreight: 520,
        handlingCostPerQuintal: 40,
        mandiCessPercent: 1.0,
        settlementDays: 1,
      },
    ],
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
 * Creates a dynamic profile for ANY crop not explicitly hardcoded
 * Ensures the system NEVER silently defaults to Okra!
 */
export function createDynamicCropProfile(cropName: string, estimatedLocalPrice?: number): CropMarketProfile {
  const basePrice = estimatedLocalPrice && estimatedLocalPrice > 500 ? estimatedLocalPrice : 2000;
  const modalMandiPrice = Math.round(basePrice * 1.15); // typical 15% mandi spread

  return {
    cropKey: cropName.toLowerCase().replace(/\s+/g, '_'),
    nameEn: cropName.charAt(0).toUpperCase() + cropName.slice(1),
    nameHi: cropName,
    nameGu: cropName,
    hindiAliases: [cropName.toLowerCase()],
    isPerishable: true,
    perishabilityDays: 5,
    typicalLocalTraderOffer: basePrice,
    nearbyMandis: [
      {
        mandiName: 'Surat Regional APMC',
        mandiNameHi: 'सूरत क्षेत्रीय एपीएमसी मंडी',
        distanceKm: 35,
        modalPricePerQuintal: modalMandiPrice,
        transitShrinkagePercent: 1.0,
        soloDedicatedFreight: 900,
        pooledFpoFreight: 380,
        handlingCostPerQuintal: 35,
        mandiCessPercent: 1.0,
        settlementDays: 0,
      },
      {
        mandiName: 'Navsari Market Yard',
        mandiNameHi: 'नवसारी यार्ड मंडी',
        distanceKm: 18,
        modalPricePerQuintal: Math.round(basePrice * 1.11),
        transitShrinkagePercent: 0.5,
        soloDedicatedFreight: 600,
        pooledFpoFreight: 250,
        handlingCostPerQuintal: 30,
        mandiCessPercent: 1.0,
        settlementDays: 0,
      },
    ],
  };
}

/**
 * Match crop key from user voice transcript (English, Hindi, and Gujarati)
 */
export function identifyCropFromTranscript(text: string): CropMarketProfile | null {
  const normalized = text.toLowerCase();

  // 1. Direct alias matching across database (Okra, Wheat, Banana, Strawberry, Onion, Tomato, etc.)
  for (const crop of Object.values(CROP_MARKET_DATABASE)) {
    if (crop.hindiAliases.some((alias) => normalized.includes(alias.toLowerCase()))) {
      return crop;
    }
  }

  // 2. Pattern A: "[number] quintals of [CROP]" (e.g. "20 Quintels of strawberry", "50 kg of mango", "10 ક્વિન્ટલ ઘઉં")
  const ofCropMatch = normalized.match(
    /(?:\d+(?:\.\d+)?)\s*(?:quintals?|quintels?|qtl|q|kuintals?|क्विंटल|क्विन्टल|ક્વિન્ટલ|ક્વિન્વિન્ટલ|kg|kilo|કિલો|किलो|tons?|टन|ટન|બોરી|ગુણી|बोरी|bags)\s*(?:of\s+|की\s+|का\s+|નો\s+|ની\s+|નું\s+)?([a-z\u0900-\u097F\u0A80-\u0AFF]+)/i
  );
  if (ofCropMatch && ofCropMatch[1]) {
    const candidate = ofCropMatch[1].trim();
    if (!['today', 'cash', 'money', 'urgent', 'rate', 'price', 'aaj', 'kal', 'available', 'આજે', 'કાલે', 'પૈસા', 'ભાવ'].includes(candidate)) {
      return CROP_MARKET_DATABASE[candidate] || createDynamicCropProfile(candidate);
    }
  }

  // 3. Pattern B: "[CROP] [number] quintals" (e.g. "strawberry 20 quintals", "કેળા 15 ક્વિન્ટલ")
  const cropBeforeQtyMatch = normalized.match(
    /([a-z\u0900-\u097F\u0A80-\u0AFF]+)\s+(?:\d+(?:\.\d+)?)\s*(?:quintals?|quintels?|qtl|q|kuintals?|क्विंटल|क्विन्टल|ક્વિન્ટલ|kg|kilo|કિલો|किलो|tons?|टन|બોરી|bags)/i
  );
  if (cropBeforeQtyMatch && cropBeforeQtyMatch[1]) {
    const candidate = cropBeforeQtyMatch[1].trim();
    if (!['i', 'have', 'mere', 'paas', 'total', 'selling', 'rate', 'about', 'મારી', 'પાસે', 'કુલ'].includes(candidate)) {
      return CROP_MARKET_DATABASE[candidate] || createDynamicCropProfile(candidate);
    }
  }

  // 4. Pattern C: "I have [CROP]" (e.g. "i have strawberry", "selling strawberry")
  const englishCropMatch = normalized.match(/(?:i have|selling|harvest of|about|rate for|price of)\s+(?:a\s+|some\s+)?([a-z\u0900-\u097F\u0A80-\u0AFF]+)/i);
  if (englishCropMatch && englishCropMatch[1]) {
    const candidate = englishCropMatch[1].trim();
    if (!['quintal', 'quintals', 'quintel', 'quintels', 'today', 'cash', 'money', 'urgent'].includes(candidate)) {
      return CROP_MARKET_DATABASE[candidate] || createDynamicCropProfile(candidate);
    }
  }

  // 5. Pattern D: "मेरे पास [CROP] है"
  const hindiCropMatch = normalized.match(/(?:मेरे पास|हमारा|हमारी|फसल)\s+([\u0900-\u097F]+)/);
  if (hindiCropMatch && hindiCropMatch[1]) {
    const candidate = hindiCropMatch[1].trim();
    if (!['क्विंटल', 'आज', 'कल', 'पैसा', 'रुपये'].includes(candidate)) {
      return CROP_MARKET_DATABASE[candidate] || createDynamicCropProfile(candidate);
    }
  }

  // 6. Pattern E: "મારી પાસે [CROP] છે" (Gujarati)
  const gujaratiCropMatch = normalized.match(/(?:મારી પાસે|અમારી પાસે|મારો પાક|પાક)\s+([\u0A80-\u0AFF]+)/);
  if (gujaratiCropMatch && gujaratiCropMatch[1]) {
    const candidate = gujaratiCropMatch[1].trim();
    if (!['ક્વિન્ટલ', 'આજે', 'કાલે', 'પૈસા', 'રૂપિયા', 'ભાવ'].includes(candidate)) {
      return CROP_MARKET_DATABASE[candidate] || createDynamicCropProfile(candidate);
    }
  }

  // 7. Token-based fallback: filter out common English, Hindi & Gujarati stopwords
  const words = normalized.replace(/[^\w\s\u0900-\u097F\u0A80-\u0AFF]/g, ' ').split(/\s+/).filter(Boolean);
  const STOP_WORDS = new Set([
    'i', 'have', 'my', 'we', 'our', 'he', 'she', 'they', 'a', 'an', 'the',
    'is', 'are', 'was', 'were', 'am', 'and', 'or', 'of', 'in', 'on', 'at', 'to', 'for',
    'quintal', 'quintals', 'quintel', 'quintels', 'qtl', 'q', 'kg', 'kilo', 'ton', 'tons', 'bags', 'bag',
    'rate', 'price', 'bhav', 'rupee', 'rupees', 'rs', 'inr', 'cash', 'money', 'today', 'tomorrow',
    'urgent', 'immediate', 'local', 'trader', 'market', 'mandi', 'sell', 'selling', 'produce',
    'mere', 'paas', 'hai', 'hain', 'ka', 'ki', 'ke', 'ko', 'se', 'mein', 'par',
    'aaj', 'kal', 'parso', 'paisa', 'paise', 'rupay', 'rupaye', 'batao', 'chahiye',
    'de', 'raha', 'rahe', 'kya', 'kitna', 'kitne', 'ek', 'do', 'teen', 'char', 'paanch',
    'મારી', 'પાસે', 'છે', 'અમારી', 'આજે', 'કાલે', 'પૈસા', 'રૂપિયા', 'ભાવ', 'જોઈએ', 'વેચવું', 'સ્થાનિક', 'વેપારી', 'આપે', 'માર્કેટ', 'મંડી', 'વાહન', 'ભાડું', 'બજાર', 'ક્વિન્ટલ', 'કિલો', 'ટન', 'બોરી', 'ગુણી'
  ]);

  for (const word of words) {
    if (!STOP_WORDS.has(word) && isNaN(Number(word)) && word.length > 2) {
      return CROP_MARKET_DATABASE[word] || createDynamicCropProfile(word);
    }
  }

  return null;
}
