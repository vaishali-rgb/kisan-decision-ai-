export interface AgriCityItem {
  city: string;
  state: string;
  labelHi: string;
  labelGu: string;
  aliases: string[];
}

export const ALL_INDIA_AGRI_CITIES: AgriCityItem[] = [
  // 1. Punjab
  { city: 'Ludhiana', state: 'Punjab', labelHi: 'लुधियाना (Ludhiana)', labelGu: 'લુધિયાણા', aliases: ['punjab', 'ludhiana', 'pb'] },
  { city: 'Amritsar', state: 'Punjab', labelHi: 'अमृतसर (Amritsar)', labelGu: 'અમૃતસર', aliases: ['punjab', 'amritsar', 'pb'] },
  { city: 'Bathinda', state: 'Punjab', labelHi: 'बठिंडा (Bathinda)', labelGu: 'ભટિંડા', aliases: ['punjab', 'bathinda', 'bhatinda', 'pb'] },
  { city: 'Khanna', state: 'Punjab', labelHi: 'खन्ना मंडी (Khanna)', labelGu: 'ખન્ના મંડી', aliases: ['punjab', 'khanna', 'grain market', 'pb'] },

  // 2. Haryana
  { city: 'Karnal', state: 'Haryana', labelHi: 'करनाल (Karnal)', labelGu: 'કરનાલ', aliases: ['haryana', 'karnal', 'hr'] },
  { city: 'Sirsa', state: 'Haryana', labelHi: 'सिरसा (Sirsa)', labelGu: 'સિરસા', aliases: ['haryana', 'sirsa', 'hr'] },
  { city: 'Rohtak', state: 'Haryana', labelHi: 'रोहतक (Rohtak)', labelGu: 'રોહતક', aliases: ['haryana', 'rohtak', 'hr'] },

  // 3. Uttar Pradesh
  { city: 'Lucknow', state: 'Uttar Pradesh', labelHi: 'लखनऊ (Lucknow)', labelGu: 'લખનૌ', aliases: ['uttar pradesh', 'up', 'lucknow'] },
  { city: 'Agra', state: 'Uttar Pradesh', labelHi: 'आगरा (Agra)', labelGu: 'આગ્રા', aliases: ['uttar pradesh', 'up', 'agra'] },
  { city: 'Varanasi', state: 'Uttar Pradesh', labelHi: 'वाराणसी (Varanasi)', labelGu: 'વારાણસી', aliases: ['uttar pradesh', 'up', 'varanasi', 'banaras', 'kashi'] },
  { city: 'Kanpur', state: 'Uttar Pradesh', labelHi: 'कानपुर (Kanpur)', labelGu: 'કાનપુર', aliases: ['uttar pradesh', 'up', 'kanpur'] },

  // 4. Bihar
  { city: 'Patna', state: 'Bihar', labelHi: 'पटना (Patna)', labelGu: 'પટના', aliases: ['bihar', 'patna', 'br'] },
  { city: 'Muzaffarpur', state: 'Bihar', labelHi: 'मुजफ्फरपुर (Muzaffarpur)', labelGu: 'મુઝફ્ફરપુર', aliases: ['bihar', 'muzaffarpur', 'litchi', 'br'] },

  // 5. Madhya Pradesh
  { city: 'Indore', state: 'Madhya Pradesh', labelHi: 'इंदौर (Indore)', labelGu: 'ઈન્દોર', aliases: ['madhya pradesh', 'mp', 'indore'] },
  { city: 'Bhopal', state: 'Madhya Pradesh', labelHi: 'भोपाल (Bhopal)', labelGu: 'ભોપાલ', aliases: ['madhya pradesh', 'mp', 'bhopal'] },
  { city: 'Ujjain', state: 'Madhya Pradesh', labelHi: 'उज्जैन (Ujjain)', labelGu: 'ઉજ્જૈન', aliases: ['madhya pradesh', 'mp', 'ujjain'] },

  // 6. Rajasthan
  { city: 'Jaipur', state: 'Rajasthan', labelHi: 'जयपुर (Jaipur)', labelGu: 'જયપુર', aliases: ['rajasthan', 'rj', 'jaipur'] },
  { city: 'Kota', state: 'Rajasthan', labelHi: 'कोटा (Kota)', labelGu: 'કોટા', aliases: ['rajasthan', 'rj', 'kota'] },
  { city: 'Jodhpur', state: 'Rajasthan', labelHi: 'जोधपुर (Jodhpur)', labelGu: 'જોધપુર', aliases: ['rajasthan', 'rj', 'jodhpur'] },

  // 7. Gujarat
  { city: 'Surat', state: 'Gujarat', labelHi: 'सूरत (Surat)', labelGu: 'સુરત', aliases: ['gujarat', 'surat', 'gj'] },
  { city: 'Navsari', state: 'Gujarat', labelHi: 'नवसारी (Navsari)', labelGu: 'નવસારી', aliases: ['gujarat', 'navsari', 'gj'] },
  { city: 'Ahmedabad', state: 'Gujarat', labelHi: 'अहमदाबाद (Ahmedabad)', labelGu: 'અમદાવાદ', aliases: ['gujarat', 'ahmedabad', 'gj'] },
  { city: 'Rajkot', state: 'Gujarat', labelHi: 'राजकोट (Rajkot)', labelGu: 'રાજકોટ', aliases: ['gujarat', 'rajkot', 'saurashtra', 'gj'] },
  { city: 'Valsad', state: 'Gujarat', labelHi: 'वलसाड (Valsad)', labelGu: 'વલસાડ', aliases: ['gujarat', 'valsad', 'gj'] },

  // 8. Maharashtra
  { city: 'Mumbai', state: 'Maharashtra', labelHi: 'मुंबई (Mumbai)', labelGu: 'મુંબઈ', aliases: ['maharashtra', 'mh', 'mumbai', 'vashi'] },
  { city: 'Pune', state: 'Maharashtra', labelHi: 'पुणे (Pune)', labelGu: 'પુણે', aliases: ['maharashtra', 'mh', 'pune'] },
  { city: 'Nashik', state: 'Maharashtra', labelHi: 'नासिक (Nashik)', labelGu: 'નાસિક', aliases: ['maharashtra', 'mh', 'nashik', 'onion'] },
  { city: 'Nagpur', state: 'Maharashtra', labelHi: 'नागपुर (Nagpur)', labelGu: 'નાગપુર', aliases: ['maharashtra', 'mh', 'nagpur', 'orange'] },

  // 9. Karnataka
  { city: 'Bengaluru', state: 'Karnataka', labelHi: 'बेंगलुरु (Bengaluru)', labelGu: 'બેંગલુરુ', aliases: ['karnataka', 'ka', 'bengaluru', 'bangalore', 'banglore'] },
  { city: 'Mysuru', state: 'Karnataka', labelHi: 'मैसूरु (Mysuru)', labelGu: 'મૈસૂર', aliases: ['karnataka', 'ka', 'mysuru', 'mysore'] },
  { city: 'Hubballi', state: 'Karnataka', labelHi: 'हुबली (Hubballi)', labelGu: 'હુબલી', aliases: ['karnataka', 'ka', 'hubballi', 'hubli'] },

  // 10. Tamil Nadu
  { city: 'Chennai', state: 'Tamil Nadu', labelHi: 'चेन्नई (Chennai)', labelGu: 'ચેન્નાઈ', aliases: ['tamil nadu', 'tn', 'chennai', 'madras'] },
  { city: 'Coimbatore', state: 'Tamil Nadu', labelHi: 'कोयंबटूर (Coimbatore)', labelGu: 'કોયમ્બતૂર', aliases: ['tamil nadu', 'tn', 'coimbatore'] },
  { city: 'Madurai', state: 'Tamil Nadu', labelHi: 'मदुरै (Madurai)', labelGu: 'મદુરૈ', aliases: ['tamil nadu', 'tn', 'madurai'] },

  // 11. Telangana
  { city: 'Hyderabad', state: 'Telangana', labelHi: 'हैदराबाद (Hyderabad)', labelGu: 'હૈદરાબાદ', aliases: ['telangana', 'ts', 'hyderabad', 'secunderabad'] },
  { city: 'Warangal', state: 'Telangana', labelHi: 'वारंगल (Warangal)', labelGu: 'વારંગલ', aliases: ['telangana', 'ts', 'warangal'] },

  // 12. Andhra Pradesh
  { city: 'Guntur', state: 'Andhra Pradesh', labelHi: 'गुंटूर (Guntur)', labelGu: 'ગુંટુર', aliases: ['andhra pradesh', 'ap', 'guntur', 'chilli'] },
  { city: 'Vijayawada', state: 'Andhra Pradesh', labelHi: 'विजयवाड़ा (Vijayawada)', labelGu: 'વિજયવાડા', aliases: ['andhra pradesh', 'ap', 'vijayawada'] },

  // 13. Kerala
  { city: 'Kochi', state: 'Kerala', labelHi: 'कोच्चि (Kochi)', labelGu: 'કોચી', aliases: ['kerala', 'kl', 'kochi', 'cochin'] },
  { city: 'Kozhikode', state: 'Kerala', labelHi: 'कोझिकोड (Kozhikode)', labelGu: 'કોઝિકોડ', aliases: ['kerala', 'kl', 'kozhikode', 'calicut'] },

  // 14. West Bengal
  { city: 'Kolkata', state: 'West Bengal', labelHi: 'कोलकाता (Kolkata)', labelGu: 'કોલકાતા', aliases: ['west bengal', 'wb', 'kolkata', 'calcutta'] },
  { city: 'Siliguri', state: 'West Bengal', labelHi: 'सिलीगुड़ी (Siliguri)', labelGu: 'સિલીગુડી', aliases: ['west bengal', 'wb', 'siliguri'] },

  // 15. Odisha
  { city: 'Bhubaneswar', state: 'Odisha', labelHi: 'भुवनेश्वर (Bhubaneswar)', labelGu: 'ભુવનેશ્વર', aliases: ['odisha', 'orissa', 'od', 'bhubaneswar'] },
  { city: 'Cuttack', state: 'Odisha', labelHi: 'कटक (Cuttack)', labelGu: 'કટક', aliases: ['odisha', 'orissa', 'od', 'cuttack'] },

  // 16. Assam
  { city: 'Guwahati', state: 'Assam', labelHi: 'गुवाहाटी (Guwahati)', labelGu: 'ગુવાહાટી', aliases: ['assam', 'as', 'guwahati', 'gauhati'] },

  // 17. Himachal Pradesh
  { city: 'Shimla', state: 'Himachal Pradesh', labelHi: 'शिमला (Shimla)', labelGu: 'શિમલા', aliases: ['himachal pradesh', 'hp', 'shimla', 'apple'] },
  { city: 'Solan', state: 'Himachal Pradesh', labelHi: 'सोलन (Solan)', labelGu: 'સોલન', aliases: ['himachal pradesh', 'hp', 'solan', 'tomato'] },

  // 18. Uttarakhand
  { city: 'Dehradun', state: 'Uttarakhand', labelHi: 'देहरादून (Dehradun)', labelGu: 'દહેરાદૂન', aliases: ['uttarakhand', 'uk', 'dehradun'] },

  // 19. Chhattisgarh
  { city: 'Raipur', state: 'Chhattisgarh', labelHi: 'रायपुर (Raipur)', labelGu: 'રાયપુર', aliases: ['chhattisgarh', 'cg', 'raipur', 'rice bowl'] },

  // 20. Jharkhand
  { city: 'Ranchi', state: 'Jharkhand', labelHi: 'रांची (Ranchi)', labelGu: 'રાંચી', aliases: ['jharkhand', 'jh', 'ranchi'] },

  // 21. Goa
  { city: 'Panaji', state: 'Goa', labelHi: 'पणजी (Panaji)', labelGu: 'પણજી', aliases: ['goa', 'ga', 'panaji', 'panjim'] },

  // 22. Tripura
  { city: 'Agartala', state: 'Tripura', labelHi: 'अगरतला (Agartala)', labelGu: 'અગરતલા', aliases: ['tripura', 'tr', 'agartala'] },

  // 23. Meghalaya
  { city: 'Shillong', state: 'Meghalaya', labelHi: 'शिलांग (Shillong)', labelGu: 'શિલોંગ', aliases: ['meghalaya', 'ml', 'shillong'] },

  // 24. Manipur
  { city: 'Imphal', state: 'Manipur', labelHi: 'इम्फाल (Imphal)', labelGu: 'ઇમ્ફાલ', aliases: ['manipur', 'mn', 'imphal'] },

  // 25. Nagaland
  { city: 'Dimapur', state: 'Nagaland', labelHi: 'दीमापुर (Dimapur)', labelGu: 'દીમાપુર', aliases: ['nagaland', 'nl', 'dimapur'] },

  // 26. Mizoram
  { city: 'Aizawl', state: 'Mizoram', labelHi: 'आइज़ोल (Aizawl)', labelGu: 'આઇઝોલ', aliases: ['mizoram', 'mz', 'aizawl'] },

  // 27. Arunachal Pradesh
  { city: 'Itanagar', state: 'Arunachal Pradesh', labelHi: 'ईटानगर (Itanagar)', labelGu: 'ઇટાનગર', aliases: ['arunachal pradesh', 'ar', 'itanagar'] },

  // 28. Sikkim
  { city: 'Gangtok', state: 'Sikkim', labelHi: 'गंगटोक (Gangtok)', labelGu: 'ગંગટોક', aliases: ['sikkim', 'sk', 'gangtok', 'cardamom'] },

  // Union Territories
  { city: 'Delhi', state: 'Delhi NCR', labelHi: 'दिल्ली / आज़ादपुर (Delhi)', labelGu: 'દિલ્હી', aliases: ['delhi', 'new delhi', 'azadpur', 'ncr', 'dl'] },
  { city: 'Srinagar', state: 'Jammu & Kashmir', labelHi: 'श्रीनगर (Srinagar)', labelGu: 'શ્રીનગર', aliases: ['jammu and kashmir', 'jk', 'srinagar', 'kashmir', 'apple'] },
  { city: 'Jammu', state: 'Jammu & Kashmir', labelHi: 'जम्मू (Jammu)', labelGu: 'જમ્મુ', aliases: ['jammu and kashmir', 'jk', 'jammu'] },
  { city: 'Chandigarh', state: 'Chandigarh UT', labelHi: 'चंडीगढ़ (Chandigarh)', labelGu: 'ચંદીગઢ', aliases: ['chandigarh', 'ch'] },
];

