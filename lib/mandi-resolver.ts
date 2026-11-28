/**
 * Dynamic Mandi Resolver based on Farmer Location
 * Separates Farmer Location from Market Selection.
 * Calculates realistic transport distances and rates for nearby commercial mandis.
 */

import { CROP_MARKET_DATABASE } from './mandi-catalog';

export interface ResolvedNearbyMandi {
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
}

export function resolveMandisForFarmerLocation(
  cropKey: string,
  farmerCity: string = 'Navsari',
  localOffer: number = 2550
): ResolvedNearbyMandi[] {
  const normCity = farmerCity.trim().toLowerCase();
  const defaultCropProfile = CROP_MARKET_DATABASE[cropKey] || CROP_MARKET_DATABASE.okra;
  const baseOffer = localOffer > 100 ? localOffer : defaultCropProfile.typicalLocalTraderOffer;

  // 1. If farmer is in Surat
  if (normCity.includes('surat')) {
    return [
      {
        mandiName: 'Surat APMC Mandi',
        mandiNameHi: 'सूरत एपीएमसी मंडी',
        mandiNameGu: 'સુરત એપીએમસી મંડી',
        distanceKm: 12,
        modalPricePerQuintal: Math.round(baseOffer * 1.05),
        transitShrinkagePercent: 0.5,
        soloDedicatedFreight: 200,
        pooledFpoFreight: 90,
        handlingCostPerQuintal: 40,
        mandiCessPercent: 1.0,
        settlementDays: 0,
      },
      {
        mandiName: 'Bardoli APMC Mandi',
        mandiNameHi: 'बारडोली एपीएमसी मंडी',
        mandiNameGu: 'બારડોલી એપીએમસી મંડી',
        distanceKm: 28,
        modalPricePerQuintal: Math.round(baseOffer * 1.10),
        transitShrinkagePercent: 0.7,
        soloDedicatedFreight: 240,
        pooledFpoFreight: 110,
        handlingCostPerQuintal: 45,
        mandiCessPercent: 1.0,
        settlementDays: 0,
      },
      {
        mandiName: 'Navsari APMC Mandi',
        mandiNameHi: 'नवसारी एपीएमसी मंडी',
        mandiNameGu: 'નવસારી એપીએમસી મંડી',
        distanceKm: 38,
        modalPricePerQuintal: Math.round(baseOffer * 1.14),
        transitShrinkagePercent: 0.8,
        soloDedicatedFreight: 280,
        pooledFpoFreight: 130,
        handlingCostPerQuintal: 40,
        mandiCessPercent: 1.0,
        settlementDays: 0,
      },
    ];
  }

  // 2. If farmer is in Valsad / Bilimora
  if (normCity.includes('valsad') || normCity.includes('bilimora')) {
    return [
      {
        mandiName: 'Valsad APMC Yard',
        mandiNameHi: 'वलसाड एपीएमसी मंडी',
        mandiNameGu: 'વલસાડ એપીએમસી યાર્ડ',
        distanceKm: 14,
        modalPricePerQuintal: Math.round(baseOffer * 1.08),
        transitShrinkagePercent: 0.5,
        soloDedicatedFreight: 210,
        pooledFpoFreight: 95,
        handlingCostPerQuintal: 35,
        mandiCessPercent: 1.0,
        settlementDays: 0,
      },
      {
        mandiName: 'Navsari APMC Mandi',
        mandiNameHi: 'नवसारी एपीएमसी मंडी',
        mandiNameGu: 'નવસારી એપીએમસી મંડી',
        distanceKm: 32,
        modalPricePerQuintal: Math.round(baseOffer * 1.12),
        transitShrinkagePercent: 0.7,
        soloDedicatedFreight: 260,
        pooledFpoFreight: 120,
        handlingCostPerQuintal: 40,
        mandiCessPercent: 1.0,
        settlementDays: 0,
      },
    ];
  }

  // 3. If farmer is in Rajkot / Saurashtra
  if (normCity.includes('rajkot') || normCity.includes('gondal') || normCity.includes('junagadh')) {
    return [
      {
        mandiName: 'Rajkot Main APMC',
        mandiNameHi: 'राजकोट मुख्य एपीएमसी मंडी',
        mandiNameGu: 'રાજકોટ મુખ્ય એપીએમસી યાર્ડ',
        distanceKm: 15,
        modalPricePerQuintal: Math.round(baseOffer * 1.07),
        transitShrinkagePercent: 0.5,
        soloDedicatedFreight: 220,
        pooledFpoFreight: 100,
        handlingCostPerQuintal: 40,
        mandiCessPercent: 1.0,
        settlementDays: 0,
      },
      {
        mandiName: 'Gondal APMC Market',
        mandiNameHi: 'गोंडल एपीएमसी मार्केट',
        mandiNameGu: 'ગોંડલ એપીએમસી માર્કેટ',
        distanceKm: 36,
        modalPricePerQuintal: Math.round(baseOffer * 1.13),
        transitShrinkagePercent: 0.7,
        soloDedicatedFreight: 270,
        pooledFpoFreight: 125,
        handlingCostPerQuintal: 45,
        mandiCessPercent: 1.0,
        settlementDays: 0,
      },
    ];
  }

  // 4. If farmer is in Nashik / Maharashtra
  if (normCity.includes('nashik') || normCity.includes('pune') || normCity.includes('nagpur')) {
    const cityNameCap = farmerCity.charAt(0).toUpperCase() + farmerCity.slice(1);
    return [
      {
        mandiName: `${cityNameCap} Central APMC`,
        mandiNameHi: `${cityNameCap} केंद्रीय कृषि मंडी`,
        mandiNameGu: `${cityNameCap} કેન્દ્રીય એપીએમસી`,
        distanceKm: 14,
        modalPricePerQuintal: Math.round(baseOffer * 1.06),
        transitShrinkagePercent: 0.5,
        soloDedicatedFreight: 220,
        pooledFpoFreight: 100,
        handlingCostPerQuintal: 40,
        mandiCessPercent: 1.0,
        settlementDays: 0,
      },
      {
        mandiName: 'Pimpalgaon Baswant APMC',
        mandiNameHi: 'पिंपलगांव बसवंत मंडी',
        mandiNameGu: 'પિંપલગાંવ બસવંત મંડી',
        distanceKm: 32,
        modalPricePerQuintal: Math.round(baseOffer * 1.12),
        transitShrinkagePercent: 0.7,
        soloDedicatedFreight: 260,
        pooledFpoFreight: 115,
        handlingCostPerQuintal: 42,
        mandiCessPercent: 1.0,
        settlementDays: 0,
      },
    ];
  }

  // 5. Default: Navsari Corridor or generic City
  const titleCity = farmerCity && farmerCity.length > 2
    ? farmerCity.charAt(0).toUpperCase() + farmerCity.slice(1)
    : 'Navsari';

  if (normCity.includes('navsari') || normCity.includes('corridor')) {
    return defaultCropProfile.nearbyMandis;
  }

  // Generic dynamic mandis for any custom selected city
  return [
    {
      mandiName: `${titleCity} District APMC`,
      mandiNameHi: `${titleCity} जिला एपीएमसी मंडी`,
      mandiNameGu: `${titleCity} જિલ્લા એપીએમસી`,
      distanceKm: 16,
      modalPricePerQuintal: Math.round(baseOffer * 1.06),
      transitShrinkagePercent: 0.5,
      soloDedicatedFreight: 230,
      pooledFpoFreight: 105,
      handlingCostPerQuintal: 38,
      mandiCessPercent: 1.0,
      settlementDays: 0,
    },
    {
      mandiName: `${titleCity} Regional Agri Hub`,
      mandiNameHi: `${titleCity} क्षेत्रीय कृषि मंडी`,
      mandiNameGu: `${titleCity} પ્રાદેશિક કૃષિ હબ`,
      distanceKm: 35,
      modalPricePerQuintal: Math.round(baseOffer * 1.12),
      transitShrinkagePercent: 0.8,
      soloDedicatedFreight: 280,
      pooledFpoFreight: 125,
      handlingCostPerQuintal: 42,
      mandiCessPercent: 1.0,
      settlementDays: 0,
    },
  ];
}
