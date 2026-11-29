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
    soloDedicatedFreight: number;
    pooledFpoFreight: number;
    handlingCostPerQuintal: number;
    mandiCessPercent: number;
    settlementDays: number;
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

export function createDynamicCropProfile(cropName: string, estimatedLocalPrice?: number): CropMarketProfile {
  const basePrice = estimatedLocalPrice && estimatedLocalPrice > 500 ? estimatedLocalPrice : 2000;
  const modalMandiPrice = Math.round(basePrice * 1.15);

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

export function identifyCropFromTranscript(
  text: string,
  database: Record<string, CropMarketProfile>
): CropMarketProfile | null {
  const normalized = text.toLowerCase();

  for (const crop of Object.values(database)) {
    if (crop.hindiAliases.some((alias) => normalized.includes(alias.toLowerCase()))) {
      return crop;
    }
  }

  const skipWords = new Set([
    'fresh', 'organic', 'green', 'red', 'desi', 'hybrid', 'good', 'fine', 'taza', 'taaza',
    'today', 'cash', 'money', 'urgent', 'rate', 'price', 'aaj', 'kal', 'available', 'and', 'local',
    'trader', 'merchant', 'vyapari', 'આજે', 'કાલે', 'પૈસા', 'ભાવ'
  ]);

  const ofCropMatch = normalized.match(
    /(?:\d+(?:\.\d+)?)\s*(?:quintals?|quintels?|quantiles?|quantils?|quantals?|qtl|q|kuintals?|क्विंटल|क्विन्टल|ક્વિન્ટલ|kg|kilo|કિલો|किलो|tons?|टन|બોરી|bags)\s*(?:of\s+|की\s+|का\s+|નો\s+|ની\s+|નું\s+)?([a-z\u0900-\u097F\u0A80-\u0AFF\s]{2,30})/i
  );
  if (ofCropMatch && ofCropMatch[1]) {
    const words = ofCropMatch[1].trim().split(/\s+/);
    const rawCandidate = words.find((w) => !skipWords.has(w) && w.length > 2);
    if (rawCandidate) {
      const candidate = rawCandidate.replace(/[^a-z0-9\u0900-\u097F\u0A80-\u0AFF]/gi, '').toLowerCase();
      if (candidate && !skipWords.has(candidate)) {
        return database[candidate] || createDynamicCropProfile(candidate);
      }
    }
  }

  const cropBeforeQtyMatch = normalized.match(
    /([a-z\u0900-\u097F\u0A80-\u0AFF]+)\s+(?:\d+(?:\.\d+)?)\s*(?:quintals?|quintels?|quantiles?|quantils?|quantals?|qtl|q|kuintals?|क्विंटल|क्विन्टल|ક્વિન્ટલ|kg|kilo|કિલો|किलो|tons?|टन|બોરી|bags)/i
  );
  if (cropBeforeQtyMatch && cropBeforeQtyMatch[1]) {
    const candidate = cropBeforeQtyMatch[1].trim();
    if (!['i', 'have', 'mere', 'paas', 'total', 'selling', 'rate', 'about', 'મારી', 'પાસે', 'કુલ'].includes(candidate)) {
      return database[candidate] || createDynamicCropProfile(candidate);
    }
  }

  const englishCropMatch = normalized.match(/(?:i have|selling|harvest of|about|rate for|price of)\s+(?:a\s+|some\s+)?([a-z\u0900-\u097F\u0A80-\u0AFF\s]{2,30})/i);
  if (englishCropMatch && englishCropMatch[1]) {
    const words = englishCropMatch[1].trim().split(/\s+/);
    const candidate = words.find((w) => !skipWords.has(w) && !['quintal', 'quintals', 'today', 'cash', 'money', 'urgent'].includes(w) && w.length > 2);
    if (candidate) {
      return database[candidate] || createDynamicCropProfile(candidate);
    }
  }

  const hindiCropMatch = normalized.match(/(?:मेरे पास|हमारा|हमारी|फसल)\s+([\u0900-\u097F]+)/);
  if (hindiCropMatch && hindiCropMatch[1]) {
    const candidate = hindiCropMatch[1].trim();
    if (!['क्विंटल', 'आज', 'कल', 'पैसा', 'रुपये'].includes(candidate)) {
      return database[candidate] || createDynamicCropProfile(candidate);
    }
  }

  const gujaratiCropMatch = normalized.match(/(?:મારી પાસે|અમારી પાસે|મારો પાક|પાક)\s+([\u0A80-\u0AFF]+)/);
  if (gujaratiCropMatch && gujaratiCropMatch[1]) {
    const candidate = gujaratiCropMatch[1].trim();
    if (!['ક્વિન્ટલ', 'આજે', 'કાલે', 'પૈસા', 'રૂપિયા', 'ભાવ'].includes(candidate)) {
      return database[candidate] || createDynamicCropProfile(candidate);
    }
  }

  return null;
}
