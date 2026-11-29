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

function makeMandi(
  mandiName: string,
  mandiNameHi: string,
  mandiNameGu: string,
  distanceKm: number,
  priceMult: number,
  baseOffer: number,
  soloFreight: number,
  fpoFreight: number,
  handling: number = 40,
  shrinkage: number = 0.5
): ResolvedNearbyMandi {
  return {
    mandiName,
    mandiNameHi,
    mandiNameGu,
    distanceKm,
    modalPricePerQuintal: Math.round(baseOffer * priceMult),
    transitShrinkagePercent: shrinkage,
    soloDedicatedFreight: soloFreight,
    pooledFpoFreight: fpoFreight,
    handlingCostPerQuintal: handling,
    mandiCessPercent: 1.0,
    settlementDays: 0,
  };
}

export function resolveMandisForFarmerLocation(
  cropKey: string,
  farmerCity: string = 'Navsari',
  localOffer: number = 2550
): ResolvedNearbyMandi[] {
  const normCity = farmerCity.trim().toLowerCase();
  const defaultCropProfile = CROP_MARKET_DATABASE[cropKey] || CROP_MARKET_DATABASE.okra;
  const baseOffer = localOffer > 100 ? localOffer : defaultCropProfile.typicalLocalTraderOffer;

  // 1. Bengaluru / Bangalore
  if (normCity.includes('bengaluru') || normCity.includes('bangalore') || normCity.includes('banglore')) {
    return [
      makeMandi('Yeshwanthpur APMC Market', 'यशवंतपुर एपीएमसी मंडी', 'યશવંતપુર એપીએમસી', 14, 1.08, baseOffer, 220, 100, 38),
      makeMandi('Binny Mill APMC Market', 'बिन्नी मिल एपीएमसी मंडी', 'બિન્ની મિલ એપીએમસી', 26, 1.14, baseOffer, 260, 120, 42, 0.7),
      makeMandi('K.R. Market APMC Yard', 'के.आर. मार्केट एपीएमसी यार्ड', 'કે.આર. માર્કેટ યાર્ડ', 34, 1.16, baseOffer, 290, 135, 45, 0.8),
    ];
  }

  // 2. Chennai
  if (normCity.includes('chennai') || normCity.includes('madras')) {
    return [
      makeMandi('Koyambedu Wholesale APMC', 'कोयम्बेडु थोक मंडी', 'કોયમ્બેડુ જથ્થાબંધ મંડી', 12, 1.09, baseOffer, 210, 95, 38),
      makeMandi('Madhavaram APMC Market', 'माधवराम एपीएमसी मार्केट', 'માધવરમ એપીએમસી', 25, 1.13, baseOffer, 250, 115, 42, 0.7),
    ];
  }

  // 3. Hyderabad
  if (normCity.includes('hyderabad') || normCity.includes('secunderabad')) {
    return [
      makeMandi('Bowenpally APMC Market', 'बोवेनपल्ली एपीएमसी मंडी', 'બોવેનપલ્લી એપીએમસી', 15, 1.07, baseOffer, 220, 100, 40),
      makeMandi('Gudimalkapur APMC Yard', 'गुडीमलकापुर एपीएमसी यार्ड', 'ગુડીમલકાપુર યાર્ડ', 28, 1.13, baseOffer, 260, 120, 42, 0.7),
    ];
  }

  // 4. Delhi NCR
  if (normCity.includes('delhi') || normCity.includes('azadpur')) {
    return [
      makeMandi('Azadpur Wholesale Mandi', 'आजादपुर थोक मंडी', 'આઝાદપુર જથ્થાબંધ મંડી', 16, 1.10, baseOffer, 230, 105, 40),
      makeMandi('Ghazipur APMC Market', 'गाजीपुर एपीएमसी मार्केट', 'ગાઝીપુર એપીએમસી', 30, 1.15, baseOffer, 270, 125, 45, 0.7),
    ];
  }

  // 5. Surat & South Gujarat Corridor
  if (normCity.includes('surat')) {
    return [
      makeMandi('Surat APMC Mandi', 'सूरत एपीएमसी मंडी', 'સુરત એપીએમસી મંડી', 12, 1.05, baseOffer, 200, 90, 40),
      makeMandi('Bardoli APMC Mandi', 'बारडोली एपीएमसी मंडी', 'બારડોલી એપીએમસી મંડી', 28, 1.10, baseOffer, 240, 110, 45, 0.7),
      makeMandi('Navsari APMC Mandi', 'नवसारी एपीएमसी मंडी', 'નવસારી એપીએમસી મંડી', 38, 1.14, baseOffer, 280, 130, 40, 0.8),
    ];
  }

  // 6. Valsad / Bilimora
  if (normCity.includes('valsad') || normCity.includes('bilimora')) {
    return [
      makeMandi('Valsad APMC Yard', 'वलसाड एपीएमसी मंडी', 'વલસાડ એપીએમસી યાર્ડ', 14, 1.08, baseOffer, 210, 95, 35),
      makeMandi('Navsari APMC Mandi', 'नवसारी एपीएमसी मंडी', 'નવસારી એપીએમસી મંડી', 32, 1.12, baseOffer, 260, 120, 40, 0.7),
    ];
  }

  // 7. Rajkot / Saurashtra
  if (normCity.includes('rajkot') || normCity.includes('gondal') || normCity.includes('junagadh')) {
    return [
      makeMandi('Rajkot Main APMC', 'राजकोट मुख्य एपीएमसी मंडी', 'રાજકોટ મુખ્ય એપીએમસી યાર્ડ', 15, 1.07, baseOffer, 220, 100, 40),
      makeMandi('Gondal APMC Market', 'गोंडल एपीएमसी मार्केट', 'ગોંડલ એપીએમસી માર્કેટ', 36, 1.13, baseOffer, 270, 125, 45, 0.7),
    ];
  }

  // 8. Nashik / Maharashtra
  if (normCity.includes('nashik') || normCity.includes('pune') || normCity.includes('nagpur') || normCity.includes('mumbai')) {
    const cityNameCap = farmerCity.charAt(0).toUpperCase() + farmerCity.slice(1);
    return [
      makeMandi(`${cityNameCap} Central APMC`, `${cityNameCap} केंद्रीय कृषि मंडी`, `${cityNameCap} કેન્દ્રીય એપીએમસી`, 14, 1.06, baseOffer, 220, 100, 40),
      makeMandi('Pimpalgaon Baswant APMC', 'पिंपलगांव बसवंत मंडी', 'પિંપલગાંવ બસવંત મંડી', 32, 1.12, baseOffer, 260, 115, 42, 0.7),
    ];
  }

  // 9. Default Navsari Corridor
  if (normCity.includes('navsari') || normCity.includes('corridor')) {
    return defaultCropProfile.nearbyMandis;
  }

  // 10. Generic dynamic mandis for any custom selected city
  const titleCity = farmerCity && farmerCity.length > 2
    ? farmerCity.charAt(0).toUpperCase() + farmerCity.slice(1)
    : 'Navsari';

  return [
    makeMandi(`${titleCity} District APMC`, `${titleCity} जिला एपीएमसी मंडी`, `${titleCity} જિલ્લા એપીએમસી`, 16, 1.06, baseOffer, 230, 105, 38),
    makeMandi(`${titleCity} Regional Agri Hub`, `${titleCity} क्षेत्रीय कृषि मंडी`, `${titleCity} પ્રાદેશિક કૃષિ હબ`, 35, 1.12, baseOffer, 280, 125, 42, 0.8),
  ];
}