export interface ResolvedLocation {
  city: string;
  state: string;
  formatted: string;
}

export function resolveCityAndState(input?: string | null): ResolvedLocation {
  if (!input || !input.trim()) {
    return { city: 'Navsari', state: 'Gujarat', formatted: 'Navsari, Gujarat' };
  }

  const raw = input.trim().replace(/^in\s+/i, '').replace(/,/g, ' ');
  const tokens = raw.toLowerCase().split(/\s+/).filter(Boolean);

  // 1. Direct match with city in ALL_INDIA_AGRI_CITIES
  for (const item of ALL_INDIA_AGRI_CITIES) {
    if (tokens.includes(item.city.toLowerCase())) {
      return { city: item.city, state: item.state, formatted: `${item.city}, ${item.state}` };
    }
  }

  // 2. Direct match with state name in ALL_INDIA_AGRI_CITIES
  for (const item of ALL_INDIA_AGRI_CITIES) {
    const sLower = item.state.toLowerCase();
    if (tokens.some((t) => sLower.includes(t)) || item.aliases.some((a) => tokens.includes(a))) {
      return { city: item.city, state: item.state, formatted: `${item.city}, ${item.state}` };
    }
  }

  // 3. Match across any alias
  for (const item of ALL_INDIA_AGRI_CITIES) {
    if (item.aliases.some((a) => raw.toLowerCase().includes(a))) {
      return { city: item.city, state: item.state, formatted: `${item.city}, ${item.state}` };
    }
  }

  const cap = raw.charAt(0).toUpperCase() + raw.slice(1);
  return { city: cap, state: 'India', formatted: `${cap}, India` };
}
