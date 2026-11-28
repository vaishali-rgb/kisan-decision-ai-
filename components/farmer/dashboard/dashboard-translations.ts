/**
 * Localized translations for Kisan Decision Dashboard
 */

export function getDashboardTranslations(langCode: 'hi' | 'gu' | 'en') {
  return {
    brandName: 'Kisan Decision AI',
    home: langCode === 'gu' ? 'હોમ' : langCode === 'hi' ? 'होम' : 'Home',
    dashboard: langCode === 'gu' ? 'ડેશબોર્ડ' : langCode === 'hi' ? 'डैशबोर्ड' : 'Dashboard',
    greeting: langCode === 'gu' ? 'નમસ્તે, કિસાન!' : langCode === 'hi' ? 'नमस्ते, किसान!' : 'Namaste, Kisan!',
    subtitle:
      langCode === 'gu'
        ? 'આ રહ્યો તમારી પાક અને આજના બજાર ભાવોનો હિસાબ.'
        : langCode === 'hi'
        ? 'यह रहा आपकी फसल और आज के मंडी भावों का हिसाब।'
        : "Here is your harvest and today's market comparison.",
    myHarvest: langCode === 'gu' ? 'મારી પાક (My Harvest)' : langCode === 'hi' ? 'मेरी फसल (My Harvest)' : 'My Harvest',
    quantity: langCode === 'gu' ? 'જથ્થો (Quantity)' : langCode === 'hi' ? 'मात्रा (Quantity)' : 'Quantity',
    harvestDate: langCode === 'gu' ? 'લણણી તારીખ' : langCode === 'hi' ? 'कटाई तारीख' : 'Harvest Date',
    location: langCode === 'gu' ? 'સ્થાન' : langCode === 'hi' ? 'स्थान' : 'Location',
    changeCity: langCode === 'gu' ? 'શહેર બદલો' : langCode === 'hi' ? 'शहर बदलें' : 'Change City',
    editDetails: langCode === 'gu' ? 'વિગત બદલો' : langCode === 'hi' ? 'विवरण बदलें' : 'Edit Details',
    comparisonHeading:
      langCode === 'gu'
        ? 'મંડી ભાવ સરખામણી (Market Price Comparison)'
        : langCode === 'hi'
        ? 'मंडी भाव तुलना (Market Price Comparison)'
        : 'Market Price Comparison',
    comparisonSub:
      langCode === 'gu'
        ? 'ભાડું અને અન્ય ખર્ચ બાદ કરીને અંદાજિત ચોખ્ખી કમાણી'
        : langCode === 'hi'
        ? 'गाड़ी भाड़ा और अन्य खर्चे काटकर अनुमानित शुद्ध कमाई'
        : 'Estimated net earnings after transport and other costs',
    localTrader: langCode === 'gu' ? 'સ્થાનિક વેપારી (ખેત પર)' : langCode === 'hi' ? 'Local Trader' : 'Local Trader',
    suratMandi: langCode === 'gu' ? 'સુરત એપીએમસી મંડી' : langCode === 'hi' ? 'Surat APMC Mandi' : 'Surat APMC Mandi',
    navsariMandi: langCode === 'gu' ? 'નવસારી એપીએમસી મંડી' : langCode === 'hi' ? 'Navsari APMC Mandi' : 'Navsari APMC Mandi',
    pricePerQtl: langCode === 'gu' ? 'ભાવ / ક્વિન્ટલ' : langCode === 'hi' ? 'Price / Quintal' : 'Price / Quintal',
    transportCost: langCode === 'gu' ? 'વાહન ભાડું' : langCode === 'hi' ? 'Transport Cost' : 'Transport Cost',
    otherCosts: langCode === 'gu' ? 'અન્ય ખર્ચ' : langCode === 'hi' ? 'Other Costs' : 'Other Costs',
    netEarnings: langCode === 'gu' ? 'ચોખ્ખી કમાણી' : langCode === 'hi' ? 'Net Earnings' : 'Net Earnings',
    recommended: langCode === 'gu' ? '★ શ્રેષ્ઠ ભલામણ' : langCode === 'hi' ? '★ Recommended' : '★ Recommended',
    ourRecommendation: langCode === 'gu' ? 'અમારી ભલામણ' : langCode === 'hi' ? 'OUR RECOMMENDATION' : 'Our Recommendation',
    estimatedNetLabel: langCode === 'gu' ? 'અંદાજિત ચોખ્ખી કમાણી' : langCode === 'hi' ? 'Estimated Net Earnings' : 'Estimated Net Earnings',
    moreThanLocal: (amt: number) =>
      amt > 0
        ? langCode === 'gu'
          ? `સ્થાનિક વેપારી કરતાં ₹${amt.toLocaleString('en-IN')} વધુ`
          : langCode === 'hi'
          ? `लोकल व्यापारी से ₹${amt.toLocaleString('en-IN')} अधिक`
          : `₹${amt.toLocaleString('en-IN')} more than Local Trader`
        : langCode === 'gu'
        ? 'ખેતરે જ શ્રેષ્ઠ ભાવ'
        : langCode === 'hi'
        ? 'खेत पर सर्वोत्तम भाव'
        : 'Best Farmgate Deal',
    recommendationReason:
      langCode === 'gu'
        ? 'ખર્ચ અને ભાડું કપાત ગણતરી મુજબ અહીં વેચવું સૌથી વધુ નફાકારક છે.'
        : langCode === 'hi'
        ? 'खर्च और भाड़ा काटने के बाद के वास्तविक मुनाफे के आधार पर यह सबसे बेहतर विकल्प है।'
        : 'Best selling option based on net earnings after all transport and market deductions.',
    disclaimer:
      langCode === 'gu'
        ? 'ભાવો માત્ર સંદર્ભ માટે છે. કૃપા કરીને વેચતા પહેલા મંડી સાથે ચકાસો.'
        : langCode === 'hi'
        ? 'भाव केवल संदर्भ के लिए हैं। कृपया बेचने से पहले मंडी से पुष्टि करें।'
        : 'Prices are for reference only. Please verify with the mandi before selling.',
  };
}
