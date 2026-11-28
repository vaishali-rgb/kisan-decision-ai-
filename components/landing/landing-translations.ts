export function getLandingTranslations(langCode: 'hi' | 'gu' | 'en', isListening: boolean) {
  return {
    brandName: 'Kisan Decision AI',
    home: langCode === 'hi' ? 'होम' : langCode === 'gu' ? 'હોમ' : 'Home',
    dashboard: langCode === 'hi' ? 'डैशबोर्ड' : langCode === 'gu' ? 'ડેશબોર્ડ' : 'Dashboard',
    greeting1: langCode === 'hi' ? 'नमस्ते,' : langCode === 'gu' ? 'નમસ્તે,' : 'Namaste,',
    greeting2: langCode === 'hi' ? 'किसान!' : langCode === 'gu' ? 'કિસાન!' : 'Kisan!',
    subtitle:
      langCode === 'hi'
        ? 'मंडी भाव, अपनी फसल और आज कहां बेचना है, इसके बारे में पूछें।'
        : langCode === 'gu'
        ? 'મંડીના ભાવ, તમારી પાક અને આજે ક્યાં વેચવું તે વિશે પૂછો.'
        : 'Ask about mandi prices, your crop, or where to sell today.',
    tapToSpeak: isListening
      ? langCode === 'hi'
        ? 'सुन रहे हैं...'
        : langCode === 'gu'
        ? 'સાંભળી રહ્યા છીએ...'
        : 'Listening...'
      : langCode === 'hi'
      ? 'बोलने के लिए दबाएं'
      : langCode === 'gu'
      ? 'બોલવા માટે દબાવો'
      : 'Tap to Speak',
    languagesText: 'Gujarati · Hindi · English',
    inputPlaceholder:
      langCode === 'hi'
        ? 'या अपना सवाल यहां लिखें...'
        : langCode === 'gu'
        ? 'અથવા તમારો પ્રશ્ન અહીં લખો...'
        : 'Or type your question here...',
    askButton: langCode === 'hi' ? 'पूछें' : langCode === 'gu' ? 'પૂછો' : 'Ask',
    quickMandiPrices: langCode === 'hi' ? 'मंडी भाव' : langCode === 'gu' ? 'મંડી ભાવ' : 'Mandi Prices',
    quickCropAdvice: langCode === 'hi' ? 'फसल सलाह' : langCode === 'gu' ? 'પાક સલાહ' : 'Crop Advice',
    quickSellingRec: langCode === 'hi' ? 'बिक्री सलाह' : langCode === 'gu' ? 'વેચાણ ભલામણ' : 'Selling Recommendation',
    harvestLabel: langCode === 'hi' ? 'आपकी फसल:' : langCode === 'gu' ? 'તમારો પાક:' : 'Your harvest:',
    quintalsSuffix: langCode === 'hi' ? 'क्विंटल' : langCode === 'gu' ? 'ક્વિન્ટલ' : 'quintals',
    modalTitle:
      langCode === 'hi'
        ? 'किसान सहायक सलाह (AI Advice)'
        : langCode === 'gu'
        ? 'કિસાન સહાયક સલાહ (AI Advice)'
        : 'Kisan Sahayak Advice (AI Advice)',
    viewInDashboard:
      langCode === 'hi'
        ? 'डैशबोर्ड में विवरण देखें →'
        : langCode === 'gu'
        ? 'ડેશબોર્ડમાં વિગત જુઓ →'
        : 'View Breakdown in Dashboard →',
    listen: langCode === 'hi' ? 'सुनें' : langCode === 'gu' ? 'સાંભળો' : 'Listen',
    close: langCode === 'hi' ? 'बंद करें' : langCode === 'gu' ? 'બંધ કરો' : 'Close',
    extraProfitText: langCode === 'hi' ? 'अधिक मुनाफा' : langCode === 'gu' ? 'વધુ નફો' : 'extra profit',
  };
}
