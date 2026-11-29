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
      makeMandi('Bengaluru Central APMC Market', 'बेंगलुरु केंद्रीय एपीएमसी मंडी', 'બેંગલુરુ કેન્દ્રીય એપીએમસી', 14, 1.08, baseOffer, 220, 100, 38),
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
  if (normCity.includes('nashik') || normCity.includes('pune') || normCity.includes('nagpur') || normCity.includes('mumbai') || normCity.includes('maharashtra')) {
    const cityNameCap = farmerCity.charAt(0).toUpperCase() + farmerCity.slice(1);
    return [
      makeMandi(`${cityNameCap} Central APMC`, `${cityNameCap} केंद्रीय कृषि मंडी`, `${cityNameCap} કેન્દ્રીય એપીએમસી`, 14, 1.06, baseOffer, 220, 100, 40),
      makeMandi('Pimpalgaon Baswant APMC', 'पिंपलगांव बसवंत मंडी', 'પિંપલગાંવ બસવંત મંડી', 32, 1.12, baseOffer, 260, 115, 42, 0.7),
    ];
  }

  // 9. Punjab Corridor (Khanna - Asia's largest grain market, Ludhiana)
  if (normCity.includes('punjab') || normCity.includes('ludhiana') || normCity.includes('amritsar') || normCity.includes('bathinda') || normCity.includes('khanna')) {
    return [
      makeMandi('Khanna APMC Grain Market', 'खन्ना एशिया मुख्य अनाज मंडी', 'ખન્ના મુખ્ય અનાજ માર્કેટ', 18, 1.09, baseOffer, 230, 105, 38),
      makeMandi('Ludhiana Wholesale APMC Yard', 'लुधियाना थोक कृषि मंडी', 'લુધિયાણા કૃષિ માર્કેટ', 32, 1.14, baseOffer, 270, 125, 42, 0.7),
    ];
  }

  // 10. Haryana Corridor (Karnal, Sirsa)
  if (normCity.includes('haryana') || normCity.includes('karnal') || normCity.includes('sirsa') || normCity.includes('rohtak')) {
    return [
      makeMandi('Karnal Central APMC Mandi', 'करनाल मुख्य अनाज मंडी', 'કરનાલ અનાજ માર્કેટ', 15, 1.08, baseOffer, 220, 100, 38),
      makeMandi('Sirsa Wholesale Agri Market', 'सिरसा थोक कृषि मंडी', 'સિરસા કૃષિ માર્કેટ', 34, 1.13, baseOffer, 270, 120, 42, 0.7),
    ];
  }

  // 11. Uttar Pradesh Corridor (Lucknow, Agra, Varanasi)
  if (normCity.includes('uttar pradesh') || normCity.includes('lucknow') || normCity.includes('agra') || normCity.includes('kanpur') || normCity.includes('varanasi') || normCity.includes('up')) {
    return [
      makeMandi('Lucknow Naveen APMC Mandi', 'लखनऊ नवीन गल्ला मंडी', 'લખનૌ નવીન ગલ્લા મંડી', 16, 1.07, baseOffer, 220, 100, 40),
      makeMandi('Agra Fruit & Grain APMC', 'आगरा थोक कृषि मंडी', 'આગ્રા કૃષિ માર્કેટ', 35, 1.13, baseOffer, 280, 125, 45, 0.7),
    ];
  }

  // 12. Bihar Corridor (Patna, Muzaffarpur)
  if (normCity.includes('bihar') || normCity.includes('patna') || normCity.includes('muzaffarpur')) {
    return [
      makeMandi('Patna APMC Wholesale Market', 'पटना मुख्य कृषि मंडी', 'પટના મુખ્ય કૃષિ માર્કેટ', 14, 1.08, baseOffer, 210, 95, 38),
      makeMandi('Muzaffarpur Agri Yard', 'मुजफ्फरपुर कृषि मंडी', 'મુઝફ્ફરપુર માર્કેટ', 30, 1.14, baseOffer, 260, 120, 42, 0.7),
    ];
  }

  // 13. Madhya Pradesh Corridor (Indore, Bhopal, Ujjain)
  if (normCity.includes('madhya pradesh') || normCity.includes('indore') || normCity.includes('bhopal') || normCity.includes('ujjain') || normCity.includes('mp')) {
    return [
      makeMandi('Indore Choithram APMC', 'इंदौर चोइथराम मंडी', 'ઈન્દોર ચોઈથરામ માર્કેટ', 15, 1.08, baseOffer, 220, 100, 40),
      makeMandi('Ujjain Agri Yard', 'उज्जैन कृषि मंडी', 'ઉજ્જૈન કૃષિ માર્કેટ', 32, 1.13, baseOffer, 270, 120, 42, 0.7),
    ];
  }

  // 14. Rajasthan Corridor (Jaipur, Kota, Jodhpur)
  if (normCity.includes('rajasthan') || normCity.includes('jaipur') || normCity.includes('kota') || normCity.includes('jodhpur')) {
    return [
      makeMandi('Jaipur Muhana APMC Terminal', 'जयपुर मुहाना थोक मंडी', 'જયપુર મુહાના માર્કેટ', 16, 1.08, baseOffer, 230, 105, 40),
      makeMandi('Kota Bhamashah APMC Yard', 'कोटा भामाशाह कृषि मंडी', 'કોટા ભામાશાહ માર્કેટ', 34, 1.14, baseOffer, 270, 125, 42, 0.7),
    ];
  }

  // 15. Andhra Pradesh & Kerala
  if (normCity.includes('andhra') || normCity.includes('guntur') || normCity.includes('vijayawada')) {
    return [
      makeMandi('Guntur Mirchi Yard APMC', 'गुंटूर मुख्य कृषि यार्ड', 'ગુંટુર મિર્ચી યાર્ડ', 12, 1.09, baseOffer, 210, 95, 38),
      makeMandi('Vijayawada Wholesale APMC', 'विजयवाड़ा थोक मंडी', 'વિજયવાડા માર્કેટ', 28, 1.14, baseOffer, 260, 120, 42, 0.7),
    ];
  }

  // 16. Default Navsari Corridor
  if (normCity.includes('navsari') || normCity.includes('corridor')) {
    return defaultCropProfile.nearbyMandis;
  }

  // 17. Generic dynamic mandis for any custom selected city/state in India
  const titleCity = farmerCity && farmerCity.length > 2
    ? farmerCity.charAt(0).toUpperCase() + farmerCity.slice(1)
    : 'Navsari';

  return [
    makeMandi(`${titleCity} District APMC`, `${titleCity} जिला एपीएमसी मंडी`, `${titleCity} જિલ્લા એપીએમસી`, 16, 1.06, baseOffer, 230, 105, 38),
    makeMandi(`${titleCity} Regional Agri Hub`, `${titleCity} क्षेत्रीय कृषि मंडी`, `${titleCity} પ્રાદેશિક કૃષિ હબ`, 35, 1.12, baseOffer, 280, 125, 42, 0.8),
  ];
}
