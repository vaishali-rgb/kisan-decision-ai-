/**
 * Voice Narration Generators for Kisan Decision AI
 * Supports Hindi, English, and Gujarati
 */

export function generateVoiceNarration(
  recommendedChannelNameHi: string,
  varianceVsBaseline: number,
  deadlineViolatedRouteName?: string,
  isStorageViable?: boolean,
  storageBreakEvenPrice?: number
): string {
  let narration = `किसान भाई, हमने हिसाब लगा लिया है। `;

  if (varianceVsBaseline > 0) {
    narration += `आपके लिए सबसे अच्छा विकल्प ${recommendedChannelNameHi} है। `;
    narration += `गाड़ी भाड़ा और सारे मंडी खर्च काटने के बाद भी आपको खेत पर बेचने से कुल ${Math.round(varianceVsBaseline).toLocaleString('hi-IN')} रुपये ज्यादा मिलेंगे, और पैसा आपके समय पर सुरक्षित मिलेगा। `;
  } else {
    narration += `हमने पास की मंडियों का खर्च जोड़ा है। दूर जाने पर भाड़ा अधिक होने के कारण खेत पर लोकल व्यापारी को बेचना ही सबसे फायदे का सौदा है। `;
  }

  if (deadlineViolatedRouteName) {
    narration += `ध्यान रहे, ${deadlineViolatedRouteName} में भाव थोड़ा अधिक है, लेकिन वहां भुगतान में देरी होगी, इसलिए हमने उसे मना किया है। `;
  }

  if (isStorageViable && storageBreakEvenPrice) {
    narration += `यदि आप वेयरहाउस में माल रोकना चाहते हैं, तो 60 दिन बाद भाव कम से कम ${Math.round(storageBreakEvenPrice)} रुपये मिलना चाहिए, तभी भंडारण में फायदा होगा।`;
  }

  return narration;
}

export function generateVoiceNarrationEn(
  recommendedChannelNameEn: string,
  varianceVsBaseline: number,
  deadlineViolatedRouteName?: string,
  isStorageViable?: boolean,
  storageBreakEvenPrice?: number
): string {
  let narration = `Farmer friend, we have calculated your selling options. `;

  if (varianceVsBaseline > 0) {
    narration += `Your best option is ${recommendedChannelNameEn}. `;
    narration += `After deducting all transport freight and market charges, you earn an extra ₹${Math.round(varianceVsBaseline).toLocaleString('en-IN')} net profit compared to selling locally, and payment clears strictly within your timeline. `;
  } else {
    narration += `After calculating transport freight and handling deductions, selling to your local village trader at the farmgate is your most profitable choice with immediate cash. Traveling to distant mandis would result in a net loss after expenses. `;
  }

  if (deadlineViolatedRouteName) {
    narration += `Please note that ${deadlineViolatedRouteName} offers a slightly higher nominal price, but payment clears too late for your cash deadline, so it is marked unviable. `;
  }

  if (isStorageViable && storageBreakEvenPrice) {
    narration += `If you wish to hold produce in WDRA warehouse storage, the future price must exceed ₹${Math.round(storageBreakEvenPrice)} per quintal after 60 days to break even.`;
  }

  return narration;
}

export function generateVoiceNarrationGu(
  recommendedChannelNameGu: string,
  varianceVsBaseline: number,
  deadlineViolatedRouteName?: string,
  isStorageViable?: boolean,
  storageBreakEvenPrice?: number
): string {
  let narration = `ખેડૂત મિત્ર, અમે પૂરો હિસાબ કરી લીધો છે. `;

  if (varianceVsBaseline > 0) {
    narration += `તમારા માટે સૌથી સારો અને નફાકારક વિકલ્પ ${recommendedChannelNameGu} છે. `;
    narration += `વાહન ભાડું અને મંડી ખર્ચ બાદ કર્યા પછી પણ તમને સ્થાનિક વેપારી કરતાં કુલ ${Math.round(varianceVsBaseline).toLocaleString('gu-IN')} રૂપિયા વધારે ચોખ્ખો નફો મળશે, અને પૈસા સમયસર મળી જશે. `;
  } else {
    narration += `બજાર અને વાહન ભાડાના ખર્ચની ગણતરી કર્યા પછી, ગામના સ્થાનિક વેપારીને માલ આપવો એ જ સૌથી વધુ ફાયદાકારક છે. દૂરની મંડીમાં જવાથી ખોટ જશે. `;
  }

  if (deadlineViolatedRouteName) {
    narration += `ધ્યાન રહે, ${deadlineViolatedRouteName} માં ભાવ સારો છે પણ નાણાં ચૂકવણીમાં વિલંબ થશે, તેથી અમે તેને માન્ય નથી ગણ્યો. `;
  }

  if (isStorageViable && storageBreakEvenPrice) {
    narration += `જો તમે ગોડાઉનમાં માલ રાખવા માંગો છો, તો 60 દિવસ પછી ભાવ ઓછામાં ઓછો ${Math.round(storageBreakEvenPrice)} રૂપિયા પ્રતિ ક્વિન્ટલ મળવો જોઈએ.`;
  }

  return narration;
}
